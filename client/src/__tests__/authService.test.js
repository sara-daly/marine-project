import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { getAvailableCompanies } from '../services/authService';

const mockAxios = {
  get: vi.fn(),
};

vi.mock('axios', () => ({
  default: mockAxios,
}));

const mockCompaniesResponse = [
  {
    _id: '1',
    fullName: 'Company One',
    companyName: 'Company One Inc',
    phoneNumber: '1234567890',
    userEmail: 'company1@test.com',
    verificationImages: ['/images/doc1.jpg', '/images/doc2.jpg'],
  },
  {
    _id: '2',
    fullName: 'Company Two',
    companyName: 'Company Two Ltd',
    phoneNumber: '0987654321',
    userEmail: 'company2@test.com',
    verificationImages: ['/images/doc3.jpg'],
  },
  {
    _id: '3',
    fullName: 'Company Three',
    companyName: null,
    phoneNumber: '5555555555',
    userEmail: 'company3@test.com',
    verificationImages: [],
  },
];

describe('authService - getAvailableCompanies with Verification Images', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Fetching available companies with verification images', () => {
    it('should fetch available companies successfully', async () => {
      mockAxios.get.mockResolvedValue({ data: mockCompaniesResponse });

      const result = await getAvailableCompanies('buyer-123');

      expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5000/auth/companies/available/buyer-123');
      expect(result).toEqual(mockCompaniesResponse);
    });

    it('should include verification images in response', async () => {
      mockAxios.get.mockResolvedValue({ data: mockCompaniesResponse });

      const result = await getAvailableCompanies('buyer-123');

      expect(result[0].verificationImages).toBeDefined();
      expect(Array.isArray(result[0].verificationImages)).toBe(true);
      expect(result[0].verificationImages).toHaveLength(2);
    });

    it('should handle empty verification images array', async () => {
      mockAxios.get.mockResolvedValue({ data: [mockCompaniesResponse[2]] });

      const result = await getAvailableCompanies('buyer-123');

      expect(result[0].verificationImages).toEqual([]);
    });

    it('should return correct company data with images', async () => {
      mockAxios.get.mockResolvedValue({ data: [mockCompaniesResponse[0]] });

      const result = await getAvailableCompanies('buyer-123');

      expect(result[0]).toEqual({
        _id: '1',
        fullName: 'Company One',
        companyName: 'Company One Inc',
        phoneNumber: '1234567890',
        userEmail: 'company1@test.com',
        verificationImages: ['/images/doc1.jpg', '/images/doc2.jpg'],
      });
    });

    it('should handle multiple companies with varying image counts', async () => {
      mockAxios.get.mockResolvedValue({ data: mockCompaniesResponse });

      const result = await getAvailableCompanies('buyer-123');

      expect(result).toHaveLength(3);
      expect(result[0].verificationImages).toHaveLength(2);
      expect(result[1].verificationImages).toHaveLength(1);
      expect(result[2].verificationImages).toHaveLength(0);
    });
  });

  describe('Verification images data structure', () => {
    it('should maintain image path format in response', async () => {
      mockAxios.get.mockResolvedValue({ data: [mockCompaniesResponse[0]] });

      const result = await getAvailableCompanies('buyer-123');

      result[0].verificationImages.forEach((image) => {
        expect(image).toMatch(/^\/images\//);
      });
    });

    it('should preserve all company fields including verification images', async () => {
      mockAxios.get.mockResolvedValue({ data: [mockCompaniesResponse[0]] });

      const result = await getAvailableCompanies('buyer-123');
      const company = result[0];

      expect(company).toHaveProperty('_id');
      expect(company).toHaveProperty('fullName');
      expect(company).toHaveProperty('companyName');
      expect(company).toHaveProperty('phoneNumber');
      expect(company).toHaveProperty('userEmail');
      expect(company).toHaveProperty('verificationImages');
    });
  });

  describe('Error handling', () => {
    it('should handle network errors gracefully', async () => {
      const error = new Error('Network error');
      mockAxios.get.mockRejectedValue(error);

      await expect(getAvailableCompanies('buyer-123')).rejects.toThrow('Network error');
    });

    it('should handle missing buyer ID', async () => {
      mockAxios.get.mockRejectedValue(new Error('Invalid buyer ID'));

      await expect(getAvailableCompanies(null)).rejects.toThrow();
    });

    it('should handle empty response', async () => {
      mockAxios.get.mockResolvedValue({ data: [] });

      const result = await getAvailableCompanies('buyer-123');

      expect(result).toEqual([]);
    });
  });

  describe('Response data validation', () => {
    it('should return array of companies', async () => {
      mockAxios.get.mockResolvedValue({ data: mockCompaniesResponse });

      const result = await getAvailableCompanies('buyer-123');

      expect(Array.isArray(result)).toBe(true);
    });

    it('should include all required company fields', async () => {
      mockAxios.get.mockResolvedValue({ data: [mockCompaniesResponse[0]] });

      const result = await getAvailableCompanies('buyer-123');
      const company = result[0];

      const requiredFields = ['_id', 'fullName', 'phoneNumber', 'userEmail', 'verificationImages'];
      requiredFields.forEach((field) => {
        expect(company).toHaveProperty(field);
      });
    });

    it('should handle companyName fallback to fullName', async () => {
      const companyWithoutName = {
        ...mockCompaniesResponse[0],
        companyName: null,
      };
      mockAxios.get.mockResolvedValue({ data: [companyWithoutName] });

      const result = await getAvailableCompanies('buyer-123');

      expect(result[0].companyName).toBeNull();
      expect(result[0].fullName).toBe('Company One');
    });
  });

  describe('Multiple requests', () => {
    it('should handle multiple sequential requests', async () => {
      mockAxios.get.mockResolvedValue({ data: mockCompaniesResponse });

      const result1 = await getAvailableCompanies('buyer-1');
      const result2 = await getAvailableCompanies('buyer-2');

      expect(mockAxios.get).toHaveBeenCalledTimes(2);
      expect(result1).toEqual(mockCompaniesResponse);
      expect(result2).toEqual(mockCompaniesResponse);
    });

    it('should use correct buyer ID for each request', async () => {
      mockAxios.get.mockResolvedValue({ data: [] });

      await getAvailableCompanies('buyer-123');
      await getAvailableCompanies('buyer-456');

      expect(mockAxios.get).toHaveBeenNthCalledWith(1, 'http://localhost:5000/auth/companies/available/buyer-123');
      expect(mockAxios.get).toHaveBeenNthCalledWith(2, 'http://localhost:5000/auth/companies/available/buyer-456');
    });
  });

  describe('Data consistency', () => {
    it('should maintain data integrity across multiple responses', async () => {
      mockAxios.get.mockResolvedValueOnce({ data: [mockCompaniesResponse[0]] });
      mockAxios.get.mockResolvedValueOnce({ data: [mockCompaniesResponse[1]] });

      const result1 = await getAvailableCompanies('buyer-1');
      const result2 = await getAvailableCompanies('buyer-2');

      expect(result1[0].verificationImages).not.toBe(result2[0].verificationImages);
      expect(result1[0]._id).not.toBe(result2[0]._id);
    });

    it('should not modify original response data', async () => {
      const originalData = { ...mockCompaniesResponse[0] };
      mockAxios.get.mockResolvedValue({ data: [{ ...originalData }] });

      const result = await getAvailableCompanies('buyer-123');

      expect(result[0]).toEqual(originalData);
    });
  });
});
