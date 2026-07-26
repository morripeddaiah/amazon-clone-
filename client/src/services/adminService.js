import axios from "axios";
import { API_BASE_URL } from "../config";

const API = `${API_BASE_URL}/api/admin`;

// Get Dashboard Statistics
export const getDashboardStats = async () => {
  const response = await axios.get(`${API}/dashboard`);
  return response.data;
};
