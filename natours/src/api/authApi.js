import api from './axios';

export async function loginUser(credentials) {
  const response = await api.post('/users/login', credentials);

  return response.data;
}

export async function registerUser(userData) {
  const response = await api.post('/users/signup', userData, { withCredentials: true });

  return response.data;
}
