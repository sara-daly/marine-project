import API from "./api";

const PROFILE_URL = "/profile";

export const getProfileByUserId = async (companyUserID) => {
  try {
    const response = await API.get(`${PROFILE_URL}/${companyUserID}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

export const createProfile = async (formData) => {
  try {
    const response = await API.post(PROFILE_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};

export const deleteProfile = async (companyUserID) => {
  try {
    const response = await API.delete(`${PROFILE_URL}/${companyUserID}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Network error" };
  }
};
