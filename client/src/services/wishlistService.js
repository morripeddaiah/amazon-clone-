import axios from "axios";

const API = "http://localhost:5000/api/wishlist";

export const getWishlist = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const addWishlist = async (data) => {
  const response = await axios.post(API, data);
  return response.data;
};

export const removeWishlist = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};
