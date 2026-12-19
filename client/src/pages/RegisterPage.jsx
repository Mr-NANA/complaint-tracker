import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/student', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create your account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <Link className="auth-brand" to="/login"><span className="brand-mark">C</span> CampusCare</Link>
        <div className="auth-aside-copy">
          <span className="auth-aside-tag">YOUR VOICE MATTERS</span>
          <h2>Small changes<br />make a big difference.</h2>
          <p>Join your campus community and help make everyday experiences better for everyone.</p>
        </div>
        <div className="auth-aside-footer">A more connected campus community.</div>
      </section>
      <section className="auth-main">
        <div className="auth-card">
          <p className="eyebrow">GET STARTED</p>
          <h1>Create your account</h1>
          <p className="muted">Set up your student account to report and track issues.</p>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <form className="form-stack" onSubmit={handleSubmit}>
            <label>Name
              <input type="text" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </label>
            <label>Email
              <input type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
            </label>
            <label>Password
              <input type="password" autoComplete="new-password" minLength="6" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
            </label>
            <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Creating account...' : 'Create account'}</button>
          </form>
          <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
