import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { api } from '../api/client';
import { ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('profile');

  useEffect(() => {
    setLoading(true);
    api
      .getStudent(id)
      .then(setStudent)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (error || !student) return <ErrorState message={error || 'Student not found'} />;

  return (
    <div>
      <PageHeader
        title={`${student.firstName} ${student.lastName}`}
        subtitle={`${student.studentId} · ${student.className || '—'} / Sec ${student.sectionName || '—'}`}
        actions={
          <Link className="btn" to="/app/students">
            Back to students
          </Link>
        }
      />

      <div className="row-gap">
        <StatusBadge status={student.status} />
        <div className="filters">
          {[
            ['profile', 'Profile'],
            ['medical', 'Medical'],
            ['documents', 'Documents'],
            ['idcard', 'Digital ID'],
          ].map(([key, label]) => (
            <button
              key={key}
              className={tab === key ? 'chip active' : 'chip'}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'profile' && (
        <div className="split">
          <section className="panel">
            <h2>Complete Student Profile</h2>
            <dl className="details">
              <div>
                <dt>Student ID</dt>
                <dd>{student.studentId}</dd>
              </div>
              <div>
                <dt>Date of Birth</dt>
                <dd>{student.dateOfBirth}</dd>
              </div>
              <div>
                <dt>Gender</dt>
                <dd>{student.gender}</dd>
              </div>
              <div>
                <dt>Blood Group</dt>
                <dd>{student.bloodGroup}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd>{student.rollNumber}</dd>
              </div>
              <div>
                <dt>Session</dt>
                <dd>{student.sessionName}</dd>
              </div>
              <div>
                <dt>Admission Date</dt>
                <dd>{student.admissionDate}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{student.address}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{student.phone}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{student.email}</dd>
              </div>
            </dl>

            <h2>Previous School Records</h2>
            {(student.previousSchoolRecords || []).length === 0 && (
              <p className="muted">No previous school records.</p>
            )}
            {(student.previousSchoolRecords || []).map((rec, i) => (
              <div key={i} className="record-block">
                <strong>{rec.schoolName}</strong>
                <p>
                  {rec.lastClass} · {rec.yearFrom}–{rec.yearTo}
                </p>
                <p className="muted">{rec.remarks}</p>
              </div>
            ))}
          </section>

          <section className="panel">
            <h2>Parent / Guardian</h2>
            <dl className="details">
              <div>
                <dt>Name</dt>
                <dd>{student.parentGuardian?.name}</dd>
              </div>
              <div>
                <dt>Relation</dt>
                <dd>{student.parentGuardian?.relation}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{student.parentGuardian?.phone}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{student.parentGuardian?.email}</dd>
              </div>
              <div>
                <dt>Occupation</dt>
                <dd>{student.parentGuardian?.occupation}</dd>
              </div>
            </dl>

            <h2>Emergency Contacts</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Relation</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {(student.emergencyContacts || []).map((c, i) => (
                  <tr key={i}>
                    <td>{c.name}</td>
                    <td>{c.relation}</td>
                    <td>{c.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {tab === 'medical' && (
        <section className="panel">
          <h2>Medical Information</h2>
          <dl className="details">
            <div>
              <dt>Allergies</dt>
              <dd>{student.medical?.allergies || '—'}</dd>
            </div>
            <div>
              <dt>Conditions</dt>
              <dd>{student.medical?.conditions || '—'}</dd>
            </div>
            <div>
              <dt>Medications</dt>
              <dd>{student.medical?.medications || '—'}</dd>
            </div>
            <div>
              <dt>Doctor</dt>
              <dd>{student.medical?.doctorName || '—'}</dd>
            </div>
            <div>
              <dt>Doctor Phone</dt>
              <dd>{student.medical?.doctorPhone || '—'}</dd>
            </div>
          </dl>
        </section>
      )}

      {tab === 'documents' && (
        <section className="panel">
          <h2>Documents</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Type</th>
                <th>Uploaded</th>
              </tr>
            </thead>
            <tbody>
              {(student.documents || []).map((d) => (
                <tr key={d.id}>
                  <td>{d.name}</td>
                  <td>{d.type}</td>
                  <td>{d.uploadedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === 'idcard' && (
        <section className="panel id-panel">
          <h2>Student ID Card</h2>
          <div className="id-card">
            <div className="id-card-top">
              <div>
                <div className="id-school">Grandview School ERP</div>
                <div className="id-title">Student Identity Card</div>
              </div>
              <div className="id-badge">SID</div>
            </div>
            <div className="id-card-body">
              <div className="id-avatar">
                {student.firstName[0]}
                {student.lastName[0]}
              </div>
              <div>
                <div className="id-name">
                  {student.firstName} {student.lastName}
                </div>
                <div className="id-meta">{student.studentId}</div>
                <div className="id-meta">
                  {student.className} · Section {student.sectionName} · Roll {student.rollNumber}
                </div>
                <div className="id-meta">Blood Group: {student.bloodGroup}</div>
              </div>
              <div className="id-qr">
                <QRCodeSVG value={student.qrPayload || student.studentId} size={96} />
              </div>
            </div>
            <div className="id-card-foot">Scan QR for verification · Valid for {student.sessionName}</div>
          </div>
        </section>
      )}
    </div>
  );
}
