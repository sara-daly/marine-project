import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import AllCompanies from '../pages/buyer/AllCompanies';
import * as authService from '../services/authService';
import * as authUtils from '../utils/auth';

vi.mock('../services/authService');
vi.mock('../utils/auth');

const mockCompaniesWithImages = [
  {
    _id: '1',
    fullName: 'Company One',
    companyName: 'Company One Inc',
    userEmail: 'company1@test.com',
    phoneNumber: '1234567890',
    verificationImages: ['/images/company1-doc1.jpg', '/images/company1-doc2.jpg'],
  },
  {
    _id: '2',
    fullName: 'Company Two',
    companyName: 'Company Two Ltd',
    userEmail: 'company2@test.com',
    phoneNumber: '0987654321',
    verificationImages: ['/images/company2-doc.jpg'],
  },
];

const mockCompaniesWithoutImages = [
  {
    _id: '3',
    fullName: 'Company Three',
    companyName: 'Company Three',
    userEmail: 'company3@test.com',
    phoneNumber: '5555555555',
    verificationImages: [],
  },
];

const mockCompanyMixedImages = [
  {
    _id: '4',
    fullName: 'Company Four',
    companyName: 'Company Four',
    userEmail: 'company4@test.com',
    phoneNumber: '4444444444',
    verificationImages: ['/images/company4-single.jpg'],
  },
  {
    _id: '5',
    fullName: 'Company Five',
    companyName: null,
    userEmail: 'company5@test.com',
    phoneNumber: '6666666666',
    verificationImages: ['/images/c5-1.jpg', '/images/c5-2.jpg', '/images/c5-3.jpg'],
  },
];

describe('AllCompanies - Verification Images Display', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authUtils.getUserID.mockReturnValue('buyer-123');
  });

  describe('Component renders with verification images', () => {
    it('should display company cards with verification images', async () => {
      authService.getAvailableCompanies.mockResolvedValue(mockCompaniesWithImages);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company One Inc')).toBeInTheDocument();
        expect(screen.getByText('Company Two Ltd')).toBeInTheDocument();
      });
    });

    it('should render carousel for companies with verification images', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const carousel = container.querySelector('.carousel');
        expect(carousel).toBeInTheDocument();
      });
    });

    it('should display correct image URLs in carousel items', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const images = container.querySelectorAll('img[alt*="Verification"]');
        expect(images.length).toBeGreaterThan(0);
        expect(images[0].src).toContain('http://localhost:5000/images/company1-doc1.jpg');
      });
    });

    it('should handle companies with multiple verification images', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompanyMixedImages[1]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const images = container.querySelectorAll('img[alt*="Verification"]');
        expect(images).toHaveLength(3);
      });
    });

    it('should handle companies with single verification image', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompanyMixedImages[0]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const images = container.querySelectorAll('img[alt*="Verification"]');
        expect(images).toHaveLength(1);
        expect(images[0].src).toContain('/images/company4-single.jpg');
      });
    });
  });

  describe('Handling companies without verification images', () => {
    it('should not render carousel when verificationImages is empty array', async () => {
      authService.getAvailableCompanies.mockResolvedValue(mockCompaniesWithoutImages);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company Three')).toBeInTheDocument();
      });

      const carousel = container.querySelector('.carousel');
      expect(carousel).not.toBeInTheDocument();
    });

    it('should not render carousel when verificationImages is undefined', async () => {
      const companyNoImages = {
        _id: '6',
        fullName: 'Company Six',
        companyName: 'Company Six',
        userEmail: 'company6@test.com',
        phoneNumber: '7777777777',
      };

      authService.getAvailableCompanies.mockResolvedValue([companyNoImages]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company Six')).toBeInTheDocument();
      });

      const carousel = container.querySelector('.carousel');
      expect(carousel).not.toBeInTheDocument();
    });
  });

  describe('Mixed companies with and without images', () => {
    it('should render carousels only for companies with images', async () => {
      const mixedCompanies = [mockCompaniesWithImages[0], mockCompaniesWithoutImages[0]];
      authService.getAvailableCompanies.mockResolvedValue(mixedCompanies);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company One Inc')).toBeInTheDocument();
        expect(screen.getByText('Company Three')).toBeInTheDocument();
      });

      const carousels = container.querySelectorAll('.carousel');
      expect(carousels.length).toBe(1);
    });

    it('should display both companies even when only one has images', async () => {
      const mixedCompanies = [mockCompaniesWithImages[0], mockCompaniesWithoutImages[0]];
      authService.getAvailableCompanies.mockResolvedValue(mixedCompanies);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company One Inc')).toBeInTheDocument();
        expect(screen.getByText('Company Three')).toBeInTheDocument();
      });
    });
  });

  describe('Image rendering and styling', () => {
    it('should set correct image dimensions and styling', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const image = container.querySelector('img[alt*="Verification"]');
        expect(image).toHaveAttribute('width', '100%');
        expect(image).toHaveAttribute('height', '250');
        const style = window.getComputedStyle(image);
        expect(image).toHaveStyle('objectFit: cover');
      });
    });

    it('should render verification images before company details', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const card = container.querySelector('.card');
        const carousel = card.querySelector('.carousel');
        const cardBody = card.querySelector('.card-body');

        expect(carousel).toBeInTheDocument();
        expect(cardBody).toBeInTheDocument();
        expect(carousel.compareDocumentPosition(cardBody) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING
        );
      });
    });
  });

  describe('Company information display with images', () => {
    it('should display all company information when images are present', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company One Inc')).toBeInTheDocument();
        expect(screen.getByText('company1@test.com')).toBeInTheDocument();
        expect(screen.getByText('1234567890')).toBeInTheDocument();
      });
    });

    it('should handle fallback for company name when companyName is null', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompanyMixedImages[1]]);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company Five')).toBeInTheDocument();
      });
    });

    it('should display contact person name correctly', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Company One')).toBeInTheDocument();
      });
    });
  });

  describe('Error and loading states', () => {
    it('should handle loading state while fetching companies', async () => {
      authService.getAvailableCompanies.mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve(mockCompaniesWithImages), 100);
          })
      );

      render(<AllCompanies />);

      expect(screen.getByText(/Loading companies/i)).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Company One Inc')).toBeInTheDocument();
      });
    });

    it('should display error message when fetch fails', async () => {
      authService.getAvailableCompanies.mockRejectedValue(new Error('Fetch failed'));

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText('Failed to load companies')).toBeInTheDocument();
      });
    });

    it('should display message when no companies are available', async () => {
      authService.getAvailableCompanies.mockResolvedValue([]);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText(/No available companies/i)).toBeInTheDocument();
      });
    });
  });

  describe('User authentication', () => {
    it('should show login required message when user is not logged in', async () => {
      authUtils.getUserID.mockReturnValue(null);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(screen.getByText(/Please login to view available companies/i)).toBeInTheDocument();
      });

      expect(authService.getAvailableCompanies).not.toHaveBeenCalled();
    });

    it('should fetch companies with correct user ID', async () => {
      authUtils.getUserID.mockReturnValue('buyer-456');
      authService.getAvailableCompanies.mockResolvedValue(mockCompaniesWithImages);

      render(<AllCompanies />);

      await waitFor(() => {
        expect(authService.getAvailableCompanies).toHaveBeenCalledWith('buyer-456');
      });
    });
  });

  describe('Carousel interaction', () => {
    it('should render carousel with proper structure for multiple images', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompanyMixedImages[1]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const carouselItems = container.querySelectorAll('.carousel-item');
        expect(carouselItems.length).toBe(3);
      });
    });

    it('should have proper alt text for all verification images', async () => {
      authService.getAvailableCompanies.mockResolvedValue([mockCompaniesWithImages[0]]);

      const { container } = render(<AllCompanies />);

      await waitFor(() => {
        const images = container.querySelectorAll('img[alt*="Verification"]');
        expect(images[0]).toHaveAttribute('alt', 'Verification 1');
        expect(images[1]).toHaveAttribute('alt', 'Verification 2');
      });
    });
  });
});
