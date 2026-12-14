import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import { register } from '../../services/authService.js';

export default function Register() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login: setAuthenticated } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const password = String(data.get('password') || '');

    setLoading(true);
    setError('');

    try {
      const response = await register(name, email, password);
      setAuthenticated(response.user);
      navigate('/admin/dashboard', { replace: true });
    } catch (registrationError) {
      setError(registrationError.message || 'Unable to create the administrator account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-mark">MR</div>
        <p>Initial administrator setup</p>
        <h1>Create admin account</h1>
        <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
        <label>Email address<input name="email" type="email" placeholder="admin@example.com" required /></label>
        <label>Password<input name="password" type="password" minLength="6" placeholder="At least 6 characters" required /></label>
        {error && <p className="login-error" role="alert">{error}</p>}
        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Create admin account'}
        </button>
        <small><Link to="/admin/login">Already have an account? Sign in</Link></small>
      </form>
    </main>
  );
}
