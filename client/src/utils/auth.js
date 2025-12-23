import { jwtDecode } from "jwt-decode";

/**
 * Save the token to localStorage
 */
export const saveToken = (token) => {
  localStorage.setItem("token", token);
};

/**
 * Get the token from localStorage
 */
export const getToken = () => {
  return localStorage.getItem("token");
};

/**
 * Remove the token from localStorage (logout)
 */
export const removeToken = () => {
  localStorage.removeItem("token");
};

/**
 * Check if a user is authenticated (token exists)
 */
export const isAuthenticated = () => {
  return !!getToken();
};

/**
 * Decode JWT payload to access data (exp, role, id, etc.)
 */
export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Invalid or corrupted token:", error);
    return null;
  }
};

/**
 * Get the user role from the token (e.g., "user", "admin", "seller")
 */
export const getUserRole = () => {
  const payload = decodeToken();
  return payload ? payload.role : null;
};
/**
 * Get the user phone number
 */
export const getUserNumber = () => {
  const payload = decodeToken();
  return payload ? payload.phoneNumber : null;
};
/**
 * Get the user name
 */
export const getUserName = () => {
  const payload = decodeToken();
  return payload ? payload.userName : null;
};
/**
 * Get the user email
 */
export const getUserEmail = () => {
  const payload = decodeToken();
  return payload ? payload.userEmail : null;
};


export const getUserID = () => {
  const payload = decodeToken();
  return payload ? payload.userId : null;
};


// check if verified
export const getVerificationStatus = () => {
  const payload = decodeToken();
  return payload ? payload.isVerified : null;
};

