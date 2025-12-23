import API from './api';

// Send artisan verification request
export const sendVerificationRequest = async (verificationData) => {
  const response = await API.post("/user/verification-request", verificationData);
  return response.data;
};

// Add artisan profile
export const addArtistProfile = async (profileData) => {
  const response = await API.post("/user/add-profile", profileData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};
// 
export const getArtistProfile = async (userID) => {
  const response = await API.get(`/user/profile/${userID}`);
  return response.data;
};

