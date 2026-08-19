import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { ErrorState, Loading, PageHeader } from '../components/ui';

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [newClass, setNewClass] = useState({ name: '', level: '', capacity: 60 });
  const [newSection, setNewSection] = useState({ name: '', capacity: 30 });
  const [newSubject, setNewSubject] = useState({ name: '', code: '' });
  const [teacherAssign, setTeacherAssign] = useState({ subjectId: '', teacherId: '' });

  const load = async () => {
    setLoading(true);
    try {
      const [c, s, t, sess] = await Promise.all([
        api.getClasses(),
        api.getSubjects(),
        api.getTeachers(),
        api.getSessions(),
      ]);
      setClasses(c);
      setSubjects(s);
      setTeachers(t);
      setSessions(sess);
      if (!selectedId && c[0]) setSelectedId(c[0].id);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const selected = classes.find((c) => c.id === selectedId);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      setMessage(successMsg);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <PageHeader
        title="Class & Section Management"
        subtitle="Classes, sections, subjects, teachers, sessions, and capacity"
      />

      {error && <ErrorState message={error} />}
      {message && <p className="success-text">{message}</p>}

      <div className="split">
        <section className="panel">
          <h2>Classes</h2>
          <div className="list">
            {classes.map((c) => (
              <button
                key={c.id}
                className={c.id === selectedId ? 'list-item active' : 'list-item'}
                onClick={() => setSelectedId(c.id)}
              >
                <strong>{c.name}</strong>
                <span>
                  {c.currentStrength}/{c.capacity} students · {c.sections.length} sections
                </span>
              </button>
            ))}
          </div>

          <h3>Add Class</h3>
          <div className="inline-form">
            <input
              placeholder="Class name"
              value={newClass.name}
              onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
            />
            <input
              placeholder="Level"
              type="number"
              value={newClass.level}
              onChange={(e) => setNewClass({ ...newClass, level: e.target.value })}
            />
            <button
              className="btn primary"
              onClick={() =>
                run(
                  () =>
                    api.createClass({
                      name: newClass.name,
                      level: Number(newClass.level) || undefined,
                      capacity: Number(newClass.capacity) || 60,
                      sections: [{ name: 'A', capacity: 30 }],
                    }),
                  'Class created'
                )
              }
            >
              Add
            </button>
          </div>
        </section>

        <section className="panel">
          {selected ? (
            <>
              <h2>
                {selected.name}{' '}
                <span className="muted">
                  Capacity {selected.currentStrength}/{selected.capacity}
                </span>
              </h2>

              <h3>Sections</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Section</th>
                    <th>Strength</th>
                    <th>Capacity</th>
                    <th>Available</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.sections.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.currentStrength}</td>
                      <td>{s.capacity}</td>
                      <td>{s.availableSeats}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="inline-form">
                <input
                  placeholder="Section name"
                  value={newSection.name}
                  onChange={(e) => setNewSection({ ...newSection, name: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Capacity"
                  value={newSection.capacity}
                  onChange={(e) =>
                    setNewSection({ ...newSection, capacity: Number(e.target.value) })
                  }
                />
                <button
                  className="btn"
                  onClick={() =>
                    run(
                      () => api.addSection(selected.id, newSection),
                      'Section added'
                    )
                  }
                >
                  Add Section
                </button>
              </div>

              <h3>Subject Teachers</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Code</th>
                    <th>Teacher</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.subjectTeachers.map((st) => (
                    <tr key={`${st.subjectId}-${st.teacherId}`}>
                      <td>{st.subject?.name}</td>
                      <td>{st.subject?.code}</td>
                      <td>{st.teacher?.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="inline-form">
                <select
                  value={teacherAssign.subjectId}
                  onChange={(e) =>
                    setTeacherAssign({ ...teacherAssign, subjectId: e.target.value })
                  }
                >
                  <option value="">Subject</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <select
                  value={teacherAssign.teacherId}
                  onChange={(e) =>
                    setTeacherAssign({ ...teacherAssign, teacherId: e.target.value })
                  }
                >
                  <option value="">Teacher</option>
                  {teachers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <button
                  className="btn"
                  onClick={() => {
                    if (!teacherAssign.subjectId || !teacherAssign.teacherId) return;
                    const next = [
                      ...selected.subjectTeachers
                        .filter((st) => st.subjectId !== teacherAssign.subjectId)
                        .map((st) => ({
                          subjectId: st.subjectId,
                          teacherId: st.teacherId,
                        })),
                      teacherAssign,
                    ];
                    run(
                      () => api.updateClass(selected.id, { subjectTeachers: next }),
                      'Teacher assigned'
                    );
                  }}
                >
                  Assign
                </button>
              </div>
            </>
          ) : (
            <p className="muted">Select a class</p>
          )}
        </section>
      </div>

      <div className="split" style={{ marginTop: '1.25rem' }}>
        <section className="panel">
          <h2>Subjects</h2>
          <ul className="simple-list">
            {subjects.map((s) => (
              <li key={s.id}>
                <strong>{s.name}</strong> <span className="muted">{s.code}</span>
              </li>
            ))}
          </ul>
          <div className="inline-form">
            <input
              placeholder="Subject name"
              value={newSubject.name}
              onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
            />
            <input
              placeholder="Code"
              value={newSubject.code}
              onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value })}
            />
            <button
              className="btn"
              onClick={() =>
                run(() => api.createSubject(newSubject), 'Subject added')
              }
            >
              Add Subject
            </button>
          </div>
        </section>

        <section className="panel">
          <h2>Academic Sessions</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Session</th>
                <th>Dates</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {sessions.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>
                    {s.startDate} → {s.endDate}
                  </td>
                  <td>{s.isCurrent ? 'Current' : '—'}</td>
                  <td>
                    {!s.isCurrent && (
                      <button
                        className="btn small"
                        onClick={() =>
                          run(() => api.setCurrentSession(s.id), 'Session updated')
                        }
                      >
                        Set current
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
