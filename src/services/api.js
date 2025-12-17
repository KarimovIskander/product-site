import axios from 'axios';

const API_URL = 'https://dummyjson.com';

export const api = {
  getProducts: async (limit = 8, skip = 0) => {
    const response = await axios.get(
      `${API_URL}/products?limit=${limit}&skip=${skip}`
    );
    return response.data;
  },

  getProduct: async (id) => {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
  },

  createProduct: async (product) => {
    const response = await axios.post(`${API_URL}/products/add`, product, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  },
  updateProduct: async (id, product) => {
    const response = await axios.put(
      `${API_URL}/products/${id}`,
      product,
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
    return response.data;
  },
  deleteProduct: async (id) => {
    const response = await axios.delete(`${API_URL}/products/${id}`);
    return response.data;
  },
};