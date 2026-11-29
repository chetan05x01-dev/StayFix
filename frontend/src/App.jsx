import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PublicNavbar from './components/layout/PublicNavbar';
import PublicFooter from './components/layout/PublicFooter';
import RoleProtectedRoute from './components/auth/RoleProtectedRoute';
// Public landing
import HomePage from './pages/public/HomePage';
// Auth (student)
import StudentLoginPage from './pages/auth/StudentLoginPage';
import StudentRegisterPage from './pages/auth/StudentRegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
// Student portal
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import StudentCreateComplaintPage from './pages/student/StudentCreateComplaintPage';
import StudentMyComplaintsPage from './pages/student/StudentMyComplaintsPage';
import StudentComplaintDetailsPage from './pages/student/StudentComplaintDetailsPage';
import StudentProfilePage from './pages/student/StudentProfilePage';
// Admin portal
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminAllComplaintsPage from './pages/admin/AdminAllComplaintsPage';
import AdminAllStudentsPage from './pages/admin/AdminAllStudentsPage';
import AdminUpdateComplaintPage from './pages/admin/AdminUpdateComplaintPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <Routes>
            {/* Auth pages - standalone, no navbar/footer */}
            <Route path="/login" element={<StudentLoginPage />} />
            <Route path="/register" element={<StudentRegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            {/* Admin routes - sidebar layout, no top navbar */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<RoleProtectedRoute allowedRole="Admin"><AdminDashboardPage /></RoleProtectedRoute>} />
            <Route path="/admin/complaints" element={<RoleProtectedRoute allowedRole="Admin"><AdminAllComplaintsPage /></RoleProtectedRoute>} />
            <Route path="/admin/complaints/:id" element={<RoleProtectedRoute allowedRole="Admin"><AdminUpdateComplaintPage /></RoleProtectedRoute>} />
            <Route path="/admin/students" element={<RoleProtectedRoute allowedRole="Admin"><AdminAllStudentsPage /></RoleProtectedRoute>} />
            {/* Student routes - PHP style sidebar layout, no top navbar (login ke baad dashboard) */}
            <Route path="/student" element={<RoleProtectedRoute allowedRole="Student"><StudentDashboardPage /></RoleProtectedRoute>} />
            <Route path="/student/new" element={<RoleProtectedRoute allowedRole="Student"><StudentCreateComplaintPage /></RoleProtectedRoute>} />
            <Route path="/my-complaints" element={<RoleProtectedRoute allowedRole="Student"><StudentMyComplaintsPage /></RoleProtectedRoute>} />
            <Route path="/complaint/:id" element={<RoleProtectedRoute allowedRole="Student"><StudentComplaintDetailsPage /></RoleProtectedRoute>} />
            <Route path="/profile" element={<RoleProtectedRoute allowedRole="Student"><StudentProfilePage /></RoleProtectedRoute>} />
            {/* Public landing with navbar/footer */}
            <Route path="/*" element={
              <>
                <PublicNavbar />
                <main className="flex-grow-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </main>
                <PublicFooter />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
