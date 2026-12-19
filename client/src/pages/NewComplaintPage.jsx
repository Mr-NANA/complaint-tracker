import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import DashboardLayout from '../components/DashboardLayout';

const initialForm = { title: '', description: '', category: 'Academic', priority: 'medium' };

export default function NewComplaintPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/complaints', form);
      setSuccess('Your complaint was submitted successfully.');
      setForm(initialForm);
    } catch (requestError) {
      setError(requestError.response?.data?.errors?.join(', ') || requestError.response?.data?.message || 'Unable to submit your complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout
      title="New complaint"
      description="Share enough detail so your campus team can help."
      action={<Link className="button button-outline" to="/student">Back to complaints</Link>}
    >
      <section className="form-panel">
        <div className="form-panel-heading">
          <span className="form-heading-icon" aria-hidden="true">＋</span>
          <div>
            <h2>Tell us what happened</h2>
            <p className="muted">Your report will be shared with the team best placed to help.</p>
          </div>
        </div>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        {success && <p className="alert alert-success" role="status">{success} <Link to="/student">View your complaints</Link></p>}
        <form className="form-stack complaint-form" onSubmit={handleSubmit}>
          <label>Complaint title
            <input maxLength="120" type="text" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Briefly describe the issue" required />
          </label>
          <label>Description
            <textarea maxLength="5000" rows="6" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What happened? Include any helpful details." required />
          </label>
          <div className="form-row">
            <label>Category
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                <option>Academic</option>
                <option>Facilities</option>
                <option>IT</option>
                <option>Administration</option>
                <option>Other</option>
              </select>
            </label>
            <label>Priority
              <select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
          <div className="form-footer">
            <p className="muted">New complaints start with open status.</p>
            <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit complaint'}</button>
          </div>
        </form>
      </section>
    </DashboardLayout>
  );
}
