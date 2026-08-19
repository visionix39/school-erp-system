import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getDashboard()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  const { stats, recentApplications, recentStudents } = data;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`Current session: ${stats.currentSession || '—'}`}
      />

      <div className="stat-grid">
        <div className="stat">
          <span className="stat-label">Active Students</span>
          <strong className="stat-value">{stats.activeStudents}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Pending Applications</span>
          <strong className="stat-value">{stats.pendingApplications}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Classes</span>
          <strong className="stat-value">{stats.totalClasses}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Sections</span>
          <strong className="stat-value">{stats.totalSections}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Alumni</span>
          <strong className="stat-value">{stats.alumni}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Withdrawn</span>
          <strong className="stat-value">{stats.withdrawn}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Exams</span>
          <strong className="stat-value">{stats.totalExams}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Published Results</span>
          <strong className="stat-value">{stats.publishedResults}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Outstanding Fees</span>
          <strong className="stat-value" style={{ fontSize: '1.15rem' }}>
            PKR {(stats.outstandingFees || 0).toLocaleString()}
          </strong>
        </div>
        <div className="stat">
          <span className="stat-label">Overdue Invoices</span>
          <strong className="stat-value">{stats.overdueInvoices}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Staff</span>
          <strong className="stat-value">{stats.staffCount}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Pending Leaves</span>
          <strong className="stat-value">{stats.pendingLeaves}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Active Buses</span>
          <strong className="stat-value">{stats.activeBuses}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Clinic Visits</span>
          <strong className="stat-value">{stats.clinicVisits}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Campuses</span>
          <strong className="stat-value">{stats.campuses}</strong>
        </div>
      </div>

      <div className="split">
        <section className="panel">
          <div className="panel-head">
            <h2>Recent Applications</h2>
            <Link to="/app/admissions">View all</Link>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Application</th>
                <th>Student</th>
                <th>Class</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentApplications.map((app) => (
                <tr key={app.id}>
                  <td>
                    <Link to={`/app/admissions/${app.id}`}>{app.applicationNumber}</Link>
                  </td>
                  <td>
                    {app.firstName} {app.lastName}
                  </td>
                  <td>{app.appliedClassName}</td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>Active Students</h2>
            <Link to="/app/students">View all</Link>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Class</th>
                <th>Section</th>
              </tr>
            </thead>
            <tbody>
              {recentStudents.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Link to={`/app/students/${s.id}`}>{s.studentId}</Link>
                  </td>
                  <td>
                    {s.firstName} {s.lastName}
                  </td>
                  <td>{s.className}</td>
                  <td>{s.sectionName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
