import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

export default function AdmissionDetail() {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [rejectReason, setRejectReason] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [application, classList] = await Promise.all([
        api.getApplication(id),
        api.getClasses(),
      ]);
      setApp(application);
      setClasses(classList);
      const cls = classList.find((c) => c.id === application.appliedClassId);
      if (cls?.sections?.[0]) setSectionId(cls.sections[0].id);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const run = async (fn) => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await fn();
      setMessage('Updated successfully');
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loading />;
  if (!app) return <ErrorState message={error || 'Application not found'} />;

  const appliedClass = classes.find((c) => c.id === app.appliedClassId);

  return (
    <div>
      <PageHeader
        title={app.applicationNumber}
        subtitle={`${app.firstName} ${app.lastName} · ${app.appliedClassName}`}
        actions={
          <Link className="btn" to="/app/admissions">
            Back
          </Link>
        }
      />

      <div className="row-gap">
        <StatusBadge status={app.status} />
        {message && <span className="success-text">{message}</span>}
      </div>
      {error && <ErrorState message={error} />}

      <div className="split">
        <section className="panel">
          <h2>Applicant</h2>
          <dl className="details">
            <div>
              <dt>Name</dt>
              <dd>
                {app.firstName} {app.lastName}
              </dd>
            </div>
            <div>
              <dt>Date of Birth</dt>
              <dd>{app.dateOfBirth}</dd>
            </div>
            <div>
              <dt>Gender</dt>
              <dd>{app.gender}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{app.phone || '—'}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{app.email || '—'}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{app.address || '—'}</dd>
            </div>
          </dl>

          <h2>Parent / Guardian</h2>
          <dl className="details">
            <div>
              <dt>Name</dt>
              <dd>{app.parentGuardian?.name}</dd>
            </div>
            <div>
              <dt>Relation</dt>
              <dd>{app.parentGuardian?.relation}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{app.parentGuardian?.phone}</dd>
            </div>
            <div>
              <dt>Occupation</dt>
              <dd>{app.parentGuardian?.occupation || '—'}</dd>
            </div>
          </dl>

          <h2>Previous School</h2>
          <dl className="details">
            <div>
              <dt>School</dt>
              <dd>{app.previousSchool?.name || '—'}</dd>
            </div>
            <div>
              <dt>Last Class</dt>
              <dd>{app.previousSchool?.lastClass || '—'}</dd>
            </div>
            <div>
              <dt>Years</dt>
              <dd>
                {app.previousSchool?.yearFrom || '—'} – {app.previousSchool?.yearTo || '—'}
              </dd>
            </div>
            <div>
              <dt>Remarks</dt>
              <dd>{app.previousSchool?.remarks || '—'}</dd>
            </div>
          </dl>
        </section>

        <section className="panel">
          <h2>Admission Actions</h2>

          {app.status === 'pending' && (
            <div className="action-stack">
              <button
                className="btn primary"
                disabled={busy}
                onClick={() => run(() => api.approveApplication(app.id))}
              >
                Approve Application
              </button>
              <label>
                Rejection reason
                <textarea
                  rows={3}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Optional reason"
                />
              </label>
              <button
                className="btn danger"
                disabled={busy}
                onClick={() => run(() => api.rejectApplication(app.id, rejectReason))}
              >
                Reject Application
              </button>
            </div>
          )}

          {app.status === 'approved' && (
            <div className="action-stack">
              <p>Allocate class section and generate student ID.</p>
              <label>
                Section ({appliedClass?.name})
                <select value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
                  {(appliedClass?.sections || []).map((s) => (
                    <option key={s.id} value={s.id}>
                      Section {s.name} — {s.availableSeats} seats left
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Roll Number (optional)
                <input
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="Auto if empty"
                />
              </label>
              <button
                className="btn primary"
                disabled={busy || !sectionId}
                onClick={() =>
                  run(() =>
                    api.registerApplication(app.id, {
                      sectionId,
                      rollNumber: rollNumber ? Number(rollNumber) : undefined,
                    })
                  )
                }
              >
                Register Student & Generate ID
              </button>
            </div>
          )}

          {app.status === 'rejected' && (
            <p className="muted">Rejected: {app.rejectionReason}</p>
          )}

          {app.status === 'registered' && (
            <p>
              Registered as student{' '}
              <Link to={`/app/students/${app.studentId}`}>{app.studentId}</Link>
            </p>
          )}

          <dl className="details">
            <div>
              <dt>Submitted</dt>
              <dd>{new Date(app.submittedAt).toLocaleString()}</dd>
            </div>
            <div>
              <dt>Reviewed</dt>
              <dd>{app.reviewedAt ? new Date(app.reviewedAt).toLocaleString() : '—'}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
