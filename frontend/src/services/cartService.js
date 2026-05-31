import api from '../api/axiosConfig.js';

export const cartService = {
  get: () => api.get('/cart').then((r) => r.data),
  add: (productId, quantity) => api.post('/cart/add', { productId, quantity }).then((r) => r.data),
  update: (productId, quantity) => api.put('/cart/update', { productId, quantity }).then((r) => r.data),
  remove: (productId) => api.delete('/cart/remove', { params: { productId } }).then((r) => r.data)
};

