import api from './axios';

export const getDashboardStats = async () => {
  const response = await api.get('/admin/stats');

  return response.data;
};
