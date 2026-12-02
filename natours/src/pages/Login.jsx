import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useLogin from '../hooks/useLogin';
import useAuth from '../hooks/useAuth';

import AuthLayout from '../Components/auth/AuthLayout';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { setUser } = useAuth();
  const navigate = useNavigate();

  const { mutate, isPending } = useLogin({
    onSuccess: (data) => {
      setError('');
      setUser(data.data.user);
      navigate('/');
    },

    onError: (error) => {
      setError(error.response?.data?.message ?? 'Login failed');
    },
  });

  return (
    <AuthLayout>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();

          mutate({
            email: email.trim(),
            password,
          });
        }}
      >
        <input
          type="email"
          autoComplete="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <input
          type="password"
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        {error && <p className="text-center text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={isPending}
          className="bg-tertiary text-primary w-full rounded-full py-3 font-semibold"
        >
          {isPending ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="text-primary/70 mt-6 text-center">
        Don't have an account?{' '}
        <Link to="/register" className="text-tertiary font-semibold">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
