import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function DashboardLayout({ children, title, description, action }) {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const homePath = isAdmin ? '/admin' : '/student';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to={homePath} aria-label="CampusCare home">
          <span className="brand-mark">C</span>
          <span>CampusCare<small>STUDENT SERVICES</small></span>
        </Link>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <Link className="nav-link nav-link-active" to={homePath}>
            <span className="nav-icon" aria-hidden="true">{isAdmin ? '▤' : '▣'}</span>
            <span>{isAdmin ? 'All complaints' : 'My complaints'}</span>
          </Link>
          {!isAdmin && (
            <Link className="nav-link" to="/student/new">
              <span className="nav-icon" aria-hidden="true">＋</span>
              <span>New complaint</span>
            </Link>
          )}
        </nav>
        <div className="sidebar-spacer" />
        <section className="sidebar-help">
          <span className="help-mark" aria-hidden="true">?</span>
          <strong>Need assistance?</strong>
          <p>Submit a complaint and our team will be in touch.</p>
        </section>
        <div className="sidebar-account">
          <span className="avatar">{user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}</span>
          <span className="account-name">{user?.name}<small>{user?.role}</small></span>
          <button className="icon-button" type="button" onClick={logout} aria-label="Sign out" title="Sign out">↗</button>
        </div>
      </aside>
      <div className="app-main">
        <header className="mobile-topbar">
          <Link className="brand" to={homePath}>
            <span className="brand-mark">C</span>
            <span>CampusCare</span>
          </Link>
          <div className="mobile-account">
            <span className="avatar">{user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}</span>
            <button className="button button-outline" type="button" onClick={logout}>Sign out</button>
          </div>
        </header>
        <main className="dashboard">
          <section className="page-heading">
            <div className="page-heading-copy">
              <p className="eyebrow">{isAdmin ? 'ADMINISTRATION' : 'STUDENT PORTAL'}</p>
              <h1>{title}</h1>
              <p className="page-description">{description}</p>
            </div>
            {action && <div className="page-heading-action">{action}</div>}
          </section>
          {children}
          <footer className="page-footer">CampusCare <span>·</span> Here to help your campus thrive</footer>
        </main>
      </div>
    </div>
  );
}
