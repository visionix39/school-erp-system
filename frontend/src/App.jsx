import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import Layout from './components/Layout';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Admissions from './pages/Admissions';
import NewAdmission from './pages/NewAdmission';
import AdmissionDetail from './pages/AdmissionDetail';
import Classes from './pages/Classes';
import Students from './pages/Students';
import StudentDetail from './pages/StudentDetail';
import Promotion from './pages/Promotion';
import Examinations from './pages/Examinations';
import Finance from './pages/Finance';
import HR from './pages/HR';
import Transport from './pages/Transport';
import Health from './pages/Health';
import Administration from './pages/Administration';
import { useAuth } from './auth/AuthContext';

function AdminOnly({ children }) {
  const { isAdmin, loading } = useAuth();
  if (loading) return null;
  if (!isAdmin) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login/:role" element={<Login />} />
          <Route path="/signup/:role" element={<Signup />} />

          <Route path="/app" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="classes" element={<Classes />} />
            <Route path="students" element={<Students />} />
            <Route path="students/:id" element={<StudentDetail />} />
            <Route path="examinations" element={<Examinations />} />

            <Route
              path="admissions"
              element={
                <AdminOnly>
                  <Admissions />
                </AdminOnly>
              }
            />
            <Route
              path="admissions/new"
              element={
                <AdminOnly>
                  <NewAdmission />
                </AdminOnly>
              }
            />
            <Route
              path="admissions/:id"
              element={
                <AdminOnly>
                  <AdmissionDetail />
                </AdminOnly>
              }
            />
            <Route
              path="promotion"
              element={
                <AdminOnly>
                  <Promotion />
                </AdminOnly>
              }
            />
            <Route
              path="finance"
              element={
                <AdminOnly>
                  <Finance />
                </AdminOnly>
              }
            />
            <Route
              path="hr"
              element={
                <AdminOnly>
                  <HR />
                </AdminOnly>
              }
            />
            <Route
              path="transport"
              element={
                <AdminOnly>
                  <Transport />
                </AdminOnly>
              }
            />
            <Route
              path="health"
              element={
                <AdminOnly>
                  <Health />
                </AdminOnly>
              }
            />
            <Route
              path="administration"
              element={
                <AdminOnly>
                  <Administration />
                </AdminOnly>
              }
            />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
