import axios from "axios";

const API = "http://localhost:5000/api/coupons";

export const applyCoupon = async (code, amount) => {
  const response = await axios.post(`${API}/apply`, {
    code,
    amount,
  });

  return response.data;
};
