import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { ErrorState, PageHeader } from '../components/ui';

const empty = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: 'Male',
  email: '',
  phone: '',
  address: '',
  appliedClassId: '',
  parentGuardian: {
    name: '',
    relation: 'Father',
    phone: '',
    email: '',
    occupation: '',
  },
  previousSchool: {
    name: '',
    lastClass: '',
    yearFrom: '',
    yearTo: '',
    remarks: '',
  },
};

export default function AdmissionForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getClasses().then(setClasses).catch((e) => setError(e.message));
  }, []);

  const set = (path, value) => {
    setForm((prev) => {
      const next = structuredClone(prev);
      const parts = path.split('.');
      let cur = next;
      for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
      cur[parts[parts.length - 1]] = value;
      return next;
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const created = await api.createApplication(form);
      navigate(`/app/admissions/${created.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Online Admission Form"
        subtitle="Submit a new student application"
        actions={
          <Link className="btn" to="/app/admissions">
            Back to list
          </Link>
        }
      />

      {error && <ErrorState message={error} />}

      <form className="form panel" onSubmit={submit}>
        <h2>Student Details</h2>
        <div className="grid-2">
          <label>
            First Name
            <input required value={form.firstName} onChange={(e) => set('firstName', e.target.value)} />
          </label>
          <label>
            Last Name
            <input required value={form.lastName} onChange={(e) => set('lastName', e.target.value)} />
          </label>
          <label>
            Date of Birth
            <input
              type="date"
              required
              value={form.dateOfBirth}
              onChange={(e) => set('dateOfBirth', e.target.value)}
            />
          </label>
          <label>
            Gender
            <select value={form.gender} onChange={(e) => set('gender', e.target.value)}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
          </label>
          <label>
            Phone
            <input value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </label>
          <label className="full">
            Address
            <input value={form.address} onChange={(e) => set('address', e.target.value)} />
          </label>
          <label>
            Applied Class
            <select
              required
              value={form.appliedClassId}
              onChange={(e) => set('appliedClassId', e.target.value)}
            >
              <option value="">Select class</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <h2>Parent / Guardian</h2>
        <div className="grid-2">
          <label>
            Name
            <input
              required
              value={form.parentGuardian.name}
              onChange={(e) => set('parentGuardian.name', e.target.value)}
            />
          </label>
          <label>
            Relation
            <select
              value={form.parentGuardian.relation}
              onChange={(e) => set('parentGuardian.relation', e.target.value)}
            >
              <option>Father</option>
              <option>Mother</option>
              <option>Guardian</option>
            </select>
          </label>
          <label>
            Phone
            <input
              value={form.parentGuardian.phone}
              onChange={(e) => set('parentGuardian.phone', e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              value={form.parentGuardian.email}
              onChange={(e) => set('parentGuardian.email', e.target.value)}
            />
          </label>
          <label>
            Occupation
            <input
              value={form.parentGuardian.occupation}
              onChange={(e) => set('parentGuardian.occupation', e.target.value)}
            />
          </label>
        </div>

        <h2>Previous School Records</h2>
        <div className="grid-2">
          <label>
            School Name
            <input
              value={form.previousSchool.name}
              onChange={(e) => set('previousSchool.name', e.target.value)}
            />
          </label>
          <label>
            Last Class
            <input
              value={form.previousSchool.lastClass}
              onChange={(e) => set('previousSchool.lastClass', e.target.value)}
            />
          </label>
          <label>
            Year From
            <input
              value={form.previousSchool.yearFrom}
              onChange={(e) => set('previousSchool.yearFrom', e.target.value)}
            />
          </label>
          <label>
            Year To
            <input
              value={form.previousSchool.yearTo}
              onChange={(e) => set('previousSchool.yearTo', e.target.value)}
            />
          </label>
          <label className="full">
            Remarks
            <textarea
              rows={3}
              value={form.previousSchool.remarks}
              onChange={(e) => set('previousSchool.remarks', e.target.value)}
            />
          </label>
        </div>

        <div className="form-actions">
          <button className="btn primary" type="submit" disabled={saving}>
            {saving ? 'Submitting…' : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
}
