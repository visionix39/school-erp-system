import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const ROLE_COPY = {
  admin: {
    title: 'Admin sign in',
    subtitle: 'Access campus-wide operations, finance, HR, and administration.',
    accent: 'admin',
    //demo: 'admin@school.edu / admin123',
    fieldsNote: 'Use your campus admin email.',
  },
  teacher: {
    title: 'Teacher sign in',
    subtitle: 'Open your classroom tools — classes, students, and examinations.',
    accent: 'teacher',
    //demo: 'sarah.khan@school.edu / teacher123',
    fieldsNote: 'Use the email on your staff profile.',
  },
};

export default function Login() {
  const { role: roleParam } = useParams();
  const role = roleParam === 'teacher' ? 'teacher' : roleParam === 'admin' ? 'admin' : null;
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!role) return <Navigate to="/" replace />;
  if (loading) return <div className="auth-boot">Preparing campus portal…</div>;
  if (isAuthenticated) return <Navigate to="/app" replace />;

  const copy = ROLE_COPY[role];

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password, role });
      navigate('/app', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in.');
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
        <Link to={`/login/${role === 'admin' ? 'teacher' : 'admin'}`} className="auth-switch">
          Switch to {role === 'admin' ? 'Teacher' : 'Admin'}
        </Link>
      </header>

      <main className="auth-panel-wrap animate-rise">
        <section className={`auth-panel role-${role}`}>
          <div className="auth-panel-head">
            <span className={`role-pill role-pill-${role}`}>
              {role === 'admin' ? 'Administration' : 'Teaching staff'}
            </span>
            <h1>{copy.title}</h1>
            <p>{copy.subtitle}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email
              <input
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'admin' ? 'admin@school.edu' : 'teacher@school.edu'}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </label>

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="btn primary auth-submit" disabled={submitting}>
              {submitting ? 'Signing in…' : `Sign in as ${role === 'admin' ? 'Admin' : 'Teacher'}`}
            </button>
          </form>

          {/* <p className="auth-footnote">
            {copy.fieldsNote} Demo: <code>{copy.demo}</code>
          </p> */}

          <p className="auth-alt">
            New here?{' '}
            <Link to={`/signup/${role}`}>
              Create an {role === 'admin' ? 'admin' : 'teacher'} account
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
