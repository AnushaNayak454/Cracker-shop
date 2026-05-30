import api from './axios';

export const placeOrder = (data) => api.post('/orders', data).then((r) => r.data);
export const getMyOrders = () => api.get('/orders/my').then((r) => r.data);
export const getOrder = (id) => api.get(`/orders/${id}`).then((r) => r.data);
export const getAllOrders = () => api.get('/orders').then((r) => r.data);
export const updateOrderStatus = (id, data) => api.put(`/orders/${id}/status`, data).then((r) => r.data);
