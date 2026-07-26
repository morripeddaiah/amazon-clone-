import axios from "axios";

const API = "http://localhost:5000/api/admin";

// Get Dashboard Statistics
export const getDashboardStats = async () => {
  const response = await axios.get(`${API}/dashboard`);
  return response.data;
};
