import { useCallback, useEffect, useState } from 'react';
import api from '../api';
import ComplaintCard from '../components/ComplaintCard';
import DashboardLayout from '../components/DashboardLayout';

const emptyFilters = { status: '', category: '', priority: '' };

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
      const { data } = await api.get('/complaints', { params });
      setComplaints(data.complaints);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { loadComplaints(); }, [loadComplaints]);

  const updateStatus = async (id, status) => {
    setBusyId(id);
    setError('');
    setMessage('');
    try {
      const { data } = await api.patch(`/complaints/${id}/status`, { status });
      setComplaints((current) => current.map((complaint) => complaint._id === id ? data.complaint : complaint));
      setMessage('Complaint status updated.');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update complaint status.');
    } finally {
      setBusyId(null);
    }
  };

  const deleteComplaint = async (id) => {
    if (!window.confirm('Delete this complaint? This cannot be undone.')) return;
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
    <DashboardLayout title="Complaint overview" description="Review and manage campus reports submitted by students.">
      <section className="welcome-panel">
        <div>
          <p className="welcome-kicker">CAMPUS SUPPORT WORKSPACE</p>
          <h2>Every report deserves a response.</h2>
          <p>Review incoming complaints and keep their status up to date.</p>
        </div>
        <span className="welcome-art" aria-hidden="true">CC</span>
      </section>
      <section className="filter-panel" aria-label="Filter complaints">
        <div className="filter-heading"><span className="filter-icon" aria-hidden="true">⌕</span><strong>Filter reports</strong></div>
        <label>Status
          <select value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label>Category
          <select value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}>
            <option value="">All categories</option>
            <option>Academic</option>
            <option>Facilities</option>
            <option>IT</option>
            <option>Administration</option>
            <option>Other</option>
          </select>
        </label>
        <label>Priority
          <select value={filters.priority} onChange={(event) => setFilters({ ...filters, priority: event.target.value })}>
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <button className="button button-outline" type="button" onClick={() => setFilters(emptyFilters)}>Clear filters</button>
      </section>
      {error && <p className="alert alert-error" role="alert">{error}</p>}
      {message && <p className="alert alert-success" role="status">{message}</p>}
      {loading ? <p className="loading-message" role="status">Loading complaints...</p> : (
        complaints.length ? (
          <>
            <section className="list-heading" aria-label="Filtered complaint results">
              <div><h2>All reports</h2><p>Review details and take action on each report.</p></div>
              <span className="result-count">{complaints.length} {complaints.length === 1 ? 'result' : 'results'}</span>
            </section>
            <section className="complaint-list" aria-label="All complaints">
              {complaints.map((complaint) => (
                <ComplaintCard key={complaint._id} complaint={complaint} admin busy={busyId === complaint._id} onDelete={deleteComplaint} onStatusChange={updateStatus} />
              ))}
            </section>
          </>
        ) : (
          <section className="empty-state">
            <div className="empty-icon">✓</div>
            <h2>No matching complaints</h2>
            <p className="muted">Try changing or clearing the filters.</p>
          </section>
        )
      )}
    </DashboardLayout>
  );
}
