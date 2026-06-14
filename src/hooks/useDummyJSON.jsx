import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { apiServices } from '../services/api';

export const useDummyUsers = (limit = 12) => {
  return useQuery({
    queryKey: ['dummyUsers', limit],
    queryFn: () => apiServices.dummyJson.getUsers(limit),
    select: (response) => response.data.users,
    staleTime: 5 * 60 * 1000,
  });
};

export const useDummyProducts = (limit = 10) => {
  return useQuery({
    queryKey: ['dummyProducts', limit],
    queryFn: () => apiServices.dummyJson.getProducts(limit),
    select: (response) => response.data.products,
    staleTime: 5 * 60 * 1000,
  });
};

export const useDummyPosts = (limit = 10) => {
  return useQuery({
    queryKey: ['dummyPosts', limit],
    queryFn: () => apiServices.dummyJson.getPosts(limit),
    select: (response) => response.data.posts,
    staleTime: 5 * 60 * 1000,
  });
};

export const useSearchUsers = (searchTerm) => {
  return useQuery({
    queryKey: ['searchUsers', searchTerm],
    queryFn: () => apiServices.dummyJson.searchUsers(searchTerm),
    select: (response) => response.data.users,
    enabled: searchTerm?.length >= 2,
    staleTime: 2 * 60 * 1000,
  });
};

export const useInfiniteDummyProducts = () => {
  return useInfiniteQuery({
    queryKey: ['infiniteProducts'],
    queryFn: ({ pageParam = 0 }) => 
      apiServices.dummyJson.getProducts(10, pageParam * 10),
    getNextPageParam: (lastPage, pages) => {
      if (pages.length * 10 < lastPage.data.total) {
        return pages.length;
      }
      return undefined;
    },
    select: (data) => ({
      pages: data.pages,
      pageParams: data.pageParams,
      totalItems: data.pages[0]?.data.total || 0,
    }),
  });
};