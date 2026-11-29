import { useState, useEffect, useRef } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import backendApi from '../../services/backendApiClient';

// Admin sidebar (student se alag teal theme)
function AdminSidebarLayout({ children, title }) {
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notif, setNotif] = useState({ total: 0, newCount: 0, overdueCount: 0, pendingCount: 0, items: [] });
  const [alertStep, setAlertStep] = useState(null);
  const alertTriggeredRef = useRef(false);
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const notifRef = useRef(null);

  const fetchNotifs = () => {
    backendApi.get('/admin/notifications.php').then((r) => {
      setNotif(r.data);
      // Admin page kholte hi alert: pehle New, phir Pending
      if (!alertTriggeredRef.current) {
        alertTriggeredRef.current = true;
        if (r.data.newCount > 0) setAlertStep('new');
        else if (r.data.pendingCount > 0) setAlertStep('pending');
      }
    }).catch(() => {});
  };

  useEffect(() => {
    fetchNotifs();
    const t = setInterval(fetchNotifs, 30000);
    const onFocus = () => fetchNotifs();
    window.addEventListener('focus', onFocus);
    return () => { clearInterval(t); window.removeEventListener('focus', onFocus); };
  }, []);

  // Page change par refresh (admin ne complaint kholi to bell ka badge update ho)
  useEffect(() => { fetchNotifs(); }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onClick = (e) => { if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false); };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const linkClass = ({ isActive }) => `admin-link ${isActive ? 'active' : ''}`;

  const goComplaint = (id) => {
    setNotifOpen(false);
    navigate(`/admin/complaints/${id}`);
  };

  const notifType = (c) => (c.isOverdue ? 'Overdue' : c.isNew ? 'New' : 'Pending');

  // Dekhi hui complaints viewed mark karo -> wapas New/badge me na aayein
  const markComplaintsViewed = async () => {
    try {
      const r = await backendApi.post('/admin/mark-viewed.php', {});
      setNotif(r.data);
      return r.data;
    } catch {
      return null;
    }
  };

  // New alert khatam hone ke baad Pending alert dikhao
  const nextAfterNew = () => setAlertStep(notif.pendingCount > 0 ? 'pending' : null);
  const handleNewCancel = () => nextAfterNew();
  const handleNewCheck = async () => {
    await markComplaintsViewed();
    nextAfterNew();
    navigate('/admin/complaints?view=new');
  };
  const handlePendingCancel = () => setAlertStep(null);
  const handlePendingCheck = () => {
    setAlertStep(null);
    navigate('/admin/complaints?view=pending');
  };
  const handleViewAll = async () => {
    await markComplaintsViewed();
    setNotifOpen(false);
    navigate('/admin/complaints');
  };

  return (
    <div className="admin-layout">
      <div className={`sidebar-overlay ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <nav className={`sidebar admin-sidebar ${open ? 'show' : ''}`}>
        <button className="sidebar-close" onClick={() => setOpen(false)}><i className="bi bi-x-lg"></i></button>

        <div className="admin-brand-simple">
          <span className="admin-shield"><i className="bi bi-shield-lock-fill"></i></span>
          <span className="admin-brand-text">StayFix <em>Admin</em></span>
        </div>

        <div className="admin-label">Menu</div>

        <NavLink to="/admin" end className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-speedometer2"></i> Dashboard
        </NavLink>
        <NavLink to="/admin/complaints" className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-clipboard-data"></i> Manage Complaints
        </NavLink>
        <NavLink to="/admin/students" className={linkClass} onClick={() => setOpen(false)}>
          <i className="bi bi-people"></i> Manage Students
        </NavLink>

        <button onClick={handleLogout} className="admin-link admin-logout-btn w-100 text-start bg-transparent border-0">
          <i className="bi bi-box-arrow-left"></i> Logout
        </button>
      </nav>

      <div className="main-content">
        <div className="topbar">
          <div className="topbar-left">
            <button className="sidebar-toggle me-2" onClick={() => setOpen(!open)}><i className="bi bi-list"></i></button>
            <h4 className="d-inline fw-bold">{title}</h4>
          </div>
          <div className="topbar-right">
            <div className="notif-wrap" ref={notifRef}>
              <button
                className={`notif-bell ${notif.newCount > 0 ? 'has-unread' : ''}`}
                onClick={() => setNotifOpen((v) => !v)}
                title="Notifications"
                aria-label="Notifications"
              >
                <i className="bi bi-bell"></i>
                {notif.newCount > 0 && <span className="notif-badge">{notif.newCount > 9 ? '9+' : notif.newCount}</span>}
              </button>
              {notifOpen && (
                <div className="notif-panel">
                  <div className="notif-header">
                    <span className="fw-bold">Notifications</span>
                    {notif.total > 0 && (
                      <span className="notif-count-text">{notif.newCount} new · {notif.overdueCount} overdue{notif.pendingCount > 0 && ` · ${notif.pendingCount} pending`}</span>
                    )}
                  </div>
                  {notif.items.length === 0 ? (
                    <div className="notif-empty">No pending complaints. All caught up!</div>
                  ) : (
                    <ul className="notif-list">
                      {notif.items.map((c) => (
                        <li key={c._id} className="notif-item" onClick={() => goComplaint(c._id)}>
                          <span className={`notif-dot ${c.isOverdue ? 'dot-overdue' : c.isNew ? 'dot-new' : 'dot-pending'}`}></span>
                          <div className="notif-body">
                            <div className="notif-title d-flex justify-content-between gap-2">
                              <strong>{c.complaintId}</strong>
                              <span className={`notif-tag ${c.isOverdue ? 'tag-overdue' : c.isNew ? 'tag-new' : 'tag-pending'}`}>
                                {notifType(c)}
                              </span>
                            </div>
                            <div className="notif-text">{c.title}</div>
                            <small className="text-muted">
                              {c.studentName} · {c.roomNumber || '-'} · {c.waitHours}h old
                            </small>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="notif-footer">
                    <button
                      className="btn btn-sm w-100 notif-viewall"
                      onClick={handleViewAll}
                    >
                      View All Complaints
                    </button>
                  </div>
                </div>
              )}
            </div>
            <span className="topbar-date"><i className="bi bi-calendar3 me-1"></i> {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
        {children}
      </div>

      {/* New complaints alert - pehle ye aayega */}
      <Modal show={alertStep === 'new'} onHide={handleNewCancel} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title><i className="bi bi-bell-fill me-2"></i>New Complaints Alert</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-0">
            <strong>{notif.newCount}</strong> new complaint{notif.newCount > 1 ? 's have' : ' has'} been received. Please check them now.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handleNewCancel}>Cancel</Button>
          <Button variant="primary" onClick={handleNewCheck}><i className="bi bi-eye me-1"></i>Check Now</Button>
        </Modal.Footer>
      </Modal>

      {/* Pending complaints alert - New alert ke baad aayega */}
      <Modal show={alertStep === 'pending'} onHide={handlePendingCancel} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title><i className="bi bi-hourglass-split me-2"></i>Pending Complaints Alert</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-1">
            You have <strong>{notif.pendingCount}</strong> pending complaint{notif.pendingCount > 1 ? 's' : ''} waiting for action.
          </p>
          <p className="mb-0 text-muted small">Click Check Pending to review and change their status.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handlePendingCancel}>Cancel</Button>
          <Button variant="success" onClick={handlePendingCheck}><i className="bi bi-hourglass-split me-1"></i>Check Pending</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AdminSidebarLayout;