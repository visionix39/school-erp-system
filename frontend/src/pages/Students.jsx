import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

export default function Students() {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState('active');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api
      .getStudents(status === 'all' ? {} : { status })
      .then(setStudents)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div>
      <PageHeader
        title="Student Profiles / Digital ID"
        subtitle="Profiles, guardians, medical info, documents, and ID cards"
      />

      <div className="filters">
        {['active', 'withdrawn', 'alumni', 'all'].map((f) => (
          <button
            key={f}
            className={status === f ? 'chip active' : 'chip'}
            onClick={() => setStatus(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading && <Loading />}
      {error && <ErrorState message={error} />}
      {!loading && !error && students.length === 0 && (
        <EmptyState message="No students found." />
      )}

      {!loading && !error && students.length > 0 && (
        <section className="panel">
          <table className="table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Class</th>
                <th>Section</th>
                <th>Roll</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Link to={`/app/students/${s.id}`}>{s.studentId}</Link>
                  </td>
                  <td>
                    {s.firstName} {s.lastName}
                  </td>
                  <td>{s.className || '—'}</td>
                  <td>{s.sectionName || '—'}</td>
                  <td>{s.rollNumber || '—'}</td>
                  <td>
                    <StatusBadge status={s.status} />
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
