import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { EmptyState, ErrorState, Loading, PageHeader, StatusBadge } from '../components/ui';

const TABS = [
  ['profiles', 'Medical Profiles'],
  ['vaccinations', 'Vaccinations'],
  ['clinic', 'Clinic Visits'],
  ['incidents', 'Incidents'],
];

function contactsSummary(contacts) {
  if (!contacts?.length) return '—';
  return contacts
    .map((c) => `${c.name} (${c.relation})${c.phone ? `: ${c.phone}` : ''}`)
    .join(' · ');
}

export default function Health() {
  const [tab, setTab] = useState('profiles');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [profiles, setProfiles] = useState([]);
  const [vaccinations, setVaccinations] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [clinicVisits, setClinicVisits] = useState([]);
  const [students, setStudents] = useState([]);

  const [selectedProfileId, setSelectedProfileId] = useState('');
  const [selectedProfile, setSelectedProfile] = useState(null);

  const [editForm, setEditForm] = useState({
    allergies: '',
    bloodGroup: '',
    conditions: '',
    medications: '',
    doctorName: '',
    doctorPhone: '',
  });

  const [vaccinationForm, setVaccinationForm] = useState({
    studentId: '',
    vaccine: '',
    dose: '1st',
    date: '',
    administeredBy: 'School Nurse',
    notes: '',
  });

  const [clinicForm, setClinicForm] = useState({
    studentId: '',
    date: '',
    time: '',
    chiefComplaint: '',
    diagnosis: '',
    treatment: '',
    disposition: 'Returned to class',
  });

  const [incidentForm, setIncidentForm] = useState({
    studentId: '',
    type: 'injury',
    severity: 'minor',
    date: '',
    time: '',
    description: '',
    actionTaken: '',
    followUp: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const [prof, vac, inc, visits, stu] = await Promise.all([
        api.getHealthProfiles(),
        api.getVaccinations(),
        api.getMedicalIncidents(),
        api.getClinicVisits(),
        api.getStudents({ status: 'active' }),
      ]);
      setProfiles(prof);
      setVaccinations(vac);
      setIncidents(inc);
      setClinicVisits(visits);
      setStudents(stu);
      if (!selectedProfileId && prof[0]) setSelectedProfileId(prof[0].studentId);
      if (!vaccinationForm.studentId && stu[0]) {
        setVaccinationForm((f) => ({ ...f, studentId: stu[0].id }));
      }
      if (!clinicForm.studentId && stu[0]) {
        setClinicForm((f) => ({ ...f, studentId: stu[0].id }));
      }
      if (!incidentForm.studentId && stu[0]) {
        setIncidentForm((f) => ({ ...f, studentId: stu[0].id }));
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
    if (!selectedProfileId) {
      setSelectedProfile(null);
      return;
    }
    api
      .getHealthProfile(selectedProfileId)
      .then((p) => {
        setSelectedProfile(p);
        setEditForm({
          allergies: p.allergies || '',
          bloodGroup: p.bloodGroup || '',
          conditions: p.conditions || '',
          medications: p.medications || '',
          doctorName: p.doctorName || '',
          doctorPhone: p.doctorPhone || '',
        });
      })
      .catch((e) => {
        setSelectedProfile(null);
        setError(e.message);
      });
  }, [selectedProfileId]);

  const run = async (fn, successMsg) => {
    setError('');
    setMessage('');
    try {
      await fn();
      if (successMsg) setMessage(successMsg);
      await load();
      if (selectedProfileId) {
        const p = await api.getHealthProfile(selectedProfileId);
        setSelectedProfile(p);
        setEditForm({
          allergies: p.allergies || '',
          bloodGroup: p.bloodGroup || '',
          conditions: p.conditions || '',
          medications: p.medications || '',
          doctorName: p.doctorName || '',
          doctorPhone: p.doctorPhone || '',
        });
      }
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading && !profiles.length) return <Loading />;

  return (
    <div>
      <PageHeader
        title="Health & Safety"
        subtitle="Medical profiles, vaccinations, clinic visits, and incident records"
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
              <h2>Student Medical Profiles</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Blood Group</th>
                  <th>Allergies</th>
                  <th>Conditions</th>
                  <th>Emergency Contacts</th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((p) => (
                  <tr
                    key={p.studentId}
                    style={{
                      cursor: 'pointer',
                      background:
                        selectedProfileId === p.studentId
                          ? 'var(--surface-muted, rgba(0,0,0,0.04))'
                          : undefined,
                    }}
                    onClick={() => setSelectedProfileId(p.studentId)}
                  >
                    <td>
                      <button
                        className="linkish"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--brand)',
                          cursor: 'pointer',
                          padding: 0,
                          font: 'inherit',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProfileId(p.studentId);
                        }}
                      >
                        {p.name}
                      </button>
                      <div className="muted">{p.studentCode}</div>
                    </td>
                    <td>
                      {p.className}
                      {p.sectionName ? ` · ${p.sectionName}` : ''}
                    </td>
                    <td>{p.bloodGroup || '—'}</td>
                    <td>{p.allergies || '—'}</td>
                    <td>{p.conditions || '—'}</td>
                    <td>{contactsSummary(p.emergencyContacts)}</td>
                  </tr>
                ))}
                {!profiles.length && (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState message="No medical profiles found" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>

          {selectedProfile && (
            <>
              <section className="panel">
                <div className="panel-head">
                  <h2>
                    Edit Profile — {selectedProfile.name}
                    <span className="muted" style={{ fontWeight: 400, marginLeft: '0.5rem' }}>
                      {selectedProfile.className}
                      {selectedProfile.sectionName
                        ? ` · ${selectedProfile.sectionName}`
                        : ''}
                    </span>
                  </h2>
                </div>
                <div className="grid-2">
                  <label>
                    Blood Group
                    <input
                      value={editForm.bloodGroup}
                      onChange={(e) =>
                        setEditForm({ ...editForm, bloodGroup: e.target.value })
                      }
                      placeholder="e.g. B+"
                    />
                  </label>
                  <label>
                    Allergies
                    <input
                      value={editForm.allergies}
                      onChange={(e) =>
                        setEditForm({ ...editForm, allergies: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Conditions
                    <input
                      value={editForm.conditions}
                      onChange={(e) =>
                        setEditForm({ ...editForm, conditions: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Medications
                    <input
                      value={editForm.medications}
                      onChange={(e) =>
                        setEditForm({ ...editForm, medications: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Doctor Name
                    <input
                      value={editForm.doctorName}
                      onChange={(e) =>
                        setEditForm({ ...editForm, doctorName: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Doctor Phone
                    <input
                      value={editForm.doctorPhone}
                      onChange={(e) =>
                        setEditForm({ ...editForm, doctorPhone: e.target.value })
                      }
                    />
                  </label>
                </div>
                <div className="page-actions" style={{ marginTop: '1rem' }}>
                  <button
                    className="btn primary"
                    onClick={() =>
                      run(
                        () =>
                          api.updateHealthProfile(selectedProfile.studentId, {
                            bloodGroup: editForm.bloodGroup,
                            allergies: editForm.allergies,
                            conditions: editForm.conditions,
                            medications: editForm.medications,
                            doctorName: editForm.doctorName,
                            doctorPhone: editForm.doctorPhone,
                          }),
                        'Medical profile updated'
                      )
                    }
                  >
                    Save Profile
                  </button>
                </div>
                <p className="muted" style={{ marginTop: '0.75rem' }}>
                  Emergency contacts: {contactsSummary(selectedProfile.emergencyContacts)}
                </p>
              </section>

              <div className="split">
                <section className="panel">
                  <div className="panel-head">
                    <h2>Vaccinations</h2>
                  </div>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Vaccine</th>
                        <th>Dose</th>
                        <th>Date</th>
                        <th>By</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(selectedProfile.vaccinations || []).map((v) => (
                        <tr key={v.id}>
                          <td>{v.vaccine}</td>
                          <td>{v.dose}</td>
                          <td>{v.date}</td>
                          <td>{v.administeredBy}</td>
                        </tr>
                      ))}
                      {!selectedProfile.vaccinations?.length && (
                        <tr>
                          <td colSpan={4}>
                            <EmptyState message="No vaccinations on file" />
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <h2>Clinic Visits</h2>
                  </div>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Complaint</th>
                        <th>Treatment</th>
                        <th>Disposition</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(selectedProfile.clinicVisits || []).map((v) => (
                        <tr key={v.id}>
                          <td>
                            {v.date}
                            {v.time ? ` ${v.time}` : ''}
                          </td>
                          <td>{v.chiefComplaint}</td>
                          <td>{v.treatment || '—'}</td>
                          <td>{v.disposition || '—'}</td>
                        </tr>
                      ))}
                      {!selectedProfile.clinicVisits?.length && (
                        <tr>
                          <td colSpan={4}>
                            <EmptyState message="No clinic visits" />
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </section>
              </div>

              <section className="panel">
                <div className="panel-head">
                  <h2>Incidents</h2>
                </div>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Severity</th>
                      <th>Description</th>
                      <th>Action Taken</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedProfile.incidents || []).map((i) => (
                      <tr key={i.id}>
                        <td>
                          {i.date}
                          {i.time ? ` ${i.time}` : ''}
                        </td>
                        <td>{i.type}</td>
                        <td>
                          <StatusBadge status={i.severity} />
                        </td>
                        <td>{i.description}</td>
                        <td>{i.actionTaken || '—'}</td>
                      </tr>
                    ))}
                    {!selectedProfile.incidents?.length && (
                      <tr>
                        <td colSpan={5}>
                          <EmptyState message="No incidents recorded" />
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </section>
            </>
          )}
        </>
      )}

      {tab === 'vaccinations' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Record Vaccination</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={vaccinationForm.studentId}
                  onChange={(e) =>
                    setVaccinationForm({ ...vaccinationForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} ({s.className})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Vaccine
                <input
                  value={vaccinationForm.vaccine}
                  onChange={(e) =>
                    setVaccinationForm({ ...vaccinationForm, vaccine: e.target.value })
                  }
                  placeholder="e.g. MMR, Influenza"
                />
              </label>
              <label>
                Dose
                <select
                  value={vaccinationForm.dose}
                  onChange={(e) =>
                    setVaccinationForm({ ...vaccinationForm, dose: e.target.value })
                  }
                >
                  <option value="1st">1st</option>
                  <option value="2nd">2nd</option>
                  <option value="3rd">3rd</option>
                  <option value="Booster">Booster</option>
                  <option value="Annual">Annual</option>
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={vaccinationForm.date}
                  onChange={(e) =>
                    setVaccinationForm({ ...vaccinationForm, date: e.target.value })
                  }
                />
              </label>
              <label>
                Administered By
                <input
                  value={vaccinationForm.administeredBy}
                  onChange={(e) =>
                    setVaccinationForm({
                      ...vaccinationForm,
                      administeredBy: e.target.value,
                    })
                  }
                />
              </label>
              <label>
                Notes
                <input
                  value={vaccinationForm.notes}
                  onChange={(e) =>
                    setVaccinationForm({ ...vaccinationForm, notes: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!vaccinationForm.studentId || !vaccinationForm.vaccine}
                onClick={() =>
                  run(async () => {
                    await api.createVaccination({
                      ...vaccinationForm,
                      date:
                        vaccinationForm.date ||
                        new Date().toISOString().slice(0, 10),
                    });
                    setVaccinationForm({
                      studentId: students[0]?.id || '',
                      vaccine: '',
                      dose: '1st',
                      date: '',
                      administeredBy: 'School Nurse',
                      notes: '',
                    });
                  }, 'Vaccination recorded')
                }
              >
                Add Vaccination
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Vaccination Records</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Vaccine</th>
                  <th>Dose</th>
                  <th>Date</th>
                  <th>Administered By</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {vaccinations.map((v) => (
                  <tr key={v.id}>
                    <td>{v.studentName}</td>
                    <td>{v.vaccine}</td>
                    <td>{v.dose}</td>
                    <td>{v.date}</td>
                    <td>{v.administeredBy}</td>
                    <td>{v.notes || '—'}</td>
                  </tr>
                ))}
                {!vaccinations.length && (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState message="No vaccination records" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'clinic' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Log Clinic Visit</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={clinicForm.studentId}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} ({s.className})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={clinicForm.date}
                  onChange={(e) => setClinicForm({ ...clinicForm, date: e.target.value })}
                />
              </label>
              <label>
                Time
                <input
                  type="time"
                  value={clinicForm.time}
                  onChange={(e) => setClinicForm({ ...clinicForm, time: e.target.value })}
                />
              </label>
              <label>
                Chief Complaint
                <input
                  value={clinicForm.chiefComplaint}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, chiefComplaint: e.target.value })
                  }
                  placeholder="e.g. Headache, fever"
                />
              </label>
              <label>
                Diagnosis
                <input
                  value={clinicForm.diagnosis}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, diagnosis: e.target.value })
                  }
                />
              </label>
              <label>
                Treatment
                <input
                  value={clinicForm.treatment}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, treatment: e.target.value })
                  }
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Disposition
                <select
                  value={clinicForm.disposition}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, disposition: e.target.value })
                  }
                >
                  <option value="Returned to class">Returned to class</option>
                  <option value="Sent home">Sent home</option>
                  <option value="Referred to hospital">Referred to hospital</option>
                  <option value="Under observation">Under observation</option>
                </select>
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!clinicForm.studentId || !clinicForm.chiefComplaint}
                onClick={() =>
                  run(async () => {
                    await api.createClinicVisit({
                      ...clinicForm,
                      date: clinicForm.date || new Date().toISOString().slice(0, 10),
                      time: clinicForm.time || new Date().toISOString().slice(11, 16),
                    });
                    setClinicForm({
                      studentId: students[0]?.id || '',
                      date: '',
                      time: '',
                      chiefComplaint: '',
                      diagnosis: '',
                      treatment: '',
                      disposition: 'Returned to class',
                    });
                  }, 'Clinic visit logged')
                }
              >
                Add Visit
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Clinic Visits (Nurse Management)</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Date / Time</th>
                  <th>Complaint</th>
                  <th>Diagnosis</th>
                  <th>Treatment</th>
                  <th>Nurse</th>
                  <th>Disposition</th>
                </tr>
              </thead>
              <tbody>
                {clinicVisits.map((v) => (
                  <tr key={v.id}>
                    <td>{v.studentName}</td>
                    <td>
                      {v.date}
                      {v.time ? ` · ${v.time}` : ''}
                    </td>
                    <td>{v.chiefComplaint}</td>
                    <td>{v.diagnosis || '—'}</td>
                    <td>{v.treatment || '—'}</td>
                    <td>{v.nurseName || '—'}</td>
                    <td>{v.disposition || '—'}</td>
                  </tr>
                ))}
                {!clinicVisits.length && (
                  <tr>
                    <td colSpan={7}>
                      <EmptyState message="No clinic visits recorded" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        </>
      )}

      {tab === 'incidents' && (
        <>
          <section className="panel">
            <div className="panel-head">
              <h2>Report Medical Incident</h2>
            </div>
            <div className="grid-2">
              <label>
                Student
                <select
                  value={incidentForm.studentId}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, studentId: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} ({s.className})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select
                  value={incidentForm.type}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, type: e.target.value })
                  }
                >
                  <option value="injury">Injury</option>
                  <option value="accident">Accident</option>
                  <option value="asthma">Asthma</option>
                  <option value="allergic_reaction">Allergic Reaction</option>
                  <option value="illness">Illness</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label>
                Severity
                <select
                  value={incidentForm.severity}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, severity: e.target.value })
                  }
                >
                  <option value="minor">Minor</option>
                  <option value="mild">Mild</option>
                  <option value="moderate">Moderate</option>
                  <option value="severe">Severe</option>
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={incidentForm.date}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, date: e.target.value })
                  }
                />
              </label>
              <label>
                Time
                <input
                  type="time"
                  value={incidentForm.time}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, time: e.target.value })
                  }
                />
              </label>
              <label>
                Follow-up
                <input
                  value={incidentForm.followUp}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, followUp: e.target.value })
                  }
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Description
                <input
                  value={incidentForm.description}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, description: e.target.value })
                  }
                  placeholder="What happened"
                />
              </label>
              <label style={{ gridColumn: '1 / -1' }}>
                Action Taken
                <input
                  value={incidentForm.actionTaken}
                  onChange={(e) =>
                    setIncidentForm({ ...incidentForm, actionTaken: e.target.value })
                  }
                  placeholder="First aid, parent informed, etc."
                />
              </label>
            </div>
            <div className="page-actions" style={{ marginTop: '1rem' }}>
              <button
                className="btn primary"
                disabled={!incidentForm.studentId || !incidentForm.description}
                onClick={() =>
                  run(async () => {
                    await api.createMedicalIncident({
                      ...incidentForm,
                      date:
                        incidentForm.date || new Date().toISOString().slice(0, 10),
                      time:
                        incidentForm.time || new Date().toISOString().slice(11, 16),
                    });
                    setIncidentForm({
                      studentId: students[0]?.id || '',
                      type: 'injury',
                      severity: 'minor',
                      date: '',
                      time: '',
                      description: '',
                      actionTaken: '',
                      followUp: '',
                    });
                  }, 'Incident recorded')
                }
              >
                Create Incident
              </button>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Accident & Injury Records</h2>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Date / Time</th>
                  <th>Type</th>
                  <th>Severity</th>
                  <th>Description</th>
                  <th>Action Taken</th>
                  <th>Treated By</th>
                  <th>Follow-up</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((i) => (
                  <tr key={i.id}>
                    <td>{i.studentName}</td>
                    <td>
                      {i.date}
                      {i.time ? ` · ${i.time}` : ''}
                    </td>
                    <td>{i.type}</td>
                    <td>
                      <StatusBadge status={i.severity} />
                    </td>
                    <td>{i.description}</td>
                    <td>{i.actionTaken || '—'}</td>
                    <td>{i.treatedByName || '—'}</td>
                    <td>{i.followUp || '—'}</td>
                  </tr>
                ))}
                {!incidents.length && (
                  <tr>
                    <td colSpan={8}>
                      <EmptyState message="No medical incidents recorded" />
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
