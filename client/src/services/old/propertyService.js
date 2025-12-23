import axios from "axios";

const API_URL = "http://localhost:4000/properties";
// fetch properties with filters 
export const fetchProperties = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    // Add only the allowed filters
    const allowedFilters = ['location', 'minPrice', 'maxPrice', 'minBedrooms', 'maxBedrooms', 'minArea', 'maxArea'];
    
    allowedFilters.forEach(key => {
      if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    
    const queryString = params.toString();
    const url = queryString ? `${API_URL}?${queryString}` : API_URL;
    
    const res = await axios.get(url);
    return res.data;
  } catch (error) {
    console.error("Error fetching properties:", error);
    throw error;
  }
};
// for admins
export const fetchPropertiesAdmin = async () => {
  try {
    const res = await axios.get(API_URL+"/admin");
    return res.data;
  } catch (error) {
    console.error("Error fetching properties:", error);
    throw error;
  }
};

/**
 * Add a new property
 * @param {Object} property - { title, price, location, images (array), description }
 */
export async function addProperty(formData) {
  const res = await axios.post("http://localhost:4000/properties", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}

/**
 * Update a property
 * @param {string} id - property id
 * @param {Object} updates - fields to update, e.g., { title: "New title" }
 */
export const updateProperty = async (id, updates) => {
  try {
    const res = await axios.put(`${API_URL}/publish/${id}`, updates);
    return res.data;
  } catch (error) {
    console.error("Error updating property:", error);
    throw error;
  }
};

/**
 * Delete a property
 * @param {string} id - property id
 */
export const deleteProperty = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting property:", error);
    throw error;
  }
};
