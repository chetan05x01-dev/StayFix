import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Student sidebar - SIMPLE gold-brown (pehle wala classic design)
function StudentSidebarLayout({ children, title, welcomeName }) {
  const [open, setOpen] = useState(false);
  const { logoutStudent } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutStudent();
    navigate('/login');
  };

  const linkClass = ({ isActive }) => `student-link ${isActive ? 'active' : ''}`;

  return (
    <div className="student-layout">
      <div className={`sidebar-overlay ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <nav className={`sidebar student-sidebar ${open ? 'show' : ''}`}>
        <button className="sidebar-close" onClick={() => setOpen(false)}><i className="bi bi-x-lg"></i></button>

        <div className="student-brand-simple">
          <span className="student-shield"><i className="bi bi-tools"></i></span>
          <span className="student-brand-text">StayFix <em>Student</em></span>
        </div>

        <div className="student-label">Menu</div>

        <NavLink to="/student" end className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-speedometer2"></i> Dashboard
        </NavLink>
        <NavLink to="/student/new" className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-plus-circle"></i> New Complaint
        </NavLink>
        <NavLink to="/my-complaints" className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-list-ul"></i> My Complaints
        </NavLink>
        <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-person"></i> Profile
        </NavLink>

        <button onClick={handleLogout} className="student-link student-logout-btn w-100 text-start bg-transparent border-0">
          <i className="bi bi-box-arrow-left"></i> Logout
        </button>
      </nav>

      <div className="main-content">
        <div className="topbar">
          <div className="topbar-left">
            <button className="sidebar-toggle" onClick={() => setOpen(!open)}><i className="bi bi-list"></i></button>
            <h4 className="d-inline ms-2">{welcomeName ? `Welcome, ${welcomeName}` : title}</h4>
          </div>
          <span className="topbar-date"><i className="bi bi-calendar3 me-1"></i> {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

export default StudentSidebarLayout;
