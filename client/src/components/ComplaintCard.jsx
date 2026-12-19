const statusNames = {
  open: 'Open',
  'in-progress': 'In progress',
  resolved: 'Resolved',
  closed: 'Closed'
};

export default function ComplaintCard({ complaint, admin, onDelete, onStatusChange, busy }) {
  return (
    <article className="complaint-card">
      <div className="complaint-card-top">
        <div className="complaint-category">{complaint.category}</div>
        <span className={`status-badge status-${complaint.status}`}>
          <span className="status-dot" aria-hidden="true" />
          {statusNames[complaint.status] || complaint.status}
        </span>
      </div>
      <div className="complaint-main">
        <h2 className="complaint-title">{complaint.title}</h2>
        {admin && complaint.createdBy?.name && (
          <p className="complaint-owner">Submitted by {complaint.createdBy.name}</p>
        )}
        <p className="complaint-description">{complaint.description}</p>
      </div>
      <div className="complaint-card-footer">
        <span className={`priority-chip priority-${complaint.priority}`}>
          <span className="priority-dot" aria-hidden="true" />
          {complaint.priority} priority
        </span>
        <div className="complaint-actions">
          {admin && (
            <label className="inline-field">Update status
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
      </div>
    </article>
  );
}
