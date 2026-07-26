import axios from "axios";
import { API_BASE_URL } from "../config";

const API = `${API_BASE_URL}/api/coupons`;

export const applyCoupon = async (code, amount) => {
  const response = await axios.post(`${API}/apply`, {
    code,
    amount,
  });

  return response.data;
};
