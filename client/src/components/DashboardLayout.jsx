import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function DashboardLayout({ children, title, description, action }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to={user?.role === 'admin' ? '/admin' : '/student'}>CampusCare</Link>
        <div className="topbar-user">
          <span>{user?.name} <span className="role-label">{user?.role}</span></span>
          <button className="button button-outline" type="button" onClick={logout}>Sign out</button>
        </div>
      </header>
      <main className="dashboard">
        <section className="page-heading">
          <div>
            <p className="eyebrow">Complaint tracker</p>
            <h1>{title}</h1>
            <p className="muted">{description}</p>
          </div>
          {action}
        </section>
        {children}
      </main>
    </div>
  );
}
