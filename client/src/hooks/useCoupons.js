import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { validateCoupon, getCoupons, createCoupon, updateCoupon, deleteCoupon } from '../api/coupons';
import toast from 'react-hot-toast';

export const useValidateCoupon = () => {
  return useMutation({
    mutationFn: validateCoupon,
    onError: (err) => toast.error(err.response?.data?.message || 'Invalid coupon'),
  });
};

export const useAdminCoupons = () => {
  return useQuery({
    queryKey: ['admin', 'coupons'],
    queryFn: getCoupons,
  });
};

export const useCreateCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
      toast.success('Coupon created');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });
};

export const useUpdateCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateCoupon(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
      toast.success('Coupon updated');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });
};

export const useDeleteCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
      toast.success('Coupon deleted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });
};
