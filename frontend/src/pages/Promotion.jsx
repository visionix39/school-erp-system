import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import { ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

export default function Promotion() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState('promote');

  const [fromClassId, setFromClassId] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [result, setResult] = useState('pass');
  const [toClassId, setToClassId] = useState('');
  const [toSectionId, setToSectionId] = useState('');
  const [remarks, setRemarks] = useState('');

  const [transferStudentId, setTransferStudentId] = useState('');
  const [transferSectionId, setTransferSectionId] = useState('');
  const [transferReason, setTransferReason] = useState('');

  const [withdrawStudentId, setWithdrawStudentId] = useState('');
  const [withdrawReason, setWithdrawReason] = useState('');

  const [alumniIds, setAlumniIds] = useState([]);
  const [gradYear, setGradYear] = useState(String(new Date().getFullYear()));

  const load = async () => {
    setLoading(true);
    try {
      const [s, c, p, t, a] = await Promise.all([
        api.getStudents({ status: 'active' }),
        api.getClasses(),
        api.getPromotions(),
        api.getTransfers(),
        api.getAlumni(),
      ]);
      setStudents(s);
      setClasses(c);
      setPromotions(p);
      setTransfers(t);
      setAlumni(a);
      if (!fromClassId && c[0]) setFromClassId(c[0].id);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const classStudents = useMemo(
    () => students.filter((s) => s.classId === fromClassId),
    [students, fromClassId]
  );

  const toClass = classes.find((c) => c.id === toClassId);
  const transferStudent = students.find((s) => s.id === transferStudentId);
  const transferClass = classes.find((c) => c.id === transferStudent?.classId);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      setMessage(successMsg);
      setSelectedIds([]);
      setAlumniIds([]);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const toggle = (id, list, setList) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  if (loading) return <Loading />;

  return (
    <div>
      <PageHeader
        title="Academic Promotion"
        subtitle="Promote, detain, transfer sections, withdraw, and manage alumni"
      />

      {error && <ErrorState message={error} />}
      {message && <p className="success-text">{message}</p>}

      <div className="filters">
        {[
          ['promote', 'Promote / Pass-Fail'],
          ['transfer', 'Section Transfer'],
          ['withdraw', 'Withdrawal'],
          ['alumni', 'Alumni'],
          ['history', 'History'],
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

      {tab === 'promote' && (
        <section className="panel">
          <div className="grid-2">
            <label>
              From Class
              <select
                value={fromClassId}
                onChange={(e) => {
                  setFromClassId(e.target.value);
                  setSelectedIds([]);
                }}
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Result
              <select value={result} onChange={(e) => setResult(e.target.value)}>
                <option value="pass">Pass / Promote</option>
                <option value="fail">Fail / Detain</option>
              </select>
            </label>
            {result === 'pass' && (
              <>
                <label>
                  To Class
                  <select
                    value={toClassId}
                    onChange={(e) => {
                      setToClassId(e.target.value);
                      const cls = classes.find((c) => c.id === e.target.value);
                      setToSectionId(cls?.sections?.[0]?.id || '');
                    }}
                  >
                    <option value="">Select</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  To Section
                  <select value={toSectionId} onChange={(e) => setToSectionId(e.target.value)}>
                    <option value="">Select</option>
                    {(toClass?.sections || []).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.availableSeats} seats)
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
            <label className="full">
              Remarks
              <input value={remarks} onChange={(e) => setRemarks(e.target.value)} />
            </label>
          </div>

          <table className="table" style={{ marginTop: '1rem' }}>
            <thead>
              <tr>
                <th />
                <th>Student</th>
                <th>ID</th>
                <th>Section</th>
                <th>Roll</th>
              </tr>
            </thead>
            <tbody>
              {classStudents.map((s) => (
                <tr key={s.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(s.id)}
                      onChange={() => toggle(s.id, selectedIds, setSelectedIds)}
                    />
                  </td>
                  <td>
                    {s.firstName} {s.lastName}
                  </td>
                  <td>{s.studentId}</td>
                  <td>{s.sectionName}</td>
                  <td>{s.rollNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="form-actions">
            <button
              className="btn primary"
              disabled={!selectedIds.length}
              onClick={() =>
                run(
                  () =>
                    api.promoteStudents({
                      studentIds: selectedIds,
                      result,
                      toClassId: result === 'pass' ? toClassId : undefined,
                      toSectionId: result === 'pass' ? toSectionId : undefined,
                      remarks,
                    }),
                  result === 'pass' ? 'Students promoted' : 'Fail/detain recorded'
                )
              }
            >
              Apply to {selectedIds.length || 0} student(s)
            </button>
          </div>
        </section>
      )}

      {tab === 'transfer' && (
        <section className="panel">
          <div className="grid-2">
            <label>
              Student
              <select
                value={transferStudentId}
                onChange={(e) => {
                  setTransferStudentId(e.target.value);
                  const st = students.find((s) => s.id === e.target.value);
                  const cls = classes.find((c) => c.id === st?.classId);
                  const other = cls?.sections.find((sec) => sec.id !== st.sectionId);
                  setTransferSectionId(other?.id || '');
                }}
              >
                <option value="">Select student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName} ({s.className}-{s.sectionName})
                  </option>
                ))}
              </select>
            </label>
            <label>
              New Section (same class)
              <select
                value={transferSectionId}
                onChange={(e) => setTransferSectionId(e.target.value)}
              >
                <option value="">Select</option>
                {(transferClass?.sections || [])
                  .filter((s) => s.id !== transferStudent?.sectionId)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      Section {s.name} ({s.availableSeats} seats)
                    </option>
                  ))}
              </select>
            </label>
            <label className="full">
              Reason
              <input
                value={transferReason}
                onChange={(e) => setTransferReason(e.target.value)}
              />
            </label>
          </div>
          <div className="form-actions">
            <button
              className="btn primary"
              disabled={!transferStudentId || !transferSectionId}
              onClick={() =>
                run(
                  () =>
                    api.transferStudent({
                      studentId: transferStudentId,
                      toSectionId: transferSectionId,
                      reason: transferReason,
                    }),
                  'Section transfer completed'
                )
              }
            >
              Transfer Student
            </button>
          </div>
        </section>
      )}

      {tab === 'withdraw' && (
        <section className="panel">
          <div className="grid-2">
            <label>
              Student
              <select
                value={withdrawStudentId}
                onChange={(e) => setWithdrawStudentId(e.target.value)}
              >
                <option value="">Select student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName} ({s.studentId})
                  </option>
                ))}
              </select>
            </label>
            <label className="full">
              Withdrawal Reason
              <input
                value={withdrawReason}
                onChange={(e) => setWithdrawReason(e.target.value)}
              />
            </label>
          </div>
          <div className="form-actions">
            <button
              className="btn danger"
              disabled={!withdrawStudentId}
              onClick={() =>
                run(
                  () =>
                    api.withdrawStudent({
                      studentId: withdrawStudentId,
                      reason: withdrawReason,
                    }),
                  'Student withdrawn'
                )
              }
            >
              Confirm Withdrawal
            </button>
          </div>
        </section>
      )}

      {tab === 'alumni' && (
        <section className="panel">
          <h2>Move Active Students to Alumni</h2>
          <label>
            Graduation Year
            <input value={gradYear} onChange={(e) => setGradYear(e.target.value)} />
          </label>
          <table className="table" style={{ marginTop: '1rem' }}>
            <thead>
              <tr>
                <th />
                <th>Student</th>
                <th>ID</th>
                <th>Class</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={alumniIds.includes(s.id)}
                      onChange={() => toggle(s.id, alumniIds, setAlumniIds)}
                    />
                  </td>
                  <td>
                    {s.firstName} {s.lastName}
                  </td>
                  <td>{s.studentId}</td>
                  <td>
                    {s.className}-{s.sectionName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="form-actions">
            <button
              className="btn primary"
              disabled={!alumniIds.length}
              onClick={() =>
                run(
                  () =>
                    api.moveToAlumni({
                      studentIds: alumniIds,
                      graduationYear: gradYear,
                    }),
                  'Moved to alumni'
                )
              }
            >
              Mark as Alumni
            </button>
          </div>

          <h2 style={{ marginTop: '1.5rem' }}>Alumni Directory</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>ID</th>
                <th>Last Class</th>
                <th>Graduation</th>
              </tr>
            </thead>
            <tbody>
              {alumni.map((s) => (
                <tr key={s.id}>
                  <td>
                    {s.firstName} {s.lastName}
                  </td>
                  <td>{s.studentId}</td>
                  <td>
                    {s.className}-{s.sectionName}
                  </td>
                  <td>{s.graduationYear || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === 'history' && (
        <div className="split">
          <section className="panel">
            <h2>Promotion History</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>From → To</th>
                  <th>Result</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {promotions.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.studentName}
                      <div className="muted">{p.studentCode}</div>
                    </td>
                    <td>
                      {p.fromClassName} → {p.toClassName}
                    </td>
                    <td>
                      <StatusBadge status={p.result} />
                    </td>
                    <td>{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="panel">
            <h2>Section Transfers</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Transfer</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {transfers.map((t) => (
                  <tr key={t.id}>
                    <td>
                      {t.studentName}
                      <div className="muted">{t.studentCode}</div>
                    </td>
                    <td>
                      {t.fromSectionName} → {t.toSectionName}
                    </td>
                    <td>{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}
    </div>
  );
}
