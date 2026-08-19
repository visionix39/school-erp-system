import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const adminLinks = [
  { to: '/app', label: 'Dashboard', end: true },
  { to: '/app/admissions', label: 'Admissions' },
  { to: '/app/admissions/new', label: 'New Application' },
  { to: '/app/classes', label: 'Classes & Sections' },
  { to: '/app/students', label: 'Student Profiles' },
  { to: '/app/promotion', label: 'Academic Promotion' },
  { to: '/app/examinations', label: 'Examinations' },
  { to: '/app/finance', label: 'Finance & Fees' },
  { to: '/app/hr', label: 'HR & Staff' },
  { to: '/app/transport', label: 'Transport' },
  { to: '/app/health', label: 'Health & Safety' },
  { to: '/app/administration', label: 'Administration' },
];

const teacherLinks = [
  { to: '/app', label: 'Dashboard', end: true },
  { to: '/app/classes', label: 'My Classes' },
  { to: '/app/students', label: 'Students' },
  { to: '/app/examinations', label: 'Examinations' },
];

function ProtectedLayout() {
  const { user, loading, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <div className="auth-boot">Loading your workspace…</div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const links = isAdmin ? adminLinks : teacherLinks;
  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  async function handleLogout() {
    await logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">GSE</div>
          <div>
            <div className="brand-name">Grandview School ERP</div>
            <div className="brand-tag">
              {isAdmin ? 'Campus Admin' : 'Teacher Workspace'}
            </div>
          </div>
        </div>

        <nav className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="user-avatar" aria-hidden="true">
            {initials || 'U'}
          </div>
          <div className="user-meta">
            <strong>{user.name}</strong>
            <span className={`user-role-badge role-${user.role}`}>
              {user.role === 'admin' ? 'Administrator' : 'Teacher'}
            </span>
          </div>
          <button type="button" className="btn small logout-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </aside>
      <main className="main">
        <div className="main-topbar">
          <div>
            <p className="main-greeting">
              Welcome back, {user.name.split(' ')[0]}
            </p>
            <p className="main-greeting-sub">
              {isAdmin
                ? 'Campus operations overview'
                : 'Your teaching tools for today'}
            </p>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
}

export default ProtectedLayout;
