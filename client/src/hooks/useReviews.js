import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProductReviews, addReview, deleteReview } from '../api/reviews';
import toast from 'react-hot-toast';

export const useProductReviews = (productId) => {
  return useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => getProductReviews(productId),
    enabled: !!productId,
  });
};

export const useAddReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ productId, data }) => addReview(productId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Review submitted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to submit review'),
  });
};

export const useDeleteReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Review deleted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete review'),
  });
};
