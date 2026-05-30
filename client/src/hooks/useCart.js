import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCart, addToCart, updateCartItem, removeCartItem, clearCart } from '../api/cart';
import useCartStore from '../stores/cartStore';
import toast from 'react-hot-toast';

export const useGetCart = (enabled = true) => {
  const setCart = useCartStore((s) => s.setCart);

  return useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const data = await getCart();
      setCart(data.cart);
      return data.cart;
    },
    enabled: !!enabled,
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addToCart,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to add to cart'),
  });
};

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ itemId, quantity }) => updateCartItem(itemId, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update'),
  });
};

export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Item removed');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to remove'),
  });
};

export const useClearCart = () => {
  const queryClient = useQueryClient();
  const clearCartStore = useCartStore((s) => s.clearCart);

  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      clearCartStore();
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};
