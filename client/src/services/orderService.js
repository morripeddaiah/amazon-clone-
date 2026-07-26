import axios from "axios";

const API = "http://localhost:5000/api/orders";

export const createOrder = async (order) => {
  try {
    const response = await axios.post(API, order);
    return response.data;
  } catch (error) {
    console.error("Create Order Error:", error);
    throw error;
  }
};

export const getOrders = async () => {
  try {
    const response = await axios.get(API);
    console.log("Orders:", response.data);
    return response.data;
  } catch (error) {
    console.error("Get Orders Error:", error);
    throw error;
  }
};

export const updateOrderStatus = async (id, status, estimatedDelivery) => {
  try {
    const payload = {};
    if (status !== undefined) payload.status = status;
    if (estimatedDelivery !== undefined) payload.estimatedDelivery = estimatedDelivery;

    const response = await axios.put(`${API}/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error("Update Order Status Error:", error);
    throw error;
  }
};
