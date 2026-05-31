import api from '../api/axiosConfig.js';

export const orderService = {
  place: () => api.post('/orders').then((r) => r.data),
  list: () => api.get('/orders').then((r) => r.data),
  get: (id) => api.get(`/orders/${id}`).then((r) => r.data),
  updateStatus: (id, payload) => api.put(`/orders/${id}/status`, payload).then((r) => r.data)
};

