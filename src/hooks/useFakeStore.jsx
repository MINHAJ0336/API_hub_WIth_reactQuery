import { useQuery } from '@tanstack/react-query';
import { apiServices } from '../services/api';

export const useProducts = (limit = 8) => {
  return useQuery({
    queryKey: ['products', limit],
    queryFn: () => apiServices.fakeStore.getProducts(limit),
    select: (response) => response.data,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => apiServices.fakeStore.getCategories(),
    select: (response) => response.data,
    staleTime: 30 * 60 * 1000, // Categories don't change often
  });
};

export const useProductsByCategory = (category) => {
  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: () => apiServices.fakeStore.getProductsByCategory(category),
    select: (response) => response.data,
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCartStats = () => {
  return useQuery({
    queryKey: ['carts'],
    queryFn: () => apiServices.fakeStore.getCarts(),
    select: (response) => {
      const carts = response.data;
      const totalItems = carts.reduce((sum, cart) => sum + cart.products.length, 0);
      const totalValue = carts.reduce((sum, cart) => 
        sum + cart.products.reduce((s, p) => s + p.quantity * 100, 0), 0);
      return { carts, totalItems, totalValue };
    },
    staleTime: 15 * 60 * 1000,
  });
};