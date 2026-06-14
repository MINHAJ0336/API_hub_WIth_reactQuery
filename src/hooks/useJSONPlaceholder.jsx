import { useQuery, useQueries } from '@tanstack/react-query';
import { apiServices } from '../services/api';

export const usePosts = (limit = 12) => {
  return useQuery({
    queryKey: ['posts', limit],
    queryFn: () => apiServices.jsonPlaceholder.getPosts(limit),
    select: (response) => response.data,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => apiServices.jsonPlaceholder.getUsers(),
    select: (response) => response.data,
    staleTime: 10 * 60 * 1000,
  });
};

export const usePostWithComments = (postId) => {
  return useQueries({
    queries: [
      {
        queryKey: ['post', postId],
        queryFn: () => apiServices.jsonPlaceholder.getPostById(postId),
        enabled: !!postId,
      },
      {
        queryKey: ['comments', postId],
        queryFn: () => apiServices.jsonPlaceholder.getComments(postId),
        enabled: !!postId,
      },
    ],
    combine: (results) => {
      return {
        data: {
          post: results[0].data?.data,
          comments: results[1].data?.data,
        },
        isLoading: results.some((result) => result.isLoading),
        isError: results.some((result) => result.isError),
      };
    },
  });
};