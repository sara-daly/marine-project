// import axios from 'axios';

// const API = axios.create({
//   baseURL: 'http://localhost:5000/', // Your backend URL
// });

// // Add token to requests automatically
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Handle token expiration
// API.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       window.location.href = '/';
//     }
//     return Promise.reject(error);
//   }
// );

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000", // your backend URL
});

// No auth headers
// No interceptors
// No token logic

export default API;
