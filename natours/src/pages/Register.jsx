import AuthLayout from '../Components/auth/AuthLayout';
import { Link } from 'react-router-dom';

function Register() {
  return (
    <AuthLayout>
      <form className="space-y-5">
        <input
          type="text"
          placeholder="Full Name"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
        />

        <button className="bg-tertiary text-primary hover:bg-tertiary/80 w-full rounded-full py-3 font-semibold transition">
          Create Account
        </button>
      </form>

      <p className="text-primary/70 mt-6 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-tertiary font-semibold">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
