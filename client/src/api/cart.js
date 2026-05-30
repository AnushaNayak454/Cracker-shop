import api from './axios';

export const getCart = () => api.get('/cart').then((r) => r.data);
export const addToCart = (data) => api.post('/cart', data).then((r) => r.data);
export const updateCartItem = (itemId, data) => api.put(`/cart/${itemId}`, data).then((r) => r.data);
export const removeCartItem = (itemId) => api.delete(`/cart/${itemId}`).then((r) => r.data);
export const clearCart = () => api.delete('/cart').then((r) => r.data);
