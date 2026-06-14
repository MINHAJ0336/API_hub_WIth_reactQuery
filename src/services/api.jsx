import axios from 'axios';
import { toast } from 'react-toastify';

// Axios instance with interceptors
const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add loading indicators here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      toast.error('API endpoint not found');
    } else if (error.response?.status === 500) {
      toast.error('Server error. Please try again later.');
    } else if (error.code === 'ECONNABORTED') {
      toast.error('Request timeout. Please check your connection.');
    } else {
      toast.error(error.message || 'An error occurred');
    }
    return Promise.reject(error);
  }
);

// API Services
export const apiServices = {
  // JSONPlaceholder API
  jsonPlaceholder: {
    getPosts: (limit = 12) => api.get(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`),
    getPostById: (id) => api.get(`https://jsonplaceholder.typicode.com/posts/${id}`),
    getComments: (postId) => api.get(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`),
    getUsers: () => api.get('https://jsonplaceholder.typicode.com/users'),
  },

  // Fake Store API
  fakeStore: {
    getProducts: (limit = 8) => api.get(`https://fakestoreapi.com/products?limit=${limit}`),
    getProductById: (id) => api.get(`https://fakestoreapi.com/products/${id}`),
    getCategories: () => api.get('https://fakestoreapi.com/products/categories'),
    getProductsByCategory: (category) => api.get(`https://fakestoreapi.com/products/category/${category}`),
    getCarts: () => api.get('https://fakestoreapi.com/carts'),
  },

  // DummyJSON API
  dummyJson: {
    getUsers: (limit = 12) => api.get(`https://dummyjson.com/users?limit=${limit}&select=firstName,lastName,email,phone,age,gender,birthDate,address,company`),
    getProducts: (limit = 10) => api.get(`https://dummyjson.com/products?limit=${limit}`),
    getPosts: (limit = 10) => api.get(`https://dummyjson.com/posts?limit=${limit}`),
    getTodos: (limit = 10) => api.get(`https://dummyjson.com/todos?limit=${limit}`),
    searchUsers: (query) => api.get(`https://dummyjson.com/users/search?q=${query}`),
  },
};

export default api;