import axios from "axios";

const API = "http://localhost:5000/api/payment";

export const createPaymentIntent = async (amount) => {
  const response = await axios.post(
    `${API}/create-payment-intent`,
    { amount }
  );

  return response.data;
};
