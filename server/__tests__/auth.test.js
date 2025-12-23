const mongoose = require('mongoose');
const User = require('../models/User');

describe('User Model - Verification Images', () => {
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

  describe('User verification images field', () => {
    test('should have verificationImages field with default empty array', async () => {
      const user = new User({
        fullName: 'Test Company',
        userEmail: 'test@company.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
      });

      await user.save();
      const savedUser = await User.findById(user._id);

      expect(savedUser.verificationImages).toBeDefined();
      expect(Array.isArray(savedUser.verificationImages)).toBe(true);
      expect(savedUser.verificationImages).toHaveLength(0);
    });

    test('should store verification images when provided', async () => {
      const verificationImages = ['/images/1234-license.jpg', '/images/1234-certificate.jpg'];
      const user = new User({
        fullName: 'Test Company',
        userEmail: 'test@company.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        verificationImages,
      });

      await user.save();
      const savedUser = await User.findById(user._id);

      expect(savedUser.verificationImages).toEqual(verificationImages);
      expect(savedUser.verificationImages.length).toBe(2);
    });

    test('should update verification images on an existing user', async () => {
      const user = new User({
        fullName: 'Test Company',
        userEmail: 'test@company.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
      });

      await user.save();

      const newImages = ['/images/1234-doc1.jpg', '/images/1234-doc2.jpg', '/images/1234-doc3.jpg'];
      const updated = await User.findByIdAndUpdate(
        user._id,
        { verificationImages: newImages },
        { new: true }
      );

      expect(updated.verificationImages).toEqual(newImages);
      expect(updated.verificationImages).toHaveLength(3);
    });

    test('should preserve isVerified status when updating verification images', async () => {
      const user = new User({
        fullName: 'Test Company',
        userEmail: 'test@company.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: false,
      });

      await user.save();

      const updated = await User.findByIdAndUpdate(
        user._id,
        {
          isVerified: true,
          verificationImages: ['/images/1234-doc.jpg'],
        },
        { new: true }
      );

      expect(updated.isVerified).toBe(true);
      expect(updated.verificationImages).toEqual(['/images/1234-doc.jpg']);
    });

    test('should handle multiple users with different verification images', async () => {
      const user1 = new User({
        fullName: 'Company 1',
        userEmail: 'company1@test.com',
        password: 'password123',
        phoneNumber: '1111111111',
        role: 'company',
        verificationImages: ['/images/company1-doc.jpg'],
      });

      const user2 = new User({
        fullName: 'Company 2',
        userEmail: 'company2@test.com',
        password: 'password123',
        phoneNumber: '2222222222',
        role: 'company',
        verificationImages: ['/images/company2-doc1.jpg', '/images/company2-doc2.jpg'],
      });

      await user1.save();
      await user2.save();

      const companies = await User.find({ role: 'company' }).select('verificationImages');

      expect(companies).toHaveLength(2);
      expect(companies[0].verificationImages).toHaveLength(1);
      expect(companies[1].verificationImages).toHaveLength(2);
    });
  });

  describe('Verification query selects', () => {
    test('should include verificationImages when explicitly selected', async () => {
      const user = new User({
        fullName: 'Test Company',
        userEmail: 'test@company.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        verificationImages: ['/images/doc.jpg'],
      });

      await user.save();

      const result = await User.findById(user._id).select(
        '_id fullName companyName phoneNumber userEmail verificationImages'
      );

      expect(result.verificationImages).toBeDefined();
      expect(result.verificationImages).toEqual(['/images/doc.jpg']);
      expect(result.userEmail).toBeDefined();
      expect(result.phoneNumber).toBeDefined();
    });

    test('should exclude verificationImages when not selected', async () => {
      const user = new User({
        fullName: 'Test Company',
        userEmail: 'test@company.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        verificationImages: ['/images/doc.jpg'],
      });

      await user.save();

      const result = await User.findById(user._id).select('_id fullName userEmail');

      expect(result.verificationImages).toBeUndefined();
      expect(result.fullName).toBeDefined();
    });

    test('should query verified companies with verification images', async () => {
      await User.create({
        fullName: 'Verified Company',
        userEmail: 'verified@test.com',
        password: 'password123',
        phoneNumber: '1234567890',
        role: 'company',
        isVerified: true,
        verificationImages: ['/images/doc.jpg'],
      });

      await User.create({
        fullName: 'Unverified Company',
        userEmail: 'unverified@test.com',
        password: 'password123',
        phoneNumber: '9876543210',
        role: 'company',
        isVerified: false,
      });

      const verifiedCompanies = await User.find({ role: 'company', isVerified: true }).select(
        '_id fullName verificationImages'
      );

      expect(verifiedCompanies).toHaveLength(1);
      expect(verifiedCompanies[0].verificationImages).toBeDefined();
    });
  });
});
