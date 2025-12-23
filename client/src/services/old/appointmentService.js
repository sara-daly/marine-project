import axios from "axios";

const API_URL = "http://localhost:4000/appointments";

/**
 * Create a new appointment
 * @param {Object} appointmentData - { 
 *   propertyId, 
 *   buyerEmail, 
 *   buyerPhoneNumber, 
 *   buyerLocation, 
 *   buyerMessage, 
 *   date, 
 *   time,
 *   sellerPhoneNumber 
 * }
 */
export const createAppointment = async (appointmentData) => {
  try {
    const res = await axios.post(API_URL, appointmentData);
    return res.data;
  } catch (error) {
    console.error("Error creating appointment:", error);
    throw error;
  }
};

/**
 * Get appointments for a specific property
 * @param {string} propertyId - The property ID
 */
export const getAppointmentsByProperty = async (propertyId) => {
  try {
    const res = await axios.get(`${API_URL}/property/${propertyId}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching appointments by property:", error);
    throw error;
  }
};

/**
 * Get all appointments (for admin)
 */
export const getAllAppointments = async () => {
  try {
    const res = await axios.get("http://localhost:4000/admin/appointments");
    return res.data;
  } catch (error) {
    console.error("Error fetching all appointments:", error);
    throw error;
  }
};

/**
 * Get appointments by buyer email
 * @param {string} buyerEmail - The buyer's email address
 */
export const getAppointmentsByBuyer = async (buyerEmail) => {
  try {
    const res = await axios.get(`${API_URL}/buyer/${buyerEmail}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching buyer appointments:", error);
    throw error;
  }
};

/**
 * Get appointments by seller phone number
 * @param {string} sellerPhoneNumber - The seller's phone number
 */
export const getAppointmentsBySeller = async (sellerPhoneNumber) => {
  try {
    const res = await axios.get(`${API_URL}/seller/${sellerPhoneNumber}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching seller appointments:", error);
    throw error;
  }
};

/**
 * Update appointment status
 * @param {string} appointmentId - The appointment ID
 * @param {string} status - New status ('pending', 'confirmed', 'cancelled')
 */
export const updateAppointmentStatus = async (appointmentId, status) => {
  try {
    const res = await axios.put(`${API_URL}/${appointmentId}/status`, { status });
    return res.data;
  } catch (error) {
    console.error("Error updating appointment status:", error);
    throw error;
  }
};

/**
 * Delete an appointment
 * @param {string} appointmentId - The appointment ID to delete
 */
export const deleteAppointment = async (appointmentId) => {
  try {
    const res = await axios.delete(`${API_URL}/${appointmentId}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting appointment:", error);
    throw error;
  }
};

/**
 * Get a single appointment by ID
 * @param {string} appointmentId - The appointment ID
 */
export const getAppointmentById = async (appointmentId) => {
  try {
    const res = await axios.get(`${API_URL}/${appointmentId}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching appointment:", error);
    throw error;
  }
};