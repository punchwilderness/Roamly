import { Link } from 'react-router-dom';
import { useState } from 'react';
import useLogin from '../hooks/useLogin';

import AuthLayout from '../Components/auth/AuthLayout';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { mutate, isPending } = useLogin();

  return (
    <AuthLayout>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();

          mutate({
            email,
            password,
          });
        }}
      >
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <button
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
