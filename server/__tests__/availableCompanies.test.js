const mongoose = require('mongoose');
const User = require('../models/User');

describe('Available Companies Endpoint - Verification Images', () => {
  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sea-hakathon-test';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterEach(async () => {
    await User.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('Available companies with verification images filtering', () => {
    test('should return verified companies with verification images', async () => {
      const buyer = await User.create({
        fullName: 'Buyer User',
        userEmail: 'buyer@test.com',
        password: 'password123',
        phoneNumber: '1111111111',
        role: 'buyer',
      });

      const company1 = await User.create({
        fullName: 'Company 1',
        userEmail: 'company1@test.com',
        password: 'password123',
        phoneNumber: '2222222222',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/company1.jpg'],
      });

      const company2 = await User.create({
        fullName: 'Company 2',
        userEmail: 'company2@test.com',
        password: 'password123',
        phoneNumber: '3333333333',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/company2-1.jpg', '/images/company2-2.jpg'],
      });

      const companies = await User.find({
        role: 'company',
        isVerified: true,
        _id: { $nin: buyer.acceptedCompanies },
      }).select('_id fullName companyName phoneNumber userEmail verificationImages');

      expect(companies).toHaveLength(2);
      expect(companies[0].verificationImages).toBeDefined();
      expect(companies[1].verificationImages).toBeDefined();
    });

    test('should exclude unverified companies from available list', async () => {
      await User.create({
        fullName: 'Unverified Company',
        userEmail: 'unverified@test.com',
        password: 'password123',
        phoneNumber: '4444444444',
        role: 'company',
        isVerified: false,
        verificationImages: ['/images/unverified.jpg'],
      });

      const verified = await User.create({
        fullName: 'Verified Company',
        userEmail: 'verified@test.com',
        password: 'password123',
        phoneNumber: '5555555555',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/verified.jpg'],
      });

      const companies = await User.find({
        role: 'company',
        isVerified: true,
      }).select('verificationImages');

      expect(companies).toHaveLength(1);
      expect(companies[0].verificationImages).toEqual(['/images/verified.jpg']);
    });

    test('should exclude accepted companies from available list', async () => {
      const buyer = await User.create({
        fullName: 'Buyer',
        userEmail: 'buyer@test.com',
        password: 'password123',
        phoneNumber: '1111111111',
        role: 'buyer',
      });

      const acceptedCompany = await User.create({
        fullName: 'Accepted Company',
        userEmail: 'accepted@test.com',
        password: 'password123',
        phoneNumber: '2222222222',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/accepted.jpg'],
      });

      const availableCompany = await User.create({
        fullName: 'Available Company',
        userEmail: 'available@test.com',
        password: 'password123',
        phoneNumber: '3333333333',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/available.jpg'],
      });

      const updatedBuyer = await User.findByIdAndUpdate(
        buyer._id,
        { acceptedCompanies: [acceptedCompany._id] },
        { new: true }
      );

      const availableCompanies = await User.find({
        role: 'company',
        isVerified: true,
        _id: { $nin: updatedBuyer.acceptedCompanies },
      }).select('_id fullName verificationImages');

      expect(availableCompanies).toHaveLength(1);
      expect(availableCompanies[0]._id.toString()).toBe(availableCompany._id.toString());
    });

    test('should include all company fields in available companies', async () => {
      const company = await User.create({
        fullName: 'Test Company',
        userEmail: 'test@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        companyName: 'Test Company Ltd',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/test.jpg'],
      });

      const companies = await User.find({
        role: 'company',
        isVerified: true,
      }).select('_id fullName companyName phoneNumber userEmail verificationImages');

      expect(companies[0]).toHaveProperty('_id');
      expect(companies[0]).toHaveProperty('fullName');
      expect(companies[0]).toHaveProperty('companyName');
      expect(companies[0]).toHaveProperty('phoneNumber');
      expect(companies[0]).toHaveProperty('userEmail');
      expect(companies[0]).toHaveProperty('verificationImages');
    });

    test('should handle company with multiple accepted companies from buyer', async () => {
      const buyer = await User.create({
        fullName: 'Buyer',
        userEmail: 'buyer@test.com',
        password: 'password123',
        phoneNumber: '1111111111',
        role: 'buyer',
      });

      const company1 = await User.create({
        fullName: 'Company 1',
        userEmail: 'c1@test.com',
        password: 'password123',
        phoneNumber: '2222222222',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/c1.jpg'],
      });

      const company2 = await User.create({
        fullName: 'Company 2',
        userEmail: 'c2@test.com',
        password: 'password123',
        phoneNumber: '3333333333',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/c2.jpg'],
      });

      const company3 = await User.create({
        fullName: 'Company 3',
        userEmail: 'c3@test.com',
        password: 'password123',
        phoneNumber: '4444444444',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/c3.jpg'],
      });

      const updatedBuyer = await User.findByIdAndUpdate(
        buyer._id,
        { acceptedCompanies: [company1._id, company2._id] },
        { new: true }
      );

      const availableCompanies = await User.find({
        role: 'company',
        isVerified: true,
        _id: { $nin: updatedBuyer.acceptedCompanies },
      }).select('verificationImages');

      expect(availableCompanies).toHaveLength(1);
      expect(availableCompanies[0].verificationImages).toEqual(['/images/c3.jpg']);
    });

    test('should return empty array when all verified companies are accepted', async () => {
      const buyer = await User.create({
        fullName: 'Buyer',
        userEmail: 'buyer@test.com',
        password: 'password123',
        phoneNumber: '1111111111',
        role: 'buyer',
      });

      const company = await User.create({
        fullName: 'Company',
        userEmail: 'company@test.com',
        password: 'password123',
        phoneNumber: '2222222222',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/company.jpg'],
      });

      const updatedBuyer = await User.findByIdAndUpdate(
        buyer._id,
        { acceptedCompanies: [company._id] },
        { new: true }
      );

      const availableCompanies = await User.find({
        role: 'company',
        isVerified: true,
        _id: { $nin: updatedBuyer.acceptedCompanies },
      }).select('verificationImages');

      expect(availableCompanies).toHaveLength(0);
    });
  });

  describe('Verification images in select operations', () => {
    test('should select only specified fields including verification images', async () => {
      const company = await User.create({
        fullName: 'Company',
        userEmail: 'company@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/doc1.jpg', '/images/doc2.jpg'],
      });

      const result = await User.findById(company._id).select(
        '_id fullName companyName phoneNumber userEmail verificationImages'
      );

      expect(result.verificationImages).toBeDefined();
      expect(result.verificationImages).toHaveLength(2);
      expect(result._id).toBeDefined();
      expect(result.fullName).toBeDefined();
    });

    test('should not select verification images when not specified', async () => {
      const company = await User.create({
        fullName: 'Company',
        userEmail: 'company@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/doc.jpg'],
      });

      const result = await User.findById(company._id).select('_id fullName userEmail');

      expect(result.verificationImages).toBeUndefined();
      expect(result._id).toBeDefined();
    });

    test('should return verification images as empty array when none present', async () => {
      const company = await User.create({
        fullName: 'Company',
        userEmail: 'company@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: true,
      });

      const result = await User.findById(company._id).select('verificationImages');

      expect(result.verificationImages).toEqual([]);
    });
  });
});
