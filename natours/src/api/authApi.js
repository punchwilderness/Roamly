import api from './axios';

export const loginUser = async (credentials) => {
  const response = await api.post('/users/login', credentials, {
    withCredentials: true,
  });

  return response.data;
};

export async function registerUser(userData) {
  const response = await api.post('/users/signup', userData, { withCredentials: true });

  return response.data;
}

export const getCurrentUser = async () => {
  const response = await api.get('/users/me', {
    withCredentials: true,
  });

  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post(
    '/users/logout',
    {},
    {
      withCredentials: true,
    },
  );

  return response.data;
};
