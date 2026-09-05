import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Login.css';

export default function Login() {
  const { login, isAuthenticated } = useSchool();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) return null;

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(form.email, form.password);
    if (result === true) {
      navigate('/admin');
    } else {
      setError(result || 'Invalid email or password. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <div className="login__box">
        {/* Logo */}
        <div className="login__logo">
          <div className="login__logo-icon">C</div>
          <div className="login__school-name">Chandrasurya Academy</div>
          <div className="login__subtitle">Administration Portal</div>
        </div>

        <h2 className="login__title">Welcome Back</h2>
        <p className="login__description">Sign in to access the admin dashboard</p>

        <form className="login__form" onSubmit={handleSubmit}>
          {error && (
            <div className="login__error">
              <span>⚠️</span>
              {error}
            </div>
          )}

          <div className="login__field">
            <label className="login__label">Email</label>
            <div className="login__input-wrapper">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`login__input ${error ? 'error' : ''}`}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="login__field">
            <label className="login__label">Password</label>
            <div className="login__input-wrapper">
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className={`login__input ${error ? 'error' : ''}`}
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="login__submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div className="login__back">
          <span>← </span>
          <Link to="/">Back to school website</Link>
        </div>
      </div>
    </div>
  );
}