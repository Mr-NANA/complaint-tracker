import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const signedInUser = await login(form);
      navigate(signedInUser.role === 'admin' ? '/admin' : '/student', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <Link className="auth-brand" to="/login"><span className="brand-mark">C</span> CampusCare</Link>
        <div className="auth-aside-copy">
          <span className="auth-aside-tag">CAMPUS SUPPORT, SIMPLIFIED</span>
          <h2>A better campus<br />starts with being heard.</h2>
          <p>One place to raise concerns, follow progress, and make your campus community stronger.</p>
        </div>
        <div className="auth-aside-footer">A more connected campus community.</div>
      </section>
      <section className="auth-main">
        <div className="auth-card">
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Sign in to CampusCare</h1>
          <p className="muted">Use your account to access your complaint workspace.</p>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <form className="form-stack" onSubmit={handleSubmit}>
            <label>Email
              <input type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
            </label>
            <label>Password
              <input type="password" autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
            </label>
            <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in'}</button>
          </form>
          <p className="auth-switch">New to CampusCare? <Link to="/register">Create a student account</Link></p>
        </div>
      </section>
    </main>
  );
}
