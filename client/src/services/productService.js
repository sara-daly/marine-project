
import API from "./api";

const PRODUCT_URL = "/product"; 

// ----------------------
// Create a new product with images
// ----------------------
export const createProduct = async (formData) => {
  try {
    const response = await API.post(PRODUCT_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
};

// ----------------------
// Get all products
// ----------------------
export const getProducts = async (userID) => {
  try {
    const response = await API.get(`${PRODUCT_URL}/${userID}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getAllProducts = async () => {
  try {
    const response = await API.get(`${PRODUCT_URL}/all`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};



export const deleteProduct = async (productID) => {
  try {
    const response = await API.delete(`${PRODUCT_URL}/${productID}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};