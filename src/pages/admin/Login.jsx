import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import { login } from '../../services/authService.js';

export default function Login() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login: setAuthenticated } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') || '').trim();
    const password = String(data.get('password') || '');

    setLoading(true);
    setError('');

    try {
      const response = await login(email, password);
      if (response.user?.role !== 'admin') {
        throw new Error('This account does not have administrator access.');
      }
      setAuthenticated(response.user);
      navigate(location.state?.from?.pathname || '/admin/dashboard', { replace: true });
    } catch (loginError) {
      setError(loginError.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-mark">MR</div>
        <p>Portfolio administration</p>
        <h1>Welcome back</h1>
        <label>Email address<input name="email" type="email" placeholder="admin@example.com" required /></label>
        <label>Password<input name="password" type="password" placeholder="Enter password" required /></label>
        {error && <p className="login-error" role="alert">{error}</p>}
        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        <small><Link to="/admin/register">First-time setup: create admin account</Link></small>
      </form>
    </main>
  );
}