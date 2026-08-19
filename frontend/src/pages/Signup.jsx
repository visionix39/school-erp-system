import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const ROLE_COPY = {
  admin: {
    title: 'Create admin account',
    subtitle: 'Register a campus administrator with an official invite code.',
    accent: 'admin',
  },
  teacher: {
    title: 'Create teacher account',
    subtitle: 'Join the teaching portal to manage classes, students, and exams.',
    accent: 'teacher',
  },
};

export default function Signup() {
  const { role: roleParam } = useParams();
  const role = roleParam === 'teacher' ? 'teacher' : roleParam === 'admin' ? 'admin' : null;
  const { signup, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    inviteCode: '',
    subjectSpecialty: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!role) return <Navigate to="/" replace />;
  if (loading) return <div className="auth-boot">Preparing campus portal…</div>;
  if (isAuthenticated) return <Navigate to="/app" replace />;

  const copy = ROLE_COPY[role];

  function update(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        role,
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      };
      if (role === 'admin') payload.inviteCode = form.inviteCode;
      if (role === 'teacher') payload.subjectSpecialty = form.subjectSpecialty;

      await signup(payload);
      navigate('/app', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={`auth-shell auth-form-shell auth-${copy.accent}`}>
      <div className="auth-atmosphere" aria-hidden="true">
        <div className="auth-orb auth-orb-a" />
        <div className="auth-orb auth-orb-b" />
        <div className="auth-grid" />
      </div>

      <header className="auth-top">
        <Link to="/" className="brand brand-light">
          <div className="brand-mark">GSE</div>
          <div>
            <div className="brand-name">Grandview School ERP</div>
            <div className="brand-tag">
              {role === 'admin' ? 'Admin Portal' : 'Teacher Portal'}
            </div>
          </div>
        </Link>
        <Link to={`/signup/${role === 'admin' ? 'teacher' : 'admin'}`} className="auth-switch">
          Switch to {role === 'admin' ? 'Teacher' : 'Admin'} signup
        </Link>
      </header>

      <main className="auth-panel-wrap animate-rise">
        <section className={`auth-panel role-${role} auth-panel-wide`}>
          <div className="auth-panel-head">
            <span className={`role-pill role-pill-${role}`}>
              {role === 'admin' ? 'Administration' : 'Teaching staff'}
            </span>
            <h1>{copy.title}</h1>
            <p>{copy.subtitle}</p>
          </div>

          <form className="auth-form auth-form-grid" onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                value={form.name}
                onChange={update('name')}
                placeholder={role === 'admin' ? 'Campus Administrator' : 'Ms. Ayesha Khan'}
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                placeholder={role === 'admin' ? 'you@school.edu' : 'teacher@school.edu'}
                required
              />
            </label>
            <label>
              Phone
              <input
                value={form.phone}
                onChange={update('phone')}
                placeholder="+92-300-0000000"
              />
            </label>

            {role === 'admin' ? (
              <label>
                Admin invite code
                <input
                  value={form.inviteCode}
                  onChange={update('inviteCode')}
                  placeholder="CAMPUS-ADMIN"
                  required
                />
              </label>
            ) : (
              <label>
                Subject specialty
                <input
                  value={form.subjectSpecialty}
                  onChange={update('subjectSpecialty')}
                  placeholder="Mathematics, English…"
                />
              </label>
            )}

            <label>
              Password
              <input
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={update('password')}
                placeholder="At least 6 characters"
                required
                minLength={6}
              />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={update('confirmPassword')}
                placeholder="Repeat password"
                required
                minLength={6}
              />
            </label>

            {error && <div className="auth-error full">{error}</div>}

            <button
              type="submit"
              className="btn primary auth-submit full"
              disabled={submitting}
            >
              {submitting
                ? 'Creating account…'
                : `Create ${role === 'admin' ? 'admin' : 'teacher'} account`}
            </button>
          </form>

          {role === 'admin' && (
            <p className="auth-footnote">
              Invite code for demo: <code>CAMPUS-ADMIN</code>
            </p>
          )}

          <p className="auth-alt">
            Already registered? <Link to={`/login/${role}`}>Sign in</Link>
          </p>
        </section>
      </main>
    </div>
  );
}
