import api from './axios';

export const loginUser = async (credentials) => {
  const response = await api.post('/users/login', credentials);

  return response.data;
};

export async function registerUser(userData) {
  const response = await api.post('/users/signup', userData);

  return response.data;
}

export const getCurrentUser = async () => {
  const response = await api.get('/users/me');

  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/users/logout', {});

  return response.data;
};

export const updateCurrentUser = async (userData) => {
  const response = await api.patch('/users/updateMe', userData);

  return response.data;
};

export const updateProfile = async (userData) => {
  const response = await api.patch('/users/updateMe', userData);

  return response.data;
};

export const updatePassword = async (passwordData) => {
  const response = await api.patch('/users/updateMyPassword', passwordData);

  return response.data;
};
