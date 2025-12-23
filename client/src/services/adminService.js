// src/services/authService.js
import API from "./api";

// ===============================
// DELETE USER
// ===============================
export const deleteUser = async (userId) => {
  const response = await API.delete(`/admin/user/${userId}`);
  return response.data;
};

// ===============================
// GET ALL ORDERS
// ===============================
export const getAllOrders = async () => {
  const response = await API.get("/admin/orders");
  return response.data;
};

// ===============================
// GET ALL RATINGS
// ===============================
export const getAllRatings = async () => {
  const response = await API.get("/admin/ratings");
  return response.data;
};

// ===============================
// VERIFY PAYMENT
// ===============================
export const verifyPayment = async (orderID) => {
  const response = await API.put("/admin/verify-payment", { orderID });
  return response.data;
};

// ===============================
// VERIFY ARTISAN
// ===============================
export const verifyArtisan = async (artisanID) => {
  const response = await API.put("/admin/verify-artisan", { artisanID });
  return response.data;
};

/**
 * Fetch all unverified artisans
 * @returns {Promise<Object>} - List of unverified artisans
 */
export const getUnverifiedArtisans = async () => {
  const response = await API.get("/admin/unverified-artisans");
  return response.data;
};

