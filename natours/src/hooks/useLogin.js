import { useMutation } from '@tanstack/react-query';
import { loginUser } from '../api/authApi';

function useLogin() {
  return useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      console.log('Login success:', data);

      // temporary
      localStorage.setItem('token', data.token);
    },

    onError: (error) => {
      console.log(error.response?.data?.message || 'Login failed');
    },
  });
}

export default useLogin;
