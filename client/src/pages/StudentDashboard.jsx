import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import ComplaintCard from '../components/ComplaintCard';
import DashboardLayout from '../components/DashboardLayout';

export default function StudentDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadComplaints = useCallback(async () => {
    setError('');
    try {
      const { data } = await api.get('/complaints');
      setComplaints(data.complaints);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load your complaints.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadComplaints(); }, [loadComplaints]);

  const deleteComplaint = async (id) => {
    if (!window.confirm('Delete this open complaint? This cannot be undone.')) return;
    setBusyId(id);
    setError('');
    setMessage('');
    try {
      await api.delete(`/complaints/${id}`);
      setComplaints((current) => current.filter((complaint) => complaint._id !== id));
      setMessage('Complaint deleted.');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete this complaint.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <DashboardLayout
      title="Your complaints"
      description="Welcome back. Track your reports and stay up to date with campus support."
      action={<Link className="button button-primary" to="/student/new"><span aria-hidden="true">＋</span> New complaint</Link>}
    >
      {error && <p className="alert alert-error" role="alert">{error}</p>}
      {message && <p className="alert alert-success" role="status">{message}</p>}
      {loading ? <p className="loading-message" role="status">Loading your complaints...</p> : (
        complaints.length ? (
          <>
            <section className="list-heading" aria-label="Complaint list summary">
              <div><h2>Recent reports</h2><p>Your submitted complaints and their latest status.</p></div>
              <span className="result-count">{complaints.length} {complaints.length === 1 ? 'report' : 'reports'}</span>
            </section>
            <section className="complaint-list" aria-label="Your complaints">
              {complaints.map((complaint) => (
                <ComplaintCard key={complaint._id} complaint={complaint} busy={busyId === complaint._id} onDelete={deleteComplaint} />
              ))}
            </section>
          </>
        ) : (
          <section className="empty-state">
            <div className="empty-icon">+</div>
            <h2>No complaints yet</h2>
            <p className="muted">When you report a campus issue, you can follow its progress here.</p>
            <Link className="button button-primary" to="/student/new">Create your first complaint</Link>
          </section>
        )
      )}
    </DashboardLayout>
  );
}
