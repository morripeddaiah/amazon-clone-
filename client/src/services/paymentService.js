import axios from "axios";
import { API_BASE_URL } from "../config";

const API = `${API_BASE_URL}/api/payment`;

export const createPaymentIntent = async (amount) => {
  const response = await axios.post(
    `${API}/create-payment-intent`,
    { amount }
  );

  return response.data;
};
