import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const TABS = [
  ['profiles', 'Staff Profiles'],
  ['attendance', 'Attendance'],
  ['leaves', 'Leaves'],
  ['payroll', 'Payroll'],
  ['org', 'Org Structure'],
  ['performance', 'Performance'],
  ['workload', 'Workload'],
];

function pkr(n) {
  return `PKR ${Number(n || 0).toLocaleString()}`;
}

export default function HR() {
  const [tab, setTab] = useState('profiles');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [staff, setStaff] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [workload, setWorkload] = useState(null);

  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [workloadStaffId, setWorkloadStaffId] = useState('');

  const [staffForm, setStaffForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'teacher',
    departmentId: '',
    designationId: '',
    basicSalary: '',
    allowances: '',
    contractType: 'permanent',
    contractStart: '',
    contractEnd: '',
  });
  const [docForm, setDocForm] = useState({ name: '', type: 'PDF' });
  const [attendanceForm, setAttendanceForm] = useState({
    staffId: '',
    date: new Date().toISOString().slice(0, 10),
    status: 'present',
    checkIn: '08:00',
    checkOut: '15:00',
  });
  const [leaveForm, setLeaveForm] = useState({
    staffId: '',
    type: 'casual',
    startDate: '',
    endDate: '',
    reason: '',
  });
  const [payrollForm, setPayrollForm] = useState({
    staffId: '',
    month: new Date().toISOString().slice(0, 7),
    basicSalary: '',
    allowances: '',
    deductions: '',
  });
  const [deptForm, setDeptForm] = useState({ name: '', code: '', headId: '' });
  const [desigForm, setDesigForm] = useState({ title: '', level: 2 });
  const [perfForm, setPerfForm] = useState({
    staffId: '',
    sessionId: '',
    rating: '4',
    punctuality: '4',
    teachingQuality: '4',
    studentFeedback: '4',
    remarks: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const [s, d, des, att, lv, pay, perf, ses] = await Promise.all([
        api.getStaff(),
        api.getDepartments(),
        api.getDesignations(),
        api.getStaffAttendance(),
        api.getLeaves(),
        api.getPayroll(),
        api.getPerformance(),
        api.getSessions().catch(() => []),
      ]);
      setStaff(s);
      setDepartments(d);
      setDesignations(des);
      setAttendance(att);
      setLeaves(lv);
      setPayroll(pay);
      setPerformance(perf);
      setSessions(ses);
      if (!selectedStaffId && s[0]) setSelectedStaffId(s[0].id);
      if (!workloadStaffId && s[0]) setWorkloadStaffId(s[0].id);
      if (!staffForm.departmentId && d[0]) {
        setStaffForm((f) => ({
          ...f,
          departmentId: d[0].id,
          designationId: des[0]?.id || '',
        }));
      }
      if (!perfForm.sessionId && ses[0]) {
        setPerfForm((f) => ({
          ...f,
          sessionId: ses.find((x) => x.isCurrent)?.id || ses[0]?.id || '',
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
    if (!selectedStaffId) {
      setDocuments([]);
      return;
    }
    api
      .getStaffDocuments(selectedStaffId)
      .then(setDocuments)
      .catch(() => setDocuments([]));
  }, [selectedStaffId]);

  useEffect(() => {
    if (!workloadStaffId || tab !== 'workload') {
      setWorkload(null);
      return;
    }
    api
      .getStaffWorkload(workloadStaffId)
      .then(setWorkload)
      .catch((e) => {
        setError(e.message);
        setWorkload(null);
      });
  }, [workloadStaffId, tab]);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      if (successMsg) setMessage(successMsg);
      await load();
      if (selectedStaffId) {
        setDocuments(await api.getStaffDocuments(selectedStaffId));
      }
      if (workloadStaffId && tab === 'workload') {
        setWorkload(await api.getStaffWorkload(workloadStaffId));
      }
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading && !staff.length) return <Loading />;

  const selectedStaff = staff.find((s) => s.id === selectedStaffId);

  return (
    <div>
      <PageHeader
        title="HR & Staff Management"
        subtitle="Profiles, attendance, leaves, payroll, org structure, performance, and workload"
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

      {tab === 'profiles' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Staff Member</h2>
            </div>
            <div className="grid-2">
              <label>
                Name
                <input
                  value={staffForm.name}
                  onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                  placeholder="Full name"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={staffForm.email}
                  onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                />
              </label>
              <label>
                Phone
                <input
                  value={staffForm.phone}
                  onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                />
              </label>
              <label>
                Role
                <select
                  value={staffForm.role}
                  onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                >
                  <option value="teacher">Teacher</option>
                  <option value="staff">Staff</option>
                  <option value="nurse">Nurse</option>
                </select>
              </label>
              <label>
                Department
                <select
                  value={staffForm.departmentId}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, departmentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Designation
                <select
                  value={staffForm.designationId}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, designationId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {designations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Basic Salary
                <input
                  type="number"
                  value={staffForm.basicSalary}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, basicSalary: e.target.value })
                  }
                />
              </label>
              <label>
                Allowances
                <input
                  type="number"
                  value={staffForm.allowances}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, allowances: e.target.value })
                  }
                />
              </label>
              <label>
                Contract Type
                <select
                  value={staffForm.contractType}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, contractType: e.target.value })
                  }
                >
                  <option value="permanent">Permanent</option>
                  <option value="contract">Contract</option>
                  <option value="probation">Probation</option>
                </select>
              </label>
              <label>
                Contract Start
                <input
                  type="date"
                  value={staffForm.contractStart}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, contractStart: e.target.value })
                  }
                />
              </label>
              <label>
                Contract End
                <input
                  type="date"
                  value={staffForm.contractEnd}
                  onChange={(e) =>
                    setStaffForm({ ...staffForm, contractEnd: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!staffForm.name || !staffForm.email}
                onClick={() =>
                  run(async () => {
                    await api.createStaff({
                      ...staffForm,
                      basicSalary: Number(staffForm.basicSalary) || 0,
                      allowances: Number(staffForm.allowances) || 0,
                      contractEnd: staffForm.contractEnd || null,
                    });
                    setStaffForm({
                      name: '',
                      email: '',
                      phone: '',
                      role: 'teacher',
                      departmentId: departments[0]?.id || '',
                      designationId: designations[0]?.id || '',
                      basicSalary: '',
                      allowances: '',
                      contractType: 'permanent',
                      contractStart: '',
                      contractEnd: '',
                    });
                  }, 'Staff member created')
                }
              >
                Create Staff
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Staff Directory</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Salary</th>
                  <th>Contract</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((s) => (
                  <tr
                    key={s.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedStaffId(s.id)}
                  >
                    <td>
                      <strong>{s.name}</strong>
                      <div className="muted">
                        {s.employeeId} · {s.email}
                      </div>
                      {selectedStaffId === s.id && (
                        <div className="muted">selected</div>
                      )}
                    </td>
                    <td>{s.role}</td>
                    <td>{s.departmentName || '—'}</td>
                    <td>{s.designationTitle || '—'}</td>
                    <td>
                      {pkr(s.basicSalary)}
                      {s.allowances ? (
                        <div className="muted">+ {pkr(s.allowances)} all.</div>
                      ) : null}
                    </td>
                    <td>
                      {s.contractType}
                      <div className="muted">
                        {s.contractStart || '—'}
                        {s.contractEnd ? ` → ${s.contractEnd}` : ''}
                      </div>
                    </td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                  </tr>
                ))}
                {!staff.length && (
                  <tr>
                    <td colSpan={7}>
                      <EmptyState message="No staff profiles yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          {selectedStaff && (
            <section className="panel">
              <div className="panel-head">
                <h2>Documents — {selectedStaff.name}</h2>
                <select
                  value={selectedStaffId}
                  onChange={(e) => setSelectedStaffId(e.target.value)}
                >
                  {staff.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid-2">
                <label>
                  Document Name
                  <input
                    value={docForm.name}
                    onChange={(e) => setDocForm({ ...docForm, name: e.target.value })}
                    placeholder="Employment Contract"
                  />
                </label>
                <label>
                  Type
                  <select
                    value={docForm.type}
                    onChange={(e) => setDocForm({ ...docForm, type: e.target.value })}
                  >
                    <option value="PDF">PDF</option>
                    <option value="Image">Image</option>
                    <option value="DOC">DOC</option>
                  </select>
                </label>
              </div>
              <div className="page-actions" style={{ marginTop: '1rem' }}>
                <button
                  className="btn"
                  disabled={!docForm.name}
                  onClick={() =>
                    run(async () => {
                      await api.addStaffDocument(selectedStaffId, docForm);
                      setDocForm({ name: '', type: 'PDF' });
                    }, 'Document added')
                  }
                >
                  Add Document
                </button>
              </div>
              <table className="table" style={{ marginTop: '1rem' }}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Uploaded</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc.id}>
                      <td>{doc.name}</td>
                      <td>{doc.type}</td>
                      <td>{doc.uploadedAt}</td>
                    </tr>
                  ))}
                  {!documents.length && (
                    <tr>
                      <td colSpan={3}>
                        <EmptyState message="No documents for this staff member" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      {tab === 'attendance' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Mark Staff Attendance</h2>
            </div>
            <div className="grid-2">
              <label>
                Staff
                <select
                  value={attendanceForm.staffId}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, staffId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {staff.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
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
                Status
                <select
                  value={attendanceForm.status}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, status: e.target.value })
                  }
                >
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="half_day">Half Day</option>
                  <option value="leave">On Leave</option>
                </select>
              </label>
              <label>
                Check In
                <input
                  type="time"
                  value={attendanceForm.checkIn}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, checkIn: e.target.value })
                  }
                />
              </label>
              <label>
                Check Out
                <input
                  type="time"
                  value={attendanceForm.checkOut}
                  onChange={(e) =>
                    setAttendanceForm({ ...attendanceForm, checkOut: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!attendanceForm.staffId || !attendanceForm.date}
                onClick={() =>
                  run(
                    () => api.markStaffAttendance(attendanceForm),
                    'Attendance marked'
                  )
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
            <table className="table">
              <thead>
                <tr>
                  <th>Staff</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((a) => (
                  <tr key={a.id}>
                    <td>{a.staffName}</td>
                    <td>{a.date}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                    <td>{a.checkIn || '—'}</td>
                    <td>{a.checkOut || '—'}</td>
                  </tr>
                ))}
                {!attendance.length && (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState message="No attendance records yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'leaves' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Request Leave</h2>
            </div>
            <div className="grid-2">
              <label>
                Staff
                <select
                  value={leaveForm.staffId}
                  onChange={(e) => setLeaveForm({ ...leaveForm, staffId: e.target.value })}
                >
                  <option value="">Select</option>
                  {staff.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select
                  value={leaveForm.type}
                  onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })}
                >
                  <option value="casual">Casual</option>
                  <option value="sick">Sick</option>
                  <option value="annual">Annual</option>
                  <option value="emergency">Emergency</option>
                  <option value="unpaid">Unpaid</option>
                </select>
              </label>
              <label>
                Start Date
                <input
                  type="date"
                  value={leaveForm.startDate}
                  onChange={(e) =>
                    setLeaveForm({ ...leaveForm, startDate: e.target.value })
                  }
                />
              </label>
              <label>
                End Date
                <input
                  type="date"
                  value={leaveForm.endDate}
                  onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Reason
                <input
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={
                  !leaveForm.staffId || !leaveForm.startDate || !leaveForm.endDate
                }
                onClick={() =>
                  run(async () => {
                    await api.createLeave(leaveForm);
                    setLeaveForm({
                      staffId: '',
                      type: 'casual',
                      startDate: '',
                      endDate: '',
                      reason: '',
                    });
                  }, 'Leave request submitted')
                }
              >
                Submit Request
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Leave Requests</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Staff</th>
                  <th>Type</th>
                  <th>Dates</th>
                  <th>Days</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((l) => (
                  <tr key={l.id}>
                    <td>{l.staffName}</td>
                    <td>{l.type}</td>
                    <td>
                      {l.startDate} → {l.endDate}
                    </td>
                    <td>{l.days}</td>
                    <td>{l.reason || '—'}</td>
                    <td>
                      <StatusBadge status={l.status} />
                      {l.approvedByName && (
                        <div className="muted">by {l.approvedByName}</div>
                      )}
                    </td>
                    <td>
                      {l.status === 'pending' && (
                        <div className="filters">
                          <button
                            className="btn primary"
                            onClick={() =>
                              run(
                                () => api.approveLeave(l.id),
                                'Leave approved'
                              )
                            }
                          >
                            Approve
                          </button>
                          <button
                            className="btn"
                            onClick={() =>
                              run(() => api.rejectLeave(l.id), 'Leave rejected')
                            }
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {!leaves.length && (
                  <tr>
                    <td colSpan={7}>
                      <EmptyState message="No leave requests" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'payroll' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Generate Salary Slip</h2>
            </div>
            <div className="grid-2">
              <label>
                Staff
                <select
                  value={payrollForm.staffId}
                  onChange={(e) => {
                    const member = staff.find((s) => s.id === e.target.value);
                    setPayrollForm({
                      ...payrollForm,
                      staffId: e.target.value,
                      basicSalary: member ? String(member.basicSalary || '') : '',
                      allowances: member ? String(member.allowances || '') : '',
                    });
                  }}
                >
                  <option value="">Select</option>
                  {staff.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({pkr(s.basicSalary)})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Month
                <input
                  type="month"
                  value={payrollForm.month}
                  onChange={(e) =>
                    setPayrollForm({ ...payrollForm, month: e.target.value })
                  }
                />
              </label>
              <label>
                Basic Salary
                <input
                  type="number"
                  value={payrollForm.basicSalary}
                  onChange={(e) =>
                    setPayrollForm({ ...payrollForm, basicSalary: e.target.value })
                  }
                />
              </label>
              <label>
                Allowances
                <input
                  type="number"
                  value={payrollForm.allowances}
                  onChange={(e) =>
                    setPayrollForm({ ...payrollForm, allowances: e.target.value })
                  }
                />
              </label>
              <label>
                Deductions
                <input
                  type="number"
                  value={payrollForm.deductions}
                  onChange={(e) =>
                    setPayrollForm({ ...payrollForm, deductions: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!payrollForm.staffId || !payrollForm.month}
                onClick={() =>
                  run(async () => {
                    await api.createPayroll({
                      staffId: payrollForm.staffId,
                      month: payrollForm.month,
                      basicSalary: payrollForm.basicSalary
                        ? Number(payrollForm.basicSalary)
                        : undefined,
                      allowances: payrollForm.allowances
                        ? Number(payrollForm.allowances)
                        : undefined,
                      deductions: Number(payrollForm.deductions) || 0,
                    });
                    setPayrollForm({
                      staffId: '',
                      month: new Date().toISOString().slice(0, 7),
                      basicSalary: '',
                      allowances: '',
                      deductions: '',
                    });
                  }, 'Salary slip generated')
                }
              >
                Generate Slip
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Salary Slips</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Slip #</th>
                  <th>Staff</th>
                  <th>Month</th>
                  <th>Basic</th>
                  <th>Allowances</th>
                  <th>Deductions</th>
                  <th>Net</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {payroll.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.slipNumber}</strong>
                    </td>
                    <td>
                      {p.staffName}
                      <div className="muted">{p.employeeId}</div>
                    </td>
                    <td>{p.month}</td>
                    <td>{pkr(p.basicSalary)}</td>
                    <td>{pkr(p.allowances)}</td>
                    <td>{pkr(p.deductions)}</td>
                    <td>
                      <strong>{pkr(p.netSalary)}</strong>
                    </td>
                    <td>
                      <StatusBadge status={p.status} />
                      {p.paidAt && (
                        <div className="muted">
                          {new Date(p.paidAt).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td>
                      {p.status !== 'paid' && (
                        <button
                          className="btn primary"
                          onClick={() =>
                            run(() => api.payPayroll(p.id), 'Marked as paid')
                          }
                        >
                          Mark Paid
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {!payroll.length && (
                  <tr>
                    <td colSpan={9}>
                      <EmptyState message="No payroll records yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'org' && (
        <>
          <div className="split">
            <section className="panel">
              <div className="panel-head">
                <h2>Add Department</h2>
              </div>
              <div className="grid-2">
                <label>
                  Name
                  <input
                    value={deptForm.name}
                    onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                  />
                </label>
                <label>
                  Code
                  <input
                    value={deptForm.code}
                    onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })}
                    placeholder="Auto if blank"
                  />
                </label>
                <label style={{ gridColumn: '1 / -1' }}>
                  Head
                  <select
                    value={deptForm.headId}
                    onChange={(e) => setDeptForm({ ...deptForm, headId: e.target.value })}
                  >
                    <option value="">None</option>
                    {staff.map((s) => (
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
                  disabled={!deptForm.name}
                  onClick={() =>
                    run(async () => {
                      await api.createDepartment({
                        name: deptForm.name,
                        code: deptForm.code || undefined,
                        headId: deptForm.headId || null,
                      });
                      setDeptForm({ name: '', code: '', headId: '' });
                    }, 'Department created')
                  }
                >
                  Create Department
                </button>
              </div>
            </section>

            <section className="panel">
              <div className="panel-head">
                <h2>Add Designation</h2>
              </div>
              <div className="grid-2">
                <label>
                  Title
                  <input
                    value={desigForm.title}
                    onChange={(e) =>
                      setDesigForm({ ...desigForm, title: e.target.value })
                    }
                  />
                </label>
                <label>
                  Level
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={desigForm.level}
                    onChange={(e) =>
                      setDesigForm({ ...desigForm, level: e.target.value })
                    }
                  />
                </label>
              </div>
              <div className="page-actions" style={{ marginTop: '1rem' }}>
                <button
                  className="btn primary"
                  disabled={!desigForm.title}
                  onClick={() =>
                    run(async () => {
                      await api.createDesignation({
                        title: desigForm.title,
                        level: Number(desigForm.level) || 1,
                      });
                      setDesigForm({ title: '', level: 2 });
                    }, 'Designation created')
                  }
                >
                  Create Designation
                </button>
              </div>
            </section>
          </div>

          <section className="panel">
            <div className="panel-head">
              <h2>Departments</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Head</th>
                  <th>Staff</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((d) => (
                  <tr key={d.id}>
                    <td>{d.name}</td>
                    <td>{d.code}</td>
                    <td>{d.headName || '—'}</td>
                    <td>{d.staffCount ?? 0}</td>
                  </tr>
                ))}
                {!departments.length && (
                  <tr>
                    <td colSpan={4}>
                      <EmptyState message="No departments" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Designations</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Level</th>
                </tr>
              </thead>
              <tbody>
                {designations.map((d) => (
                  <tr key={d.id}>
                    <td>{d.title}</td>
                    <td>{d.level}</td>
                  </tr>
                ))}
                {!designations.length && (
                  <tr>
                    <td colSpan={2}>
                      <EmptyState message="No designations" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'performance' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Add Performance Review</h2>
            </div>
            <div className="grid-2">
              <label>
                Staff
                <select
                  value={perfForm.staffId}
                  onChange={(e) => setPerfForm({ ...perfForm, staffId: e.target.value })}
                >
                  <option value="">Select</option>
                  {staff.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Session
                <select
                  value={perfForm.sessionId}
                  onChange={(e) =>
                    setPerfForm({ ...perfForm, sessionId: e.target.value })
                  }
                >
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                  {!sessions.length && <option value="">Default session</option>}
                </select>
              </label>
              <label>
                Overall Rating
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={perfForm.rating}
                  onChange={(e) => setPerfForm({ ...perfForm, rating: e.target.value })}
                />
              </label>
              <label>
                Punctuality
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={perfForm.punctuality}
                  onChange={(e) =>
                    setPerfForm({ ...perfForm, punctuality: e.target.value })
                  }
                />
              </label>
              <label>
                Teaching Quality
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={perfForm.teachingQuality}
                  onChange={(e) =>
                    setPerfForm({ ...perfForm, teachingQuality: e.target.value })
                  }
                />
              </label>
              <label>
                Student Feedback
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={perfForm.studentFeedback}
                  onChange={(e) =>
                    setPerfForm({ ...perfForm, studentFeedback: e.target.value })
                  }
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Remarks
                <input
                  value={perfForm.remarks}
                  onChange={(e) => setPerfForm({ ...perfForm, remarks: e.target.value })}
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!perfForm.staffId || perfForm.rating === ''}
                onClick={() =>
                  run(async () => {
                    await api.createPerformance({
                      staffId: perfForm.staffId,
                      sessionId: perfForm.sessionId || undefined,
                      rating: Number(perfForm.rating),
                      punctuality: Number(perfForm.punctuality),
                      teachingQuality: Number(perfForm.teachingQuality),
                      studentFeedback: Number(perfForm.studentFeedback),
                      remarks: perfForm.remarks,
                    });
                    setPerfForm((f) => ({
                      ...f,
                      staffId: '',
                      rating: '4',
                      punctuality: '4',
                      teachingQuality: '4',
                      studentFeedback: '4',
                      remarks: '',
                    }));
                  }, 'Performance review saved')
                }
              >
                Save Review
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Performance Reviews</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Staff</th>
                  <th>Session</th>
                  <th>Rating</th>
                  <th>Punctuality</th>
                  <th>Teaching</th>
                  <th>Feedback</th>
                  <th>Remarks</th>
                  <th>Reviewed</th>
                </tr>
              </thead>
              <tbody>
                {performance.map((p) => (
                  <tr key={p.id}>
                    <td>{p.staffName}</td>
                    <td>{p.sessionName || '—'}</td>
                    <td>
                      <strong>{p.rating}</strong>
                    </td>
                    <td>{p.punctuality}</td>
                    <td>{p.teachingQuality}</td>
                    <td>{p.studentFeedback}</td>
                    <td>{p.remarks || '—'}</td>
                    <td>
                      {p.reviewedAt}
                      {p.reviewedByName && (
                        <div className="muted">by {p.reviewedByName}</div>
                      )}
                    </td>
                  </tr>
                ))}
                {!performance.length && (
                  <tr>
                    <td colSpan={8}>
                      <EmptyState message="No performance reviews yet" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'workload' && (
        <section className="panel">
          <div className="panel-head">
            <h2>Teacher Workload</h2>
            <select
              value={workloadStaffId}
              onChange={(e) => setWorkloadStaffId(e.target.value)}
            >
              <option value="">Select staff</option>
              {staff.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.role})
                </option>
              ))}
            </select>
          </div>

          {workload && (
            <>
              <div className="stat-grid">
                <div className="stat">
                  <span className="stat-label">Staff</span>
                  <strong className="stat-value" style={{ fontSize: '1.1rem' }}>
                    {workload.staff?.name}
                  </strong>
                </div>
                <div className="stat">
                  <span className="stat-label">Department</span>
                  <strong className="stat-value" style={{ fontSize: '1rem' }}>
                    {workload.staff?.departmentName || '—'}
                  </strong>
                </div>
                <div className="stat">
                  <span className="stat-label">Classes</span>
                  <strong className="stat-value">{workload.totalClasses}</strong>
                </div>
                <div className="stat">
                  <span className="stat-label">Subject Assignments</span>
                  <strong className="stat-value">{workload.totalSubjects}</strong>
                </div>
              </div>

              <table className="table" style={{ marginTop: '1rem' }}>
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Subject</th>
                    <th>Sections</th>
                  </tr>
                </thead>
                <tbody>
                  {(workload.assignments || []).map((a, idx) => (
                    <tr key={`${a.classId}-${a.subjectId}-${idx}`}>
                      <td>{a.className}</td>
                      <td>{a.subjectName}</td>
                      <td>{a.sections}</td>
                    </tr>
                  ))}
                  {!workload.assignments?.length && (
                    <tr>
                      <td colSpan={3}>
                        <EmptyState message="No teaching assignments for this staff member" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </>
          )}

          {!workloadStaffId && (
            <EmptyState message="Select a staff member to view workload" />
          )}
        </section>
      )}
    </div>
  );
}
