import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Transportation from '../pages/buyer/Transportation';
import * as serviceService from '../services/serviceService';
import * as orderService from '../services/orderService';
import * as authUtils from '../utils/auth';

vi.mock('../services/serviceService');
vi.mock('../services/orderService');
vi.mock('../utils/auth');

const mockTransportationServices = [
  {
    _id: '1',
    title: 'Moving Service',
    description: 'Professional moving services for residential and commercial needs',
    price: 150,
    serviceType: 'transportation',
    serviceImages: ['/images/moving1.jpg', '/images/moving2.jpg'],
    companyID: {
      _id: 'company1',
      companyName: 'Quick Movers',
      fullName: 'Quick Movers LLC',
    },
  },
  {
    _id: '2',
    title: 'Delivery Service',
    description: 'Fast and reliable delivery to any location',
    price: 50,
    serviceType: 'transportation',
    serviceImages: ['/images/delivery.jpg'],
    companyID: {
      _id: 'company2',
      companyName: 'Express Delivery',
      fullName: 'Express Delivery Co',
    },
  },
  {
    _id: '3',
    title: 'Cargo Transport',
    description: 'Heavy cargo transportation and logistics',
    price: 300,
    serviceType: 'transportation',
    serviceImages: [],
    companyID: {
      _id: 'company3',
      fullName: 'Cargo Logistics',
    },
  },
];

describe('Transportation Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authUtils.getUserID.mockReturnValue('buyer-123');
  });

  describe('Component renders with transportation services', () => {
    it('should display transportation services heading', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      expect(screen.getByText('Transportation Services')).toBeInTheDocument();
    });

    it('should fetch services on component mount', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(serviceService.getServiceByType).toHaveBeenCalledWith('transportation');
      });
    });

    it('should display all transportation services', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
        expect(screen.getByText('Delivery Service')).toBeInTheDocument();
        expect(screen.getByText('Cargo Transport')).toBeInTheDocument();
      });
    });

    it('should display service prices correctly', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('$150')).toBeInTheDocument();
        expect(screen.getByText('$50')).toBeInTheDocument();
        expect(screen.getByText('$300')).toBeInTheDocument();
      });
    });

    it('should display company names for each service', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Quick Movers')).toBeInTheDocument();
        expect(screen.getByText('Express Delivery')).toBeInTheDocument();
        expect(screen.getByText('Cargo Logistics')).toBeInTheDocument();
      });
    });

    it('should truncate long descriptions', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const descriptions = container.querySelectorAll('.card-description');
        descriptions.forEach((desc) => {
          expect(desc.textContent.length).toBeLessThanOrEqual(83);
        });
      });
    });

    it('should display service cards for each transportation service', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const cards = container.querySelectorAll('.product-card');
        expect(cards.length).toBe(3);
      });
    });
  });

  describe('Service images handling', () => {
    it('should display service images when available', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const img = container.querySelector('img[alt="Transportation Service"]');
        expect(img).toBeInTheDocument();
        expect(img.src).toContain('http://localhost:4000/images/moving1.jpg');
      });
    });

    it('should display placeholder image when no service images', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[2]]);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const img = container.querySelector('img[alt="Transportation Service"]');
        expect(img).toBeInTheDocument();
        expect(img.src).toContain('placeholder.com');
      });
    });

    it('should use first image when multiple service images available', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const img = container.querySelector('img[alt="Transportation Service"]');
        expect(img.src).toContain('moving1.jpg');
        expect(img.src).not.toContain('moving2.jpg');
      });
    });
  });

  describe('Filter by company functionality', () => {
    it('should display filter dropdown when services available', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByDisplayValue('All Companies')).toBeInTheDocument();
      });
    });

    it('should list unique companies in filter', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByDisplayValue('All Companies')).toBeInTheDocument();
        expect(screen.getByText('Quick Movers')).toBeInTheDocument();
        expect(screen.getByText('Express Delivery')).toBeInTheDocument();
        expect(screen.getByText('Cargo Logistics')).toBeInTheDocument();
      });
    });

    it('should filter services by selected company', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
      });

      const filterSelect = screen.getByDisplayValue('All Companies');
      fireEvent.change(filterSelect, { target: { value: 'Quick Movers' } });

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
        expect(screen.queryByText('Delivery Service')).not.toBeInTheDocument();
      });
    });

    it('should show all services when All Companies is selected', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
      });

      const filterSelect = screen.getByDisplayValue('All Companies');
      fireEvent.change(filterSelect, { target: { value: 'Quick Movers' } });

      await waitFor(() => {
        expect(screen.queryByText('Delivery Service')).not.toBeInTheDocument();
      });

      fireEvent.change(filterSelect, { target: { value: '' } });

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
        expect(screen.getByText('Delivery Service')).toBeInTheDocument();
      });
    });
  });

  describe('Request Service button interaction', () => {
    it('should display Request Service button for each service with company ID', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        const buttons = screen.getAllByText('Request Service');
        expect(buttons.length).toBeGreaterThanOrEqual(2);
      });
    });

    it('should open modal when Request Service button clicked', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from Quick Movers/)).toBeInTheDocument();
      });
    });

    it('should show alert when requesting service without login', async () => {
      authUtils.getUserID.mockReturnValue(null);
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      
      global.alert = vi.fn();
      fireEvent.click(requestButton);

      expect(global.alert).toHaveBeenCalledWith('Please login to request a service');
    });

    it('should disable button when company ID is missing', async () => {
      const serviceWithoutCompanyID = {
        ...mockTransportationServices[0],
        companyID: null,
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithoutCompanyID]);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const button = container.querySelector('.contact-btn');
        expect(button).toBeDisabled();
        expect(button.textContent).toContain('Company Info Missing');
      });
    });

    it('should display correct service info in modal', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByDisplayValue('Moving Service')).toBeInTheDocument();
        expect(screen.getByDisplayValue('$150')).toBeInTheDocument();
      });
    });
  });

  describe('Modal interaction', () => {
    it('should close modal when Cancel button clicked', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const cancelButton = screen.getByText('Cancel');
      fireEvent.click(cancelButton);

      await waitFor(() => {
        expect(screen.queryByText(/Request Service from/)).not.toBeInTheDocument();
      });
    });

    it('should accept input in description field', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'I need help moving to a new house' } });

      expect(descriptionInput.value).toBe('I need help moving to a new house');
    });

    it('should prevent submission with empty description', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      expect(global.alert).toHaveBeenCalledWith('Please enter a description');
    });

    it('should prevent submission with only whitespace', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: '   ' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      expect(global.alert).toHaveBeenCalledWith('Please enter a description');
    });
  });

  describe('Order submission', () => {
    it('should submit order with correct data', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);
      orderService.createOrder.mockResolvedValue({ success: true });

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'Need moving assistance' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(orderService.createOrder).toHaveBeenCalledWith({
          buyerID: 'buyer-123',
          artisanID: 'company1',
          description: 'Need moving assistance',
          serviceType: 'transportation',
        });
        expect(global.alert).toHaveBeenCalledWith('Order sent successfully!');
      });
    });

    it('should close modal after successful order submission', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);
      orderService.createOrder.mockResolvedValue({ success: true });

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'Need moving assistance' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(screen.queryByText(/Request Service from/)).not.toBeInTheDocument();
      });
    });

    it('should clear form after successful submission', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);
      orderService.createOrder.mockResolvedValue({ success: true });

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'Need moving assistance' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(descriptionInput.value).toBe('');
      });
    });

    it('should prevent submission when user not logged in', async () => {
      authUtils.getUserID.mockReturnValue(null);
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'Need moving assistance' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      expect(global.alert).toHaveBeenCalledWith('Please login to submit an order');
      expect(orderService.createOrder).not.toHaveBeenCalled();
    });

    it('should show error alert on failed order submission', async () => {
      const errorResponse = {
        response: {
          data: { error: 'Service not available' },
        },
      };
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);
      orderService.createOrder.mockRejectedValue(errorResponse);

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'Need moving assistance' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(global.alert).toHaveBeenCalledWith('Failed to send order: Service not available');
      });
    });

    it('should handle generic error response', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);
      orderService.createOrder.mockRejectedValue(new Error('Network error'));

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'Need moving assistance' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(global.alert).toHaveBeenCalledWith('Failed to send order');
      });
    });
  });

  describe('Error and loading states', () => {
    it('should display loading state while fetching services', async () => {
      serviceService.getServiceByType.mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve(mockTransportationServices), 100);
          })
      );

      render(<Transportation />);

      expect(screen.getByText('Loading services...')).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
      });
    });

    it('should display error message when fetch fails', async () => {
      serviceService.getServiceByType.mockRejectedValue(new Error('Fetch failed'));

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Failed to load transportation services')).toBeInTheDocument();
      });
    });

    it('should display no services message when empty array returned', async () => {
      serviceService.getServiceByType.mockResolvedValue([]);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('No transportation services available')).toBeInTheDocument();
      });
    });

    it('should display message when no services match filter', async () => {
      serviceService.getServiceByType.mockResolvedValue(mockTransportationServices);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Moving Service')).toBeInTheDocument();
      });

      const filterSelect = screen.getByDisplayValue('All Companies');
      fireEvent.change(filterSelect, { target: { value: 'Quick Movers' } });

      const filterButton = await screen.findByText(/No services from/);
      expect(filterButton).toBeInTheDocument();
    });
  });

  describe('Company ID extraction', () => {
    it('should use _id property when available', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);
      orderService.createOrder.mockResolvedValue({ success: true });

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'test' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(orderService.createOrder).toHaveBeenCalledWith(
          expect.objectContaining({
            artisanID: 'company1',
          })
        );
      });
    });

    it('should show error when company ID is missing', async () => {
      const serviceWithoutCompanyID = {
        ...mockTransportationServices[0],
        companyID: { companyName: 'Test Company' },
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithoutCompanyID]);
      orderService.createOrder.mockResolvedValue({ success: true });

      render(<Transportation />);

      const requestButton = await screen.findByText('Request Service');
      fireEvent.click(requestButton);

      await waitFor(() => {
        expect(screen.getByText(/Request Service from/)).toBeInTheDocument();
      });

      const descriptionInput = screen.getByPlaceholderText('Enter your service request details...');
      fireEvent.change(descriptionInput, { target: { value: 'test' } });

      global.alert = vi.fn();
      const sendButton = screen.getByText('Send Request');
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(global.alert).toHaveBeenCalledWith('Service company information is missing. Please try again.');
      });
    });
  });

  describe('Edge cases', () => {
    it('should handle service with null description', async () => {
      const serviceWithoutDescription = {
        ...mockTransportationServices[0],
        description: null,
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithoutDescription]);

      const { container } = render(<Transportation />);

      await waitFor(() => {
        const descriptions = container.querySelectorAll('.card-description');
        expect(descriptions[0].textContent).toContain('No description available');
      });
    });

    it('should handle service with null companyID fullName', async () => {
      const serviceWithoutFullName = {
        ...mockTransportationServices[0],
        companyID: { _id: 'company1', companyName: 'Test' },
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithoutFullName]);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Test')).toBeInTheDocument();
      });
    });

    it('should handle service without price', async () => {
      const serviceWithoutPrice = {
        ...mockTransportationServices[0],
        price: null,
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithoutPrice]);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('$N/A')).toBeInTheDocument();
      });
    });

    it('should handle API returning non-array data', async () => {
      serviceService.getServiceByType.mockResolvedValue(null);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('No transportation services available')).toBeInTheDocument();
      });
    });
  });

  describe('Company name handling', () => {
    it('should use companyName when available', async () => {
      serviceService.getServiceByType.mockResolvedValue([mockTransportationServices[0]]);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Quick Movers')).toBeInTheDocument();
      });
    });

    it('should fallback to fullName when companyName is null', async () => {
      const serviceWithNullCompanyName = {
        ...mockTransportationServices[2],
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithNullCompanyName]);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Cargo Logistics')).toBeInTheDocument();
      });
    });

    it('should display Company when both companyName and fullName are missing', async () => {
      const serviceWithoutNames = {
        ...mockTransportationServices[0],
        companyID: { _id: 'company1' },
      };
      serviceService.getServiceByType.mockResolvedValue([serviceWithoutNames]);

      render(<Transportation />);

      await waitFor(() => {
        expect(screen.getByText('Company')).toBeInTheDocument();
      });
    });
  });
});
