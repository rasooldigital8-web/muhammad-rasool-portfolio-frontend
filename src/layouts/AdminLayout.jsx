import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import '../styles/admin.css';
import useAuth from '../hooks/useAuth.js';

export default function AdminLayout() {
  const navigate = useNavigate();
  const { logout: clearAuth } = useAuth();
  const userName = 'Muhammad Rasool';

  const logout = () => {
    clearAuth();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <NavLink className="admin-brand" to="/admin/dashboard">
          <span>MR</span>
          <div><strong>{userName}</strong><small>Admin panel</small></div>
        </NavLink>
        <nav className="admin-nav" aria-label="Admin navigation">
          <NavLink to="/admin/dashboard"><span>⌂</span> Dashboard</NavLink>
          <NavLink to="/admin/messages"><span>✉</span> Messages</NavLink>
          <NavLink to="/admin/projects"><span>▦</span> Projects</NavLink>
          <NavLink to="/admin/services"><span>◆</span> Services</NavLink>
          <NavLink to="/admin/testimonials"><span>★</span> Testimonials</NavLink>
          <NavLink to="/admin/settings"><span>⚙</span> Settings</NavLink>
        </nav>
        <button className="admin-logout" type="button" onClick={logout}>← Sign out</button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}