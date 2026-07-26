import axios from "axios";

const API = "http://localhost:5000/api/reviews";

// Get Reviews of a Product
export const getReviews = async (productId) => {
  const response = await axios.get(`${API}/${productId}`);
  return response.data;
};

// Add Review
export const addReview = async (review) => {
  const response = await axios.post(API, review);
  return response.data;
};

// Delete Review
export const deleteReview = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};
