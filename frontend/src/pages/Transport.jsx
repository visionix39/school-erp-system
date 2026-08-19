import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const TABS = [
  ['buses', 'Buses'],
  ['crew', 'Drivers & Conductors'],
  ['routes', 'Routes & Stops'],
  ['allocations', 'Allocations'],
  ['attendance', 'Attendance'],
  ['tracking', 'Live Tracking'],
  ['notifications', 'Notifications'],
];

export default function Transport() {
  const [tab, setTab] = useState('buses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [buses, setBuses] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [stops, setStops] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [students, setStudents] = useState([]);

  const [selectedRouteId, setSelectedRouteId] = useState('');

  const [busForm, setBusForm] = useState({
    number: '',
    plateNumber: '',
    capacity: 40,
    driverId: '',
    conductorId: '',
    routeId: '',
  });
  const [crewForm, setCrewForm] = useState({
    name: '',
    phone: '',
    licenseNumber: '',
    role: 'driver',
  });
  const [routeForm, setRouteForm] = useState({
    name: '',
    description: '',
    departureTime: '07:00',
    arrivalTime: '08:00',
  });
  const [stopForm, setStopForm] = useState({
    name: '',
    sequence: '',
    pickupTime: '',
    dropTime: '',
    lat: '',
    lng: '',
  });
  const [allocForm, setAllocForm] = useState({
    studentId: '',
    busId: '',
    routeId: '',
    stopId: '',
  });
  const [attendanceForm, setAttendanceForm] = useState({
    busId: '',
    studentId: '',
    date: new Date().toISOString().slice(0, 10),
    trip: 'pickup',
    status: 'boarded',
    time: '',
    stopId: '',
  });
  const [gpsForm, setGpsForm] = useState({
    busId: '',
    gpsLat: '',
    gpsLng: '',
  });
  const [notifyForm, setNotifyForm] = useState({
    routeId: '',
    busId: '',
    type: 'info',
    channel: 'sms',
    message: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const [b, d, r, a, att, n, stu] = await Promise.all([
        api.getBuses(),
        api.getDrivers(),
        api.getTransportRoutes(),
        api.getBusAllocations(),
        api.getBusAttendance(),
        api.getRouteNotifications(),
        api.getStudents({ status: 'active' }),
      ]);
      setBuses(b);
      setDrivers(d);
      setRoutes(r);
      setAllocations(a);
      setAttendance(att);
      setNotifications(n);
      setStudents(stu);
      if (!selectedRouteId && r[0]) setSelectedRouteId(r[0].id);
      if (!busForm.driverId && d.find((x) => x.role === 'driver')) {
        const drv = d.find((x) => x.role === 'driver');
        const con = d.find((x) => x.role === 'conductor');
        setBusForm((f) => ({
          ...f,
          driverId: f.driverId || drv?.id || '',
          conductorId: f.conductorId || con?.id || '',
          routeId: f.routeId || r[0]?.id || '',
        }));
      }
      if (!gpsForm.busId && b[0]) setGpsForm((f) => ({ ...f, busId: b[0].id }));
      if (!allocForm.busId && b[0]) {
        setAllocForm((f) => ({
          ...f,
          busId: f.busId || b[0].id,
          routeId: f.routeId || b[0].routeId || r[0]?.id || '',
          studentId: f.studentId || stu[0]?.id || '',
        }));
      }
      if (!attendanceForm.busId && b[0]) {
        setAttendanceForm((f) => ({
          ...f,
          busId: f.busId || b[0].id,
          studentId: f.studentId || stu[0]?.id || '',
        }));
      }
      if (!notifyForm.routeId && r[0]) {
        setNotifyForm((f) => ({
          ...f,
          routeId: f.routeId || r[0].id,
          busId: f.busId || b[0]?.id || '',
        }));
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!selectedRouteId) {
      setStops([]);
      return;
    }
    api
      .getRouteStops(selectedRouteId)
      .then(setStops)
      .catch(() => setStops([]));
  }, [selectedRouteId]);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      if (successMsg) setMessage(successMsg);
      await load();
      if (selectedRouteId) {
        setStops(await api.getRouteStops(selectedRouteId));
      }
    } catch (e) {
      setError(e.message);
    }
  };

  const createBus = () =>
    run(async () => {
      await api.createBus({
        ...busForm,
        capacity: Number(busForm.capacity) || 40,
        driverId: busForm.driverId || null,
        conductorId: busForm.conductorId || null,
        routeId: busForm.routeId || null,
      });
      setBusForm((f) => ({
        ...f,
        number: '',
        plateNumber: '',
        capacity: 40,
      }));
    }, 'Bus created');

  const createCrew = () =>
    run(async () => {
      await api.createDriver({
        name: crewForm.name,
        phone: crewForm.phone,
        licenseNumber: crewForm.licenseNumber || null,
        role: crewForm.role,
      });
      setCrewForm({ name: '', phone: '', licenseNumber: '', role: crewForm.role });
    }, `${crewForm.role === 'conductor' ? 'Conductor' : 'Driver'} added`);

  const createRoute = () =>
    run(async () => {
      const created = await api.createTransportRoute(routeForm);
      setRouteForm({
        name: '',
        description: '',
        departureTime: '07:00',
        arrivalTime: '08:00',
      });
      if (created?.id) setSelectedRouteId(created.id);
    }, 'Route created');

  const addStop = () =>
    run(async () => {
      await api.addRouteStop(selectedRouteId, {
        name: stopForm.name,
        sequence: stopForm.sequence ? Number(stopForm.sequence) : undefined,
        pickupTime: stopForm.pickupTime,
        dropTime: stopForm.dropTime,
        lat: stopForm.lat !== '' ? Number(stopForm.lat) : null,
        lng: stopForm.lng !== '' ? Number(stopForm.lng) : null,
      });
      setStopForm({
        name: '',
        sequence: '',
        pickupTime: '',
        dropTime: '',
        lat: '',
        lng: '',
      });
    }, 'Stop added');

  const createAllocation = () =>
    run(async () => {
      await api.createBusAllocation(allocForm);
      setAllocForm((f) => ({ ...f, studentId: '', stopId: '' }));
    }, 'Student allocated to bus');

  const markAttendance = () =>
    run(async () => {
      await api.markBusAttendance({
        busId: attendanceForm.busId,
        studentId: attendanceForm.studentId,
        date: attendanceForm.date,
        trip: attendanceForm.trip,
        status: attendanceForm.status,
        time: attendanceForm.time || undefined,
        stopId: attendanceForm.stopId || null,
      });
      setAttendanceForm((f) => ({ ...f, time: '', stopId: '' }));
    }, 'Bus attendance marked');

  const updateGps = () =>
    run(async () => {
      await api.updateBusGps(gpsForm.busId, {
        gpsLat: Number(gpsForm.gpsLat),
        gpsLng: Number(gpsForm.gpsLng),
      });
      setGpsForm((f) => ({ ...f, gpsLat: '', gpsLng: '' }));
    }, 'GPS coordinates updated');

  const sendNotification = () =>
    run(async () => {
      await api.createRouteNotification({
        routeId: notifyForm.routeId,
        busId: notifyForm.busId || null,
        type: notifyForm.type,
        channel: notifyForm.channel,
        message: notifyForm.message,
      });
      setNotifyForm((f) => ({ ...f, message: '' }));
    }, 'Notification sent');

  const driverOptions = drivers.filter((d) => d.role === 'driver');
  const conductorOptions = drivers.filter((d) => d.role === 'conductor');
  const allocRouteStops = routes.find((r) => r.id === allocForm.routeId)?.stops || stops;
  const attendanceRouteId = buses.find((b) => b.id === attendanceForm.busId)?.routeId;
  const attendanceStops =
    routes.find((r) => r.id === attendanceRouteId)?.stops ||
    (attendanceRouteId === selectedRouteId ? stops : []);

  if (loading) return <Loading />;

  return (
    <div>
      <PageHeader
        title="Transport Management"
        subtitle="Buses, crew, routes, allocations, attendance, GPS tracking, and alerts"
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

      {tab === 'buses' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Bus</h2>
            </div>
            <div className="grid-2">
              <label>
                Bus Number
                <input
                  value={busForm.number}
                  onChange={(e) => setBusForm({ ...busForm, number: e.target.value })}
                  placeholder="BUS-03"
                />
              </label>
              <label>
                Plate Number
                <input
                  value={busForm.plateNumber}
                  onChange={(e) => setBusForm({ ...busForm, plateNumber: e.target.value })}
                  placeholder="LES-2030"
                />
              </label>
              <label>
                Capacity
                <input
                  type="number"
                  value={busForm.capacity}
                  onChange={(e) => setBusForm({ ...busForm, capacity: e.target.value })}
                />
              </label>
              <label>
                Driver
                <select
                  value={busForm.driverId}
                  onChange={(e) => setBusForm({ ...busForm, driverId: e.target.value })}
                >
                  <option value="">Select</option>
                  {driverOptions.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Conductor
                <select
                  value={busForm.conductorId}
                  onChange={(e) => setBusForm({ ...busForm, conductorId: e.target.value })}
                >
                  <option value="">Select</option>
                  {conductorOptions.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Route
                <select
                  value={busForm.routeId}
                  onChange={(e) => setBusForm({ ...busForm, routeId: e.target.value })}
                >
                  <option value="">Select</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={createBus}
                disabled={!busForm.number || !busForm.plateNumber}
              >
                Create Bus
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Fleet</h2>
            </div>
            {buses.length === 0 ? (
              <EmptyState message="No buses yet" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Number</th>
                    <th>Plate</th>
                    <th>Capacity</th>
                    <th>Driver</th>
                    <th>Conductor</th>
                    <th>Route</th>
                    <th>Seats</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {buses.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <strong>{b.number}</strong>
                      </td>
                      <td>{b.plateNumber}</td>
                      <td>{b.capacity}</td>
                      <td>{b.driverName || '—'}</td>
                      <td>{b.conductorName || '—'}</td>
                      <td>{b.routeName || '—'}</td>
                      <td>
                        {b.allocatedStudents ?? 0}/{b.capacity} ({b.availableSeats ?? '—'} free)
                      </td>
                      <td>
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {tab === 'crew' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Driver / Conductor</h2>
            </div>
            <div className="grid-2">
              <label>
                Name
                <input
                  value={crewForm.name}
                  onChange={(e) => setCrewForm({ ...crewForm, name: e.target.value })}
                />
              </label>
              <label>
                Role
                <select
                  value={crewForm.role}
                  onChange={(e) => setCrewForm({ ...crewForm, role: e.target.value })}
                >
                  <option value="driver">Driver</option>
                  <option value="conductor">Conductor</option>
                </select>
              </label>
              <label>
                Phone
                <input
                  value={crewForm.phone}
                  onChange={(e) => setCrewForm({ ...crewForm, phone: e.target.value })}
                />
              </label>
              <label>
                License Number
                <input
                  value={crewForm.licenseNumber}
                  onChange={(e) => setCrewForm({ ...crewForm, licenseNumber: e.target.value })}
                  placeholder={crewForm.role === 'conductor' ? 'Optional' : ''}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button className="btn primary" onClick={createCrew} disabled={!crewForm.name}>
                Add {crewForm.role === 'conductor' ? 'Conductor' : 'Driver'}
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Crew List</h2>
            </div>
            {drivers.length === 0 ? (
              <EmptyState message="No drivers or conductors yet" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Phone</th>
                    <th>License</th>
                    <th>Joined</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((d) => (
                    <tr key={d.id}>
                      <td>
                        <strong>{d.name}</strong>
                      </td>
                      <td>{d.role}</td>
                      <td>{d.phone || '—'}</td>
                      <td>{d.licenseNumber || '—'}</td>
                      <td>{d.joinDate || '—'}</td>
                      <td>
                        <StatusBadge status={d.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {tab === 'routes' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Create Route</h2>
            </div>
            <div className="grid-2">
              <label>
                Name
                <input
                  value={routeForm.name}
                  onChange={(e) => setRouteForm({ ...routeForm, name: e.target.value })}
                />
              </label>
              <label>
                Description
                <input
                  value={routeForm.description}
                  onChange={(e) => setRouteForm({ ...routeForm, description: e.target.value })}
                />
              </label>
              <label>
                Departure
                <input
                  type="time"
                  value={routeForm.departureTime}
                  onChange={(e) => setRouteForm({ ...routeForm, departureTime: e.target.value })}
                />
              </label>
              <label>
                Arrival
                <input
                  type="time"
                  value={routeForm.arrivalTime}
                  onChange={(e) => setRouteForm({ ...routeForm, arrivalTime: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button className="btn primary" onClick={createRoute} disabled={!routeForm.name}>
                Create Route
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Routes</h2>
            </div>
            {routes.length === 0 ? (
              <EmptyState message="No routes yet" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Times</th>
                    <th>Bus</th>
                    <th>Stops</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((r) => (
                    <tr
                      key={r.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedRouteId(r.id)}
                    >
                      <td>
                        <strong>{r.name}</strong>
                        {selectedRouteId === r.id && ' · selected'}
                      </td>
                      <td>
                        {r.departureTime || '—'} → {r.arrivalTime || '—'}
                      </td>
                      <td>{r.busNumber || '—'}</td>
                      <td>{r.stops?.length || 0}</td>
                      <td>
                        <StatusBadge status={r.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {selectedRouteId && (
            <section className="panel">
              <div className="panel-head">
                <h2>
                  Stops — {routes.find((r) => r.id === selectedRouteId)?.name || selectedRouteId}
                </h2>
              </div>
              <div className="grid-2">
                <label>
                  Stop Name
                  <input
                    value={stopForm.name}
                    onChange={(e) => setStopForm({ ...stopForm, name: e.target.value })}
                  />
                </label>
                <label>
                  Sequence
                  <input
                    type="number"
                    value={stopForm.sequence}
                    onChange={(e) => setStopForm({ ...stopForm, sequence: e.target.value })}
                    placeholder="Auto"
                  />
                </label>
                <label>
                  Pickup Time
                  <input
                    type="time"
                    value={stopForm.pickupTime}
                    onChange={(e) => setStopForm({ ...stopForm, pickupTime: e.target.value })}
                  />
                </label>
                <label>
                  Drop Time
                  <input
                    type="time"
                    value={stopForm.dropTime}
                    onChange={(e) => setStopForm({ ...stopForm, dropTime: e.target.value })}
                  />
                </label>
                <label>
                  Latitude
                  <input
                    value={stopForm.lat}
                    onChange={(e) => setStopForm({ ...stopForm, lat: e.target.value })}
                  />
                </label>
                <label>
                  Longitude
                  <input
                    value={stopForm.lng}
                    onChange={(e) => setStopForm({ ...stopForm, lng: e.target.value })}
                  />
                </label>
              </div>
              <div className="page-actions" style={{ marginTop: '1rem' }}>
                <button className="btn primary" onClick={addStop} disabled={!stopForm.name}>
                  Add Stop
                </button>
              </div>

              {stops.length === 0 ? (
                <EmptyState message="No stops on this route" />
              ) : (
                <table className="table" style={{ marginTop: '1rem' }}>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Pickup</th>
                      <th>Drop</th>
                      <th>Coords</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stops.map((s) => (
                      <tr key={s.id}>
                        <td>{s.sequence}</td>
                        <td>{s.name}</td>
                        <td>{s.pickupTime || '—'}</td>
                        <td>{s.dropTime || '—'}</td>
                        <td>
                          {s.lat != null && s.lng != null
                            ? `${s.lat}, ${s.lng}`
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          )}
        </>
      )}

      {tab === 'allocations' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Allocate Student to Bus</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={allocForm.studentId}
                  onChange={(e) => setAllocForm({ ...allocForm, studentId: e.target.value })}
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} ({s.studentId})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Bus
                <select
                  value={allocForm.busId}
                  onChange={(e) => {
                    const bus = buses.find((b) => b.id === e.target.value);
                    setAllocForm({
                      ...allocForm,
                      busId: e.target.value,
                      routeId: bus?.routeId || allocForm.routeId,
                      stopId: '',
                    });
                  }}
                >
                  <option value="">Select</option>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.number} — {b.routeName || 'No route'}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Route
                <select
                  value={allocForm.routeId}
                  onChange={(e) => {
                    setAllocForm({ ...allocForm, routeId: e.target.value, stopId: '' });
                    setSelectedRouteId(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Stop
                <select
                  value={allocForm.stopId}
                  onChange={(e) => setAllocForm({ ...allocForm, stopId: e.target.value })}
                >
                  <option value="">Select</option>
                  {(allocForm.routeId === selectedRouteId
                    ? stops
                    : allocRouteStops
                  ).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.sequence}. {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={createAllocation}
                disabled={
                  !allocForm.studentId ||
                  !allocForm.busId ||
                  !allocForm.routeId ||
                  !allocForm.stopId
                }
              >
                Allocate
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Allocations</h2>
            </div>
            {allocations.length === 0 ? (
              <EmptyState message="No allocations yet" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>ID</th>
                    <th>Bus</th>
                    <th>Route</th>
                    <th>Stop</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allocations.map((a) => (
                    <tr key={a.id}>
                      <td>{a.studentName || a.studentId}</td>
                      <td>{a.studentCode || '—'}</td>
                      <td>{a.busNumber || a.busId}</td>
                      <td>{a.routeName || a.routeId}</td>
                      <td>{a.stopName || a.stopId}</td>
                      <td>
                        <StatusBadge status={a.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {tab === 'attendance' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Mark Bus Attendance</h2>
            </div>
            <div className="grid-2">
              <label>
                Bus
                <select
                  value={attendanceForm.busId}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, busId: e.target.value, stopId: '' })
                  }
                >
                  <option value="">Select</option>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.number}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Student
                <select
                  value={attendanceForm.studentId}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={attendanceForm.date}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, date: e.target.value })
                  }
                />
              </label>
              <label>
                Trip
                <select
                  value={attendanceForm.trip}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, trip: e.target.value })
                  }
                >
                  <option value="pickup">Pickup</option>
                  <option value="dropoff">Drop-off</option>
                </select>
              </label>
              <label>
                Status
                <select
                  value={attendanceForm.status}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, status: e.target.value })
                  }
                >
                  <option value="boarded">Boarded</option>
                  <option value="dropped">Dropped</option>
                  <option value="absent">Absent</option>
                </select>
              </label>
              <label>
                Time
                <input
                  type="time"
                  value={attendanceForm.time}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, time: e.target.value })
                  }
                />
              </label>
              <label>
                Stop
                <select
                  value={attendanceForm.stopId}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, stopId: e.target.value })
                  }
                >
                  <option value="">Optional</option>
                  {attendanceStops.map((s) => (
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
                onClick={markAttendance}
                disabled={
                  !attendanceForm.busId ||
                  !attendanceForm.studentId ||
                  !attendanceForm.date ||
                  !attendanceForm.trip
                }
              >
                Mark Attendance
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Attendance Log</h2>
            </div>
            {attendance.length === 0 ? (
              <EmptyState message="No attendance records" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Student</th>
                    <th>Bus</th>
                    <th>Trip</th>
                    <th>Stop</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((a) => (
                    <tr key={a.id}>
                      <td>{a.date}</td>
                      <td>{a.studentName || a.studentId}</td>
                      <td>{a.busNumber || a.busId}</td>
                      <td>{a.trip}</td>
                      <td>{a.stopName || '—'}</td>
                      <td>{a.time || '—'}</td>
                      <td>
                        <StatusBadge status={a.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {tab === 'tracking' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Update Bus GPS</h2>
            </div>
            <div className="grid-2">
              <label>
                Bus
                <select
                  value={gpsForm.busId}
                  onChange={(e) => setGpsForm({ ...gpsForm, busId: e.target.value })}
                >
                  <option value="">Select</option>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.number}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Latitude
                <input
                  value={gpsForm.gpsLat}
                  onChange={(e) => setGpsForm({ ...gpsForm, gpsLat: e.target.value })}
                  placeholder="24.8607"
                />
              </label>
              <label>
                Longitude
                <input
                  value={gpsForm.gpsLng}
                  onChange={(e) => setGpsForm({ ...gpsForm, gpsLng: e.target.value })}
                  placeholder="67.0011"
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={updateGps}
                disabled={!gpsForm.busId || gpsForm.gpsLat === '' || gpsForm.gpsLng === ''}
              >
                Update GPS
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Live Positions</h2>
            </div>
            {buses.length === 0 ? (
              <EmptyState message="No buses to track" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Bus</th>
                    <th>Route</th>
                    <th>Latitude</th>
                    <th>Longitude</th>
                    <th>Last Update</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {buses.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <strong>{b.number}</strong>
                      </td>
                      <td>{b.routeName || '—'}</td>
                      <td>{b.gpsLat ?? '—'}</td>
                      <td>{b.gpsLng ?? '—'}</td>
                      <td>
                        {b.lastGpsAt
                          ? new Date(b.lastGpsAt).toLocaleString()
                          : '—'}
                      </td>
                      <td>
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {tab === 'notifications' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Send Route Notification</h2>
            </div>
            <div className="grid-2">
              <label>
                Route
                <select
                  value={notifyForm.routeId}
                  onChange={(e) => setNotifyForm({ ...notifyForm, routeId: e.target.value })}
                >
                  <option value="">Select</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Bus
                <select
                  value={notifyForm.busId}
                  onChange={(e) => setNotifyForm({ ...notifyForm, busId: e.target.value })}
                >
                  <option value="">Optional</option>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.number}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select
                  value={notifyForm.type}
                  onChange={(e) => setNotifyForm({ ...notifyForm, type: e.target.value })}
                >
                  <option value="info">Info</option>
                  <option value="delay">Delay</option>
                  <option value="arrival">Arrival</option>
                  <option value="breakdown">Breakdown</option>
                </select>
              </label>
              <label>
                Channel
                <select
                  value={notifyForm.channel}
                  onChange={(e) => setNotifyForm({ ...notifyForm, channel: e.target.value })}
                >
                  <option value="sms">SMS</option>
                  <option value="push">Push</option>
                  <option value="email">Email</option>
                </select>
              </label>
              <label className="full">
                Message
                <input
                  value={notifyForm.message}
                  onChange={(e) => setNotifyForm({ ...notifyForm, message: e.target.value })}
                  placeholder="Bus running late near Clifton…"
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                onClick={sendNotification}
                disabled={!notifyForm.routeId || !notifyForm.message}
              >
                Send Notification
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Notification History</h2>
            </div>
            {notifications.length === 0 ? (
              <EmptyState message="No notifications sent" />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Sent</th>
                    <th>Route</th>
                    <th>Bus</th>
                    <th>Type</th>
                    <th>Channel</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {notifications.map((n) => (
                    <tr key={n.id}>
                      <td>
                        {n.sentAt ? new Date(n.sentAt).toLocaleString() : '—'}
                      </td>
                      <td>{n.routeName || n.routeId}</td>
                      <td>{n.busNumber || '—'}</td>
                      <td>
                        <StatusBadge status={n.type} />
                      </td>
                      <td>{n.channel}</td>
                      <td>{n.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}
    </div>
  );
}
