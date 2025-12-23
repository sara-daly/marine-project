// client/src/services/serviceService.js

import API from "./api"; 

const SERVICE_URL = "/service";

// ----------------------
// Create a new Service
// ----------------------
export const createService = async (formData) => {
  try {
    const response = await API.post(SERVICE_URL, formData, {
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
// Delete a Service by ID
// ----------------------
export const deleteService = async (serviceID) => {
  try {
    const response = await API.delete(`${SERVICE_URL}/${serviceID}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

export const getService = async (companyID) => {
  try {
    const response = await API.get(`${SERVICE_URL}/company/${companyID}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

export const getServiceByType = async (serviceType) => {
  try {
    const response = await API.get(`${SERVICE_URL}/${serviceType}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};
