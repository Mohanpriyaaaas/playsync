import axios from 'axios';
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(cfg => {
  const t = localStorage.getItem('ps_token');
  if (t) cfg.headers.Authorization = 'Bearer ' + t;
  return cfg;
});

export const turfAPI = {
  getAll: () => api.get('/turfs/all'),
  getById: id => api.get('/turfs/' + id),
  search: q => api.get('/turfs/search?q=' + q),
  create: d => api.post('/turfs', d),
  update: (id,d) => api.put('/turfs/' + id, d),
  delete: id => api.delete('/turfs/' + id),
};

export const bookingAPI = {
  create: slotId => api.post('/bookings', { slotId }),
  myBookings: () => api.get('/bookings/my'),
  allBookings: () => api.get('/bookings/all'),
  cancel: id => api.put('/bookings/' + id + '/cancel'),
  updateStatus: (id,s) => api.put('/bookings/' + id + '/status?status=' + s),
};

export const otpAPI = {
  getAll: () => api.get('/otp/all'),
  getById: id => api.get('/otp/' + id),
  create: d => api.post('/otp', d),
  join: id => api.post('/otp/' + id + '/join'),
  leave: id => api.post('/otp/' + id + '/leave'),
  close: id => api.put('/otp/' + id + '/close'),
  participants: id => api.get('/otp/' + id + '/participants'),
};

export default api;
