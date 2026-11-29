import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Role-wise alag session check: Student -> stayfix_student, Admin -> stayfix_admin
function RoleProtectedRoute({ children, allowedRole }) {
  const { studentUser, adminUser } = useAuth();
  const role = (allowedRole || '').toLowerCase();

  if (role === 'admin') {
    if (!adminUser || (adminUser.role || '').toLowerCase() !== 'admin') {
      return <Navigate to="/admin/login" replace />;
    }
    return children;
  }

  // Default: Student session
  if (!studentUser || (studentUser.role || '').toLowerCase() !== 'student') {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default RoleProtectedRoute;
