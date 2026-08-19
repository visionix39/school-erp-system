import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Welcome() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="auth-boot">Preparing campus portal…</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="auth-shell">
      <div className="auth-atmosphere" aria-hidden="true">
        <div className="auth-orb auth-orb-a" />
        <div className="auth-orb auth-orb-b" />
        <div className="auth-grid" />
      </div>

      <header className="auth-top">
        <div className="brand brand-light">
          <div className="brand-mark">GSE</div>
          <div>
            <div className="brand-name">Grandview School ERP</div>
            <div className="brand-tag">Campus Operations</div>
          </div>
        </div>
      </header>

      <main className="welcome-hero">
        <div className="welcome-copy animate-rise">
          <p className="welcome-kicker">One campus. Two secure doorways.</p>
          <h1 className="welcome-brand">Grandview School ERP</h1>
          <p className="welcome-lead">
            Sign in through the portal that matches your role — campus administration
            or classroom teaching.
          </p>
        </div>

        <div className="portal-chooser animate-rise-delay">
          <Link to="/login/admin" className="portal-card portal-admin">
            <span className="portal-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 20V10l8-5 8 5v10" />
                <path d="M9 20v-6h6v6" />
              </svg>
            </span>
            <span className="portal-role">Admin Portal</span>
            <span className="portal-desc">
              Admissions, finance, HR, transport, and campus-wide control.
            </span>
            <span className="portal-cta">Continue as Admin →</span>
          </Link>

          <Link to="/login/teacher" className="portal-card portal-teacher">
            <span className="portal-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 19V7l8-3 8 3v12" />
                <path d="M12 4v16" />
                <path d="M8 11h2M8 14h2M14 11h2M14 14h2" />
              </svg>
            </span>
            <span className="portal-role">Teacher Portal</span>
            <span className="portal-desc">
              Classes, students, exams, marks, and day-to-day teaching tools.
            </span>
            <span className="portal-cta">Continue as Teacher →</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
