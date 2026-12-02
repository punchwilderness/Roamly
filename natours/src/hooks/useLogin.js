import { useMutation } from '@tanstack/react-query';
import { loginUser } from '../api/authApi';

function useLogin(options = {}) {
  return useMutation({
    mutationFn: loginUser,
    ...options,
  });
}

export default useLogin;
