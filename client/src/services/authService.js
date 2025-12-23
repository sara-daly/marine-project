// src/services/authService.js
import axios from "axios";

const API = "http://localhost:4000";

// ---------------------------
// Register
// ---------------------------
export const registerUser = async ({
  fullName,
  userEmail,
  password,
  phoneNumber,
  role,
}) => {
  const res = await axios.post(`${API}/auth/register`, {
    fullName,
    userEmail,
    password,
    phoneNumber,
    role,
  });
  return res.data; // { message }
};
// ---------------------------
// Login
// ---------------------------
export const loginUser = async ({ userEmail, password }) => {
  const res = await axios.post(`${API}/auth/login`, {
    userEmail,
    password,
  });

  return res.data; 
};

export const getUserDetails = async (userID) => {
  const res = await axios.get(`${API}/auth/user/${userID}`);
  return res.data;
};

export const getAllCompanies = async () => {
  const res = await axios.get(`${API}/auth/companies/all/list`);
  return res.data;
};

export const getAvailableCompanies = async (buyerID) => {
  const res = await axios.get(`${API}/auth/companies/available/${buyerID}`);
  return res.data;
};



// import API from './api';

// export const authService = {
//   // Register user
//   register: (userData) => API.post('/auth/register', userData),
  
//   // Login user
//   login: (credentials) => API.post('/auth/login', credentials),
  
//   // Logout (client-side only)
//   logout: () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//   },
  
//   // Get current user
//   getCurrentUser: () => {
//     const token = localStorage.getItem('token');
//     if (!token) return null;
    
//     // Decode token to get user info
//     try {
//       const base64Url = token.split('.')[1];
//       const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//       const jsonPayload = decodeURIComponent(
//         atob(base64).split('').map(function(c) {
//           return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
//         }).join('')
//       );
//       return JSON.parse(jsonPayload);
//     } catch (error) {
//       return null;
//     }
//   },
// };