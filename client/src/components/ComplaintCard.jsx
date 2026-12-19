const statusNames = {
  open: 'Open',
  'in-progress': 'In progress',
  resolved: 'Resolved',
  closed: 'Closed'
};

export default function ComplaintCard({ complaint, admin, onDelete, onStatusChange, busy }) {
  return (
    <article className="complaint-card">
      <div className="complaint-main">
        <div className="complaint-title-row">
          <h2>{complaint.title}</h2>
          <span className={`status-badge status-${complaint.status}`}>{statusNames[complaint.status] || complaint.status}</span>
        </div>
        {admin && complaint.createdBy?.name && <p className="complaint-owner">Submitted by {complaint.createdBy.name}</p>}
        <p className="complaint-description">{complaint.description}</p>
        <div className="complaint-meta">
          <span>{complaint.category}</span>
          <span className={`priority priority-${complaint.priority}`}>{complaint.priority} priority</span>
        </div>
      </div>
      <div className="complaint-actions">
        {admin && (
          <label className="inline-field">Status
            <select value={complaint.status} disabled={busy} onChange={(event) => onStatusChange(complaint._id, event.target.value)}>
              <option value="open">Open</option>
              <option value="in-progress">In progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </label>
        )}
        {(admin || complaint.status === 'open') && (
          <button className="button button-danger" type="button" disabled={busy} onClick={() => onDelete(complaint._id)}>
            {busy ? 'Please wait...' : 'Delete'}
          </button>
        )}
      </div>
    </article>
  );
}
