export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    pending: 'badge-warn',
    approved: 'badge-info',
    rejected: 'badge-danger',
    registered: 'badge-ok',
    active: 'badge-ok',
    withdrawn: 'badge-muted',
    alumni: 'badge-info',
    pass: 'badge-ok',
    fail: 'badge-danger',
    draft: 'badge-muted',
    scheduled: 'badge-info',
    ongoing: 'badge-warn',
    completed: 'badge-ok',
    published: 'badge-ok',
    open: 'badge-ok',
    closed: 'badge-muted',
    paid: 'badge-ok',
    partial: 'badge-warn',
    overdue: 'badge-danger',
    present: 'badge-ok',
    absent: 'badge-danger',
    late: 'badge-warn',
    boarded: 'badge-ok',
    dropped: 'badge-info',
    minor: 'badge-muted',
    mild: 'badge-warn',
    severe: 'badge-danger',
    permanent: 'badge-ok',
    contract: 'badge-info',
    delay: 'badge-warn',
    arrival: 'badge-info',
    info: 'badge-muted',
    national: 'badge-info',
    break: 'badge-warn',
    exam: 'badge-info',
    event: 'badge-ok',
    classroom: 'badge-ok',
    lab: 'badge-info',
    clinic: 'badge-warn',
    meeting: 'badge-muted',
  };
  return <span className={`badge ${map[status] || 'badge-muted'}`}>{status}</span>;
}

export function Loading() {
  return <div className="state">Loading…</div>;
}

export function ErrorState({ message }) {
  return <div className="state error">{message}</div>;
}

export function EmptyState({ message }) {
  return <div className="state muted">{message}</div>;
}
