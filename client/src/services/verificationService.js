// client/src/services/verificationService.js
import API from "./api"; // import the shared axios instance

const VERIFICATION_URL = "/verification";

// ----------------------
// Create Verification Request
// ----------------------
export const createVerificationRequest = async (formData) => {
  try {
    const response = await API.post(VERIFICATION_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

// ----------------------
// Approve Verification (mark user as verified)
// ----------------------
export const approveVerification = async (companyUserID) => {
  try {
    const response = await API.put(VERIFICATION_URL, { companyUserID });
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

// ----------------------
// Delete User by companyUserID
// ----------------------
export const deleteUser = async (companyUserID) => {
  try {
    const response = await API.delete(`${VERIFICATION_URL}/${companyUserID}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

// ----------------------
// Get All Verification Requests
// ----------------------
export const getVerificationRequests = async () => {
  try {
    const response = await API.get(VERIFICATION_URL);
    console.log(response);
    return response.data.verification;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};
