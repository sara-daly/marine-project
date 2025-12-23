const mongoose = require('mongoose');
const User = require('../models/User');
const VerificationRequest = require('../models/VerificationRequest');

describe('Verification Request Processing - Verification Images', () => {
  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sea-hakathon-test';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterEach(async () => {
    await User.deleteMany({});
    await VerificationRequest.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('Verification approval saves images to User', () => {
    test('should save verification images from VerificationRequest to User on approval', async () => {
      const companyUser = await User.create({
        fullName: 'Test Company',
        userEmail: 'company@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: false,
      });

      const verificationImages = ['/images/1234-license.jpg', '/images/1234-cert.jpg'];
      const verificationRequest = await VerificationRequest.create({
        companyUserID: companyUser._id,
        companyName: 'Test Company',
        phoneNumber: '1234567890',
        description: 'Company verification documents',
        documents: verificationImages,
      });

      const updated = await User.findByIdAndUpdate(
        companyUser._id,
        {
          isVerified: true,
          verificationImages: verificationRequest.documents,
        },
        { new: true }
      );

      expect(updated.isVerified).toBe(true);
      expect(updated.verificationImages).toEqual(verificationImages);
      expect(updated.verificationImages).toHaveLength(2);
    });

    test('should handle multiple verification images from request', async () => {
      const companyUser = await User.create({
        fullName: 'Multi Document Company',
        userEmail: 'multi@test.com',
        password: 'password123',
        phoneNumber: '9876543210',
        role: 'company',
      });

      const documents = [
        '/images/1234-doc1.jpg',
        '/images/1234-doc2.jpg',
        '/images/1234-doc3.jpg',
        '/images/1234-doc4.jpg',
      ];

      const verificationRequest = await VerificationRequest.create({
        companyUserID: companyUser._id,
        companyName: 'Multi Document Company',
        phoneNumber: '9876543210',
        description: 'All verification documents',
        documents,
      });

      const updated = await User.findByIdAndUpdate(
        companyUser._id,
        {
          isVerified: true,
          verificationImages: verificationRequest.documents,
        },
        { new: true }
      );

      expect(updated.verificationImages).toHaveLength(4);
      expect(updated.verificationImages).toEqual(documents);
    });

    test('should update both isVerified and verificationImages atomically', async () => {
      const companyUser = await User.create({
        fullName: 'Test Company',
        userEmail: 'test@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: false,
        verificationImages: [],
      });

      const documents = ['/images/1234-final.jpg'];

      const updated = await User.findByIdAndUpdate(
        companyUser._id,
        {
          isVerified: true,
          verificationImages: documents,
        },
        { new: true }
      );

      const verified = await User.findById(companyUser._id);

      expect(verified.isVerified).toBe(true);
      expect(verified.verificationImages).toEqual(documents);
    });

    test('should preserve other user fields when updating verification', async () => {
      const companyUser = await User.create({
        fullName: 'Test Company',
        userEmail: 'test@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        companyName: 'My Company Inc',
      });

      const updated = await User.findByIdAndUpdate(
        companyUser._id,
        {
          isVerified: true,
          verificationImages: ['/images/doc.jpg'],
        },
        { new: true }
      );

      expect(updated.fullName).toBe('Test Company');
      expect(updated.userEmail).toBe('test@test.com');
      expect(updated.companyName).toBe('My Company Inc');
      expect(updated.role).toBe('company');
    });

    test('should handle empty verification documents array', async () => {
      const companyUser = await User.create({
        fullName: 'Test Company',
        userEmail: 'test@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
      });

      const updated = await User.findByIdAndUpdate(
        companyUser._id,
        {
          isVerified: true,
          verificationImages: [],
        },
        { new: true }
      );

      expect(updated.isVerified).toBe(true);
      expect(updated.verificationImages).toEqual([]);
    });
  });

  describe('Query verified companies with images', () => {
    test('should retrieve verified companies with their verification images', async () => {
      const companies = await Promise.all([
        User.create({
          fullName: 'Company 1',
          userEmail: 'company1@test.com',
          password: 'password123',
          phoneNumber: '1111111111',
          role: 'company',
          isVerified: true,
          verificationImages: ['/images/company1.jpg'],
        }),
        User.create({
          fullName: 'Company 2',
          userEmail: 'company2@test.com',
          password: 'password123',
          phoneNumber: '2222222222',
          role: 'company',
          isVerified: true,
          verificationImages: ['/images/company2-1.jpg', '/images/company2-2.jpg'],
        }),
        User.create({
          fullName: 'Unverified Company',
          userEmail: 'unverified@test.com',
          password: 'password123',
          phoneNumber: '3333333333',
          role: 'company',
          isVerified: false,
        }),
      ]);

      const verifiedCompanies = await User.find({
        role: 'company',
        isVerified: true,
      }).select('_id fullName companyName phoneNumber userEmail verificationImages');

      expect(verifiedCompanies).toHaveLength(2);
      expect(verifiedCompanies[0].verificationImages).toBeDefined();
      expect(verifiedCompanies[1].verificationImages).toHaveLength(2);
    });

    test('should exclude unverified companies from query', async () => {
      await User.create({
        fullName: 'Unverified Company',
        userEmail: 'unverified@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: false,
        verificationImages: ['/images/doc.jpg'],
      });

      const verifiedCompanies = await User.find({
        role: 'company',
        isVerified: true,
      }).select('verificationImages');

      expect(verifiedCompanies).toHaveLength(0);
    });

    test('should return verification images with available companies query', async () => {
      const buyer = await User.create({
        fullName: 'Buyer',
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
        verificationImages: ['/images/company1-doc.jpg'],
      });

      const company2 = await User.create({
        fullName: 'Company 2',
        userEmail: 'company2@test.com',
        password: 'password123',
        phoneNumber: '3333333333',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/company2-doc1.jpg', '/images/company2-doc2.jpg'],
      });

      const availableCompanies = await User.find({
        role: 'company',
        isVerified: true,
        _id: { $nin: [] },
      }).select('_id fullName companyName phoneNumber userEmail verificationImages');

      expect(availableCompanies).toHaveLength(2);
      expect(availableCompanies[0].verificationImages).toBeDefined();
      expect(availableCompanies[1].verificationImages).toBeDefined();
    });

    test('should respect acceptedCompanies exclusion with verification images', async () => {
      const buyer = await User.create({
        fullName: 'Buyer',
        userEmail: 'buyer@test.com',
        password: 'password123',
        phoneNumber: '1111111111',
        role: 'buyer',
      });

      const company1 = await User.create({
        fullName: 'Accepted Company',
        userEmail: 'company1@test.com',
        password: 'password123',
        phoneNumber: '2222222222',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/company1.jpg'],
      });

      const company2 = await User.create({
        fullName: 'Available Company',
        userEmail: 'company2@test.com',
        password: 'password123',
        phoneNumber: '3333333333',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/company2.jpg'],
      });

      const buyerWithAccepted = await User.findByIdAndUpdate(
        buyer._id,
        { acceptedCompanies: [company1._id] },
        { new: true }
      );

      const availableCompanies = await User.find({
        role: 'company',
        isVerified: true,
        _id: { $nin: buyerWithAccepted.acceptedCompanies },
      }).select('_id fullName phoneNumber userEmail verificationImages');

      expect(availableCompanies).toHaveLength(1);
      expect(availableCompanies[0]._id.toString()).toBe(company2._id.toString());
      expect(availableCompanies[0].verificationImages).toEqual(['/images/company2.jpg']);
    });
  });
});
