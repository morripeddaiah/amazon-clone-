import axios from "axios";
import { API_BASE_URL } from "../config";

const API = `${API_BASE_URL}/api/products`;

export const getProducts = async (params = {}) => {
  const response = await axios.get(API, { params });
  return response.data;
};

export const getProduct = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};

export const addProduct = async (product) => {
  const response = await axios.post(API, product);
  return response.data;
};

export const updateProduct = async (id, product) => {
  const response = await axios.put(`${API}/${id}`, product);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};
