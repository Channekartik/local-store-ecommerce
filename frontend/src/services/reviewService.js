import api from '../api/axiosConfig.js';

export const reviewService = {
  create: (payload) => api.post('/reviews', payload).then((r) => r.data),
  byProduct: (id) => api.get(`/reviews/product/${id}`).then((r) => r.data)
};
