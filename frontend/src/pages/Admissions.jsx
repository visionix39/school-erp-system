import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const FILTERS = ['all', 'pending', 'approved', 'rejected', 'registered'];

export default function Admissions() {
  const [apps, setApps] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    api
      .getApplications(filter === 'all' ? undefined : filter)
      .then(setApps)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [filter]);

  return (
    <div>
      <PageHeader
        title="Student Admission & Enrollment"
        subtitle="Track applications, approve or reject, then register students"
        actions={
          <Link className="btn primary" to="/app/admissions/new">
            Online Admission Form
          </Link>
        }
      />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? 'chip active' : 'chip'}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading && <Loading />}
      {error && <ErrorState message={error} />}
      {!loading && !error && apps.length === 0 && (
        <EmptyState message="No applications found for this filter." />
      )}

      {!loading && !error && apps.length > 0 && (
        <section className="panel">
          <table className="table">
            <thead>
              <tr>
                <th>App No.</th>
                <th>Applicant</th>
                <th>Applied Class</th>
                <th>Previous School</th>
                <th>Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app) => (
                <tr key={app.id}>
                  <td>
                    <Link to={`/app/admissions/${app.id}`}>{app.applicationNumber}</Link>
                  </td>
                  <td>
                    {app.firstName} {app.lastName}
                  </td>
                  <td>{app.appliedClassName}</td>
                  <td>{app.previousSchool?.name || '—'}</td>
                  <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
