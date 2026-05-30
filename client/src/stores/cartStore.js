import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  coupon: null,
  discount: 0,

  setCart: (cart) =>
    set({
      items: cart?.items || [],
    }),

  setCoupon: (coupon, discount) =>
    set({
      coupon,
      discount,
    }),

  clearCoupon: () =>
    set({
      coupon: null,
      discount: 0,
    }),

  clearCart: () =>
    set({
      items: [],
      coupon: null,
      discount: 0,
    }),

  getItemCount: () => {
    const state = useCartStore.getState();
    return state.items.reduce((total, item) => total + item.quantity, 0);
  },

  getSubtotal: () => {
    const state = useCartStore.getState();
    return state.items.reduce((total, item) => {
      const variant = item.product?.variants?.find(
        (v) => v._id === item.variantId
      );
      return total + (variant?.price || 0) * item.quantity;
    }, 0);
  },
}));

export default useCartStore;
