import API from "./api";

// Adjust baseURL to match your backend server
const POSR_URL = "/post"; 

// ----------------------
// Create a new post with images
// ----------------------
export const createPost = async (formData) => {
  try {
    const response = await API.post(POSR_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};

// ----------------------
// Get all posts
// ----------------------
export const getPosts = async () => {
  try {
    const response = await API.get(POSR_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};

// ----------------------
// Delete a post by ID
// ----------------------
export const deletePost = async (postID) => {
  try {
    const response = await API.delete(`${POSR_URL}/${postID}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};