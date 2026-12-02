import AuthLayout from '../Components/auth/AuthLayout';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { registerUser } from '../api/authApi';
import useAuth from '../hooks/useAuth';

function Register() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError('');
      setLoading(true);

      const data = await registerUser(formData);

      setUser(data.data.user);
      navigate('/');
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          placeholder="Password"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="text-primary placeholder:text-primary/60 w-full rounded-full bg-white/20 px-5 py-3 outline-none"
          name="passwordConfirm"
          value={formData.passwordConfirm}
          onChange={handleChange}
        />
        {error && <p className="text-center text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className={`bg-tertiary text-primary w-full rounded-full py-3 font-semibold transition ${
            loading ? 'cursor-not-allowed opacity-60' : 'hover:bg-tertiary/80'
          }`}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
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
