import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const TABS = [
  ['overview', 'Overview'],
  ['campus', 'Campus'],
  ['rooms', 'Rooms'],
  ['academic', 'Academic'],
  ['calendar', 'Calendar'],
];

const ROOM_TYPES = [
  ['classroom', 'Classroom'],
  ['lab', 'Lab'],
  ['meeting', 'Meeting'],
  ['clinic', 'Clinic'],
];

const EVENT_TYPES = [
  ['event', 'Event'],
  ['exam', 'Exam'],
  ['meeting', 'Meeting'],
  ['holiday', 'Holiday'],
];

const HOLIDAY_TYPES = [
  ['national', 'National'],
  ['break', 'Break'],
  ['religious', 'Religious'],
  ['other', 'Other'],
];

export default function Administration() {
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [overview, setOverview] = useState(null);
  const [campuses, setCampuses] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [events, setEvents] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [campusForm, setCampusForm] = useState({
    name: '',
    code: '',
    address: '',
    phone: '',
    email: '',
    principal: '',
  });
  const [buildingForm, setBuildingForm] = useState({
    name: '',
    campusId: '',
    floors: 1,
    yearBuilt: '',
  });
  const [roomForm, setRoomForm] = useState({
    name: '',
    buildingId: '',
    type: 'classroom',
    capacity: 30,
    floor: 1,
    classId: '',
    sectionId: '',
  });
  const [sessionForm, setSessionForm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
  });
  const [subjectForm, setSubjectForm] = useState({ name: '', code: '' });
  const [eventForm, setEventForm] = useState({
    title: '',
    type: 'event',
    startDate: '',
    endDate: '',
    description: '',
    sessionId: '',
  });
  const [holidayForm, setHolidayForm] = useState({
    name: '',
    date: '',
    endDate: '',
    type: 'national',
    sessionId: '',
  });
  const [roomTypeFilter, setRoomTypeFilter] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [ov, cam, bld, rms, ev, hol, dep, ses, cls, sub] = await Promise.all([
        api.getAdminOverview(),
        api.getCampuses(),
        api.getBuildings(),
        api.getRooms(roomTypeFilter ? { type: roomTypeFilter } : {}),
        api.getCalendarEvents(),
        api.getHolidays(),
        api.getDepartments(),
        api.getSessions(),
        api.getClasses(),
        api.getSubjects(),
      ]);
      setOverview(ov);
      setCampuses(cam);
      setBuildings(bld);
      setRooms(rms);
      setEvents(ev);
      setHolidays(hol);
      setDepartments(dep);
      setSessions(ses);
      setClasses(cls);
      setSubjects(sub);

      const currentSessionId = ses.find((s) => s.isCurrent)?.id || ses[0]?.id || '';
      if (!buildingForm.campusId && cam[0]) {
        setBuildingForm((f) => ({ ...f, campusId: cam[0].id }));
      }
      if (!roomForm.buildingId && bld[0]) {
        setRoomForm((f) => ({ ...f, buildingId: bld[0].id }));
      }
      if (!eventForm.sessionId && currentSessionId) {
        setEventForm((f) => ({ ...f, sessionId: currentSessionId }));
      }
      if (!holidayForm.sessionId && currentSessionId) {
        setHolidayForm((f) => ({ ...f, sessionId: currentSessionId }));
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [roomTypeFilter]);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      if (successMsg) setMessage(successMsg);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const selectedClass = classes.find((c) => c.id === roomForm.classId);
  const sectionOptions = selectedClass?.sections || [];

  if (loading && !overview) return <Loading />;

  const stats = overview || {};

  return (
    <div>
      <PageHeader
        title="School Administration"
        subtitle="Campuses, buildings, rooms, academic structure, and school calendar"
      />

      {error && <ErrorState message={error} />}
      {message && <p className="success-text">{message}</p>}

      <div className="filters">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            className={tab === key ? 'chip active' : 'chip'}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="stat-grid">
            {[
              ['Campuses', stats.campuses],
              ['Buildings', stats.buildings],
              ['Rooms', stats.rooms],
              ['Classrooms', stats.classrooms],
              ['Departments', stats.departments],
              ['Sessions', stats.sessions],
              ['Classes', stats.classes],
              ['Sections', stats.sections],
              ['Subjects', stats.subjects],
              ['Events', stats.events],
              ['Holidays', stats.holidays],
            ].map(([label, value]) => (
              <div className="stat" key={label}>
                <span className="stat-label">{label}</span>
                <strong className="stat-value">{value ?? 0}</strong>
              </div>
            ))}
          </div>

          {stats.currentSession && (
            <section className="panel" style={{ marginTop: '1rem' }}>
              <div className="panel-head">
                <h2>Current Academic Session</h2>
              </div>
              <p>
                <strong>{stats.currentSession.name}</strong>
                <span className="muted">
                  {' '}
                  · {stats.currentSession.startDate} → {stats.currentSession.endDate}
                </span>
              </p>
              <div className="page-actions" style={{ marginTop: '0.75rem' }}>
                <Link className="btn" to="/app/classes">
                  Manage Classes
                </Link>
              </div>
            </section>
          )}
        </>
      )}

      {tab === 'campus' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Campus</h2>
            </div>
            <div className="grid-2">
              <label>
                Name
                <input
                  value={campusForm.name}
                  onChange={(e) => setCampusForm({ ...campusForm, name: e.target.value })}
                />
              </label>
              <label>
                Code
                <input
                  value={campusForm.code}
                  placeholder="MAIN"
                  onChange={(e) => setCampusForm({ ...campusForm, code: e.target.value })}
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Address
                <input
                  value={campusForm.address}
                  onChange={(e) => setCampusForm({ ...campusForm, address: e.target.value })}
                />
              </label>
              <label>
                Phone
                <input
                  value={campusForm.phone}
                  onChange={(e) => setCampusForm({ ...campusForm, phone: e.target.value })}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={campusForm.email}
                  onChange={(e) => setCampusForm({ ...campusForm, email: e.target.value })}
                />
              </label>
              <label>
                Principal
                <input
                  value={campusForm.principal}
                  onChange={(e) => setCampusForm({ ...campusForm, principal: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!campusForm.name}
                onClick={() =>
                  run(async () => {
                    await api.createCampus(campusForm);
                    setCampusForm({
                      name: '',
                      code: '',
                      address: '',
                      phone: '',
                      email: '',
                      principal: '',
                    });
                  }, 'Campus created')
                }
              >
                Create Campus
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Campuses</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Principal</th>
                  <th>Contact</th>
                  <th>Buildings</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {campuses.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.name}</strong>
                      {c.address && <div className="muted">{c.address}</div>}
                    </td>
                    <td>{c.code}</td>
                    <td>{c.principal || '—'}</td>
                    <td>
                      {c.phone || '—'}
                      {c.email && <div className="muted">{c.email}</div>}
                    </td>
                    <td>{c.buildingCount ?? 0}</td>
                    <td>
                      <StatusBadge status={c.status || 'active'} />
                    </td>
                  </tr>
                ))}
                {!campuses.length && (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState message="No campuses yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Add Building</h2>
            </div>
            <div className="grid-2">
              <label>
                Campus
                <select
                  value={buildingForm.campusId}
                  onChange={(e) =>
                    setBuildingForm({ ...buildingForm, campusId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {campuses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Name
                <input
                  value={buildingForm.name}
                  onChange={(e) => setBuildingForm({ ...buildingForm, name: e.target.value })}
                />
              </label>
              <label>
                Floors
                <input
                  type="number"
                  min={1}
                  value={buildingForm.floors}
                  onChange={(e) =>
                    setBuildingForm({ ...buildingForm, floors: e.target.value })
                  }
                />
              </label>
              <label>
                Year Built
                <input
                  type="number"
                  placeholder="2015"
                  value={buildingForm.yearBuilt}
                  onChange={(e) =>
                    setBuildingForm({ ...buildingForm, yearBuilt: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!buildingForm.name || !buildingForm.campusId}
                onClick={() =>
                  run(async () => {
                    await api.createBuilding({
                      name: buildingForm.name,
                      campusId: buildingForm.campusId,
                      floors: Number(buildingForm.floors) || 1,
                      yearBuilt: buildingForm.yearBuilt
                        ? Number(buildingForm.yearBuilt)
                        : undefined,
                    });
                    setBuildingForm({
                      name: '',
                      campusId: campuses[0]?.id || '',
                      floors: 1,
                      yearBuilt: '',
                    });
                  }, 'Building created')
                }
              >
                Create Building
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Buildings</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Building</th>
                  <th>Campus</th>
                  <th>Floors</th>
                  <th>Year Built</th>
                  <th>Rooms</th>
                </tr>
              </thead>
              <tbody>
                {buildings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.name}</td>
                    <td>{b.campusName || '—'}</td>
                    <td>{b.floors}</td>
                    <td>{b.yearBuilt || '—'}</td>
                    <td>{b.roomCount ?? 0}</td>
                  </tr>
                ))}
                {!buildings.length && (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState message="No buildings yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'rooms' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Room</h2>
            </div>
            <div className="grid-2">
              <label>
                Building
                <select
                  value={roomForm.buildingId}
                  onChange={(e) => setRoomForm({ ...roomForm, buildingId: e.target.value })}
                >
                  <option value="">Select</option>
                  {buildings.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                      {b.campusName ? ` (${b.campusName})` : ''}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Name
                <input
                  value={roomForm.name}
                  placeholder="Room 101"
                  onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                />
              </label>
              <label>
                Type
                <select
                  value={roomForm.type}
                  onChange={(e) => setRoomForm({ ...roomForm, type: e.target.value })}
                >
                  {ROOM_TYPES.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Capacity
                <input
                  type="number"
                  min={1}
                  value={roomForm.capacity}
                  onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })}
                />
              </label>
              <label>
                Floor
                <input
                  type="number"
                  min={1}
                  value={roomForm.floor}
                  onChange={(e) => setRoomForm({ ...roomForm, floor: e.target.value })}
                />
              </label>
              <label>
                Assigned Class (optional)
                <select
                  value={roomForm.classId}
                  onChange={(e) =>
                    setRoomForm({ ...roomForm, classId: e.target.value, sectionId: '' })
                  }
                >
                  <option value="">None</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Section (optional)
                <select
                  value={roomForm.sectionId}
                  disabled={!roomForm.classId}
                  onChange={(e) => setRoomForm({ ...roomForm, sectionId: e.target.value })}
                >
                  <option value="">None</option>
                  {sectionOptions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!roomForm.name || !roomForm.buildingId}
                onClick={() =>
                  run(async () => {
                    await api.createRoom({
                      name: roomForm.name,
                      buildingId: roomForm.buildingId,
                      type: roomForm.type,
                      capacity: Number(roomForm.capacity) || 30,
                      floor: Number(roomForm.floor) || 1,
                      classId: roomForm.classId || null,
                      sectionId: roomForm.sectionId || null,
                    });
                    setRoomForm({
                      name: '',
                      buildingId: buildings[0]?.id || '',
                      type: 'classroom',
                      capacity: 30,
                      floor: 1,
                      classId: '',
                      sectionId: '',
                    });
                  }, 'Room created')
                }
              >
                Create Room
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Rooms & Classrooms</h2>
              <div className="filters">
                <button
                  className={!roomTypeFilter ? 'chip active' : 'chip'}
                  onClick={() => setRoomTypeFilter('')}
                >
                  All
                </button>
                {ROOM_TYPES.map(([value, label]) => (
                  <button
                    key={value}
                    className={roomTypeFilter === value ? 'chip active' : 'chip'}
                    onClick={() => setRoomTypeFilter(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Type</th>
                  <th>Building</th>
                  <th>Campus</th>
                  <th>Floor</th>
                  <th>Capacity</th>
                  <th>Class / Section</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((r) => (
                  <tr key={r.id}>
                    <td>{r.name}</td>
                    <td>
                      <StatusBadge status={r.type} />
                    </td>
                    <td>{r.buildingName || '—'}</td>
                    <td>{r.campusName || '—'}</td>
                    <td>{r.floor}</td>
                    <td>{r.capacity}</td>
                    <td>
                      {r.className
                        ? `${r.className}${r.sectionName ? ` · ${r.sectionName}` : ''}`
                        : '—'}
                    </td>
                  </tr>
                ))}
                {!rooms.length && (
                  <tr>
                    <td colSpan={7}>
                      <EmptyState message="No rooms for this filter" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'academic' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Academic Sessions</h2>
            </div>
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
                    <td>
                      {s.isCurrent ? <StatusBadge status="current" /> : '—'}
                    </td>
                    <td>
                      {!s.isCurrent && (
                        <button
                          className="btn small"
                          onClick={() =>
                            run(() => api.setCurrentSession(s.id), 'Current session updated')
                          }
                        >
                          Set current
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {!sessions.length && (
                  <tr>
                    <td colSpan={4}>
                      <EmptyState message="No academic sessions" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <h3 style={{ marginTop: '1.25rem' }}>Add Session</h3>
            <div className="grid-2">
              <label>
                Name
                <input
                  placeholder="2026-2027"
                  value={sessionForm.name}
                  onChange={(e) => setSessionForm({ ...sessionForm, name: e.target.value })}
                />
              </label>
              <label>
                Set as current
                <select
                  value={sessionForm.isCurrent ? 'yes' : 'no'}
                  onChange={(e) =>
                    setSessionForm({ ...sessionForm, isCurrent: e.target.value === 'yes' })
                  }
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </label>
              <label>
                Start Date
                <input
                  type="date"
                  value={sessionForm.startDate}
                  onChange={(e) =>
                    setSessionForm({ ...sessionForm, startDate: e.target.value })
                  }
                />
              </label>
              <label>
                End Date
                <input
                  type="date"
                  value={sessionForm.endDate}
                  onChange={(e) => setSessionForm({ ...sessionForm, endDate: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!sessionForm.name || !sessionForm.startDate || !sessionForm.endDate}
                onClick={() =>
                  run(async () => {
                    await api.createSession(sessionForm);
                    setSessionForm({
                      name: '',
                      startDate: '',
                      endDate: '',
                      isCurrent: false,
                    });
                  }, 'Session created')
                }
              >
                Create Session
              </button>
            </div>
          </section>

          <div className="split">
            <section className="panel">
              <div className="panel-head">
                <h2>Classes & Subjects</h2>
                <Link className="btn" to="/app/classes">
                  Full class management
                </Link>
              </div>
              <div className="stat-grid" style={{ marginBottom: '1rem' }}>
                <div className="stat">
                  <span className="stat-label">Classes</span>
                  <strong className="stat-value">{classes.length}</strong>
                </div>
                <div className="stat">
                  <span className="stat-label">Subjects</span>
                  <strong className="stat-value">{subjects.length}</strong>
                </div>
                <div className="stat">
                  <span className="stat-label">Sections</span>
                  <strong className="stat-value">
                    {classes.reduce((n, c) => n + (c.sections?.length || 0), 0)}
                  </strong>
                </div>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Sections</th>
                    <th>Strength</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map((c) => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      <td>{c.sections?.length || 0}</td>
                      <td>
                        {c.currentStrength}/{c.capacity}
                      </td>
                    </tr>
                  ))}
                  {!classes.length && (
                    <tr>
                      <td colSpan={3}>
                        <EmptyState message="No classes yet" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <h3 style={{ marginTop: '1.25rem' }}>Add Subject</h3>
              <div className="inline-form">
                <input
                  placeholder="Subject name"
                  value={subjectForm.name}
                  onChange={(e) => setSubjectForm({ ...subjectForm, name: e.target.value })}
                />
                <input
                  placeholder="Code"
                  value={subjectForm.code}
                  onChange={(e) => setSubjectForm({ ...subjectForm, code: e.target.value })}
                />
                <button
                  className="btn"
                  disabled={!subjectForm.name}
                  onClick={() =>
                    run(async () => {
                      await api.createSubject(subjectForm);
                      setSubjectForm({ name: '', code: '' });
                    }, 'Subject added')
                  }
                >
                  Add Subject
                </button>
              </div>
              <ul className="simple-list" style={{ marginTop: '1rem' }}>
                {subjects.map((s) => (
                  <li key={s.id}>
                    <strong>{s.name}</strong> <span className="muted">{s.code}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="panel">
              <div className="panel-head">
                <h2>Departments</h2>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Code</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.map((d) => (
                    <tr key={d.id}>
                      <td>{d.name}</td>
                      <td>{d.code}</td>
                    </tr>
                  ))}
                  {!departments.length && (
                    <tr>
                      <td colSpan={2}>
                        <EmptyState message="No departments" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </div>
        </>
      )}

      {tab === 'calendar' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Calendar Event</h2>
            </div>
            <div className="grid-2">
              <label>
                Title
                <input
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                />
              </label>
              <label>
                Type
                <select
                  value={eventForm.type}
                  onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}
                >
                  {EVENT_TYPES.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Start Date
                <input
                  type="date"
                  value={eventForm.startDate}
                  onChange={(e) => setEventForm({ ...eventForm, startDate: e.target.value })}
                />
              </label>
              <label>
                End Date
                <input
                  type="date"
                  value={eventForm.endDate}
                  onChange={(e) => setEventForm({ ...eventForm, endDate: e.target.value })}
                />
              </label>
              <label>
                Session
                <select
                  value={eventForm.sessionId}
                  onChange={(e) => setEventForm({ ...eventForm, sessionId: e.target.value })}
                >
                  <option value="">Current session</option>
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                      {s.isCurrent ? ' (current)' : ''}
                    </option>
                  ))}
                </select>
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Description
                <input
                  value={eventForm.description}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, description: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!eventForm.title || !eventForm.startDate}
                onClick={() =>
                  run(async () => {
                    await api.createCalendarEvent({
                      ...eventForm,
                      endDate: eventForm.endDate || eventForm.startDate,
                      sessionId: eventForm.sessionId || undefined,
                    });
                    setEventForm({
                      title: '',
                      type: 'event',
                      startDate: '',
                      endDate: '',
                      description: '',
                      sessionId: sessions.find((s) => s.isCurrent)?.id || '',
                    });
                  }, 'Event created')
                }
              >
                Create Event
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>School Calendar Events</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Dates</th>
                  <th>Session</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {events.map((e) => (
                  <tr key={e.id}>
                    <td>{e.title}</td>
                    <td>
                      <StatusBadge status={e.type} />
                    </td>
                    <td>
                      {e.startDate}
                      {e.endDate && e.endDate !== e.startDate ? ` → ${e.endDate}` : ''}
                    </td>
                    <td>{e.sessionName || e.sessionId || '—'}</td>
                    <td>{e.description || '—'}</td>
                  </tr>
                ))}
                {!events.length && (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState message="No calendar events" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Add Holiday</h2>
            </div>
            <div className="grid-2">
              <label>
                Name
                <input
                  value={holidayForm.name}
                  onChange={(e) => setHolidayForm({ ...holidayForm, name: e.target.value })}
                />
              </label>
              <label>
                Type
                <select
                  value={holidayForm.type}
                  onChange={(e) => setHolidayForm({ ...holidayForm, type: e.target.value })}
                >
                  {HOLIDAY_TYPES.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={holidayForm.date}
                  onChange={(e) => setHolidayForm({ ...holidayForm, date: e.target.value })}
                />
              </label>
              <label>
                End Date (optional)
                <input
                  type="date"
                  value={holidayForm.endDate}
                  onChange={(e) => setHolidayForm({ ...holidayForm, endDate: e.target.value })}
                />
              </label>
              <label>
                Session
                <select
                  value={holidayForm.sessionId}
                  onChange={(e) =>
                    setHolidayForm({ ...holidayForm, sessionId: e.target.value })
                  }
                >
                  <option value="">Current session</option>
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                      {s.isCurrent ? ' (current)' : ''}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!holidayForm.name || !holidayForm.date}
                onClick={() =>
                  run(async () => {
                    await api.createHoliday({
                      name: holidayForm.name,
                      date: holidayForm.date,
                      endDate: holidayForm.endDate || undefined,
                      type: holidayForm.type,
                      sessionId: holidayForm.sessionId || undefined,
                    });
                    setHolidayForm({
                      name: '',
                      date: '',
                      endDate: '',
                      type: 'national',
                      sessionId: sessions.find((s) => s.isCurrent)?.id || '',
                    });
                  }, 'Holiday created')
                }
              >
                Create Holiday
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Holidays</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>End Date</th>
                  <th>Session</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((h) => (
                  <tr key={h.id}>
                    <td>{h.name}</td>
                    <td>
                      <StatusBadge status={h.type} />
                    </td>
                    <td>{h.date}</td>
                    <td>{h.endDate || '—'}</td>
                    <td>
                      {sessions.find((s) => s.id === h.sessionId)?.name || h.sessionId || '—'}
                    </td>
                  </tr>
                ))}
                {!holidays.length && (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState message="No holidays yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
