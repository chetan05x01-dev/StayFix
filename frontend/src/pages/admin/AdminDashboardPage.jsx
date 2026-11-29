import { useState, useEffect } from 'react';
import { Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import backendApi from '../../services/backendApiClient';
import AdminSidebarLayout from '../../components/layout/AdminSidebarLayout';

// PHP admin/dashboard.php + bootstrap-icons
function AdminDashboardPage() {
  const [stats, setStats] = useState({ total_students: 0, total_complaints: 0, pending: 0, in_progress: 0, resolved: 0 });
  const [recent, setRecent] = useState([]);
  const [notif, setNotif] = useState({ total: 0, newCount: 0, overdueCount: 0, pendingCount: 0, items: [] });

  useEffect(() => {
    backendApi.get('/admin/dashboard-stats.php').then((r) => setStats((s) => ({ ...s, ...r.data }))).catch(() => {});
    backendApi.get('/admin/all-complaints.php?limit=8').then((r) => setRecent(r.data)).catch(console.error);
    backendApi.get('/admin/notifications.php').then((r) => setNotif(r.data)).catch(() => {});
  }, []);

  const badge = (s) => (s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-inprogress' : 'status-pending');

  const cards = [
    { label: 'Total Students', value: stats.total_students, bg: 'linear-gradient(135deg, #6d28d9, #a855f7)', glow: 'rgba(109,40,217,.35)', icon: 'bi-people' },
    { label: 'Total Complaints', value: stats.total_complaints, bg: 'linear-gradient(135deg, #0f3460, #2563eb)', glow: 'rgba(15,52,96,.35)', icon: 'bi-clipboard-data' },
    { label: 'Pending', value: stats.pending, bg: 'linear-gradient(135deg, #b45309, #f59e0b)', glow: 'rgba(180,83,9,.35)', icon: 'bi-hourglass-split' },
    { label: 'In Progress', value: stats.in_progress, bg: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)', glow: 'rgba(37,99,235,.35)', icon: 'bi-arrow-repeat' },
    { label: 'Resolved', value: stats.resolved, bg: 'linear-gradient(135deg, #047857, #22c55e)', glow: 'rgba(4,120,87,.35)', icon: 'bi-check-circle' },
    { label: 'New', value: stats.new_complaints || 0, bg: 'linear-gradient(135deg, #be185d, #ec4899)', glow: 'rgba(190,24,93,.35)', icon: 'bi-bell' },
    { label: 'Overdue', value: stats.overdue || 0, bg: 'linear-gradient(135deg, #b91c1c, #ef4444)', glow: 'rgba(185,28,28,.35)', icon: 'bi-exclamation-triangle' },
  ];

  return (
    <AdminSidebarLayout title="Admin Dashboard">
      {/* Action-needed alerts: andekhi / pending / overdue complaints */}
      {notif.total > 0 && (
        <div className="alert-banner mb-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
              <h6 className="fw-bold mb-1"><i className="bi bi-exclamation-octagon me-1"></i> Action Needed</h6>
              <p className="mb-0 small">
                {notif.newCount > 0 && `${notif.newCount} unviewed`}
                {notif.newCount > 0 && (notif.pendingCount > 0 || notif.overdueCount > 0) && ' · '}
                {notif.pendingCount > 0 && `${notif.pendingCount} pending`}
                {notif.pendingCount > 0 && notif.overdueCount > 0 && ' · '}
                {notif.overdueCount > 0 && `${notif.overdueCount} pending too long`}
                {' '}complaint{notif.total > 1 ? 's' : ''} need your attention.
              </p>
            </div>
            <Link to="/admin/complaints" className="btn btn-sm btn-outline-dark">Review All</Link>
          </div>
          {notif.items.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mt-2">
              {notif.items.slice(0, 6).map((c) => (
                <Link key={c._id} to={`/admin/complaints/${c._id}`} className={`alert-chip ${c.isOverdue ? 'chip-overdue' : c.isNew ? 'chip-new' : 'chip-pending'}`}>
                  <strong className="me-1">{c.isOverdue ? 'Overdue' : c.isNew ? 'New' : 'Pending'}:</strong>
                  {c.complaintId} · {c.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
      {/* sabhi stat cards ek hi responsive grid me - equal size */}
      <div className="admin-stats-grid mb-4">
        {cards.map((c, i) => (
          <div key={i} className="admin-stat-card" style={{ background: c.bg, boxShadow: `0 10px 24px ${c.glow}` }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div className="d-flex align-items-center justify-content-center" style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,.22)', fontSize: '1.25rem' }}>
                <i className={`bi ${c.icon}`}></i>
              </div>
              <h2 className="fw-bold mb-0" style={{ fontSize: '1.9rem', color: '#fff', lineHeight: 1 }}>{c.value}</h2>
            </div>
            <p className="mb-0" style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', opacity: 0.88, color: '#fff' }}>{c.label}</p>
          </div>
        ))}
      </div>
      <div className="table-card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <span>Recent Complaints</span>
          <Link to="/admin/complaints" className="btn btn-sm btn-outline-dark">View All</Link>
        </div>
        <div className="table-responsive">
          <Table hover className="mb-0 align-middle">
            <thead className="table-light"><tr><th>ID</th><th>Student</th><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
            <tbody>
              {recent.length === 0 ? <tr><td colSpan={7} className="text-center text-muted py-4">No complaints yet.</td></tr> :
                recent.map((c) => (
                  <tr key={c._id} className={c.isOverdue ? 'row-overdue' : c.isNew ? 'row-new' : ''}>
                    <td className="fw-bold">
                      {c.complaintId}
                      {c.isOverdue && <span className="badge tag-overdue ms-1">Overdue</span>}
                      {!c.isOverdue && c.isNew && <span className="badge tag-new ms-1">New</span>}
                      {!c.isOverdue && !c.isNew && c.isPending && <span className="badge tag-pending ms-1">Pending</span>}
                    </td>
                    <td>{c.studentName}</td>
                    <td>{c.title}</td>
                    <td><span className="badge bg-light text-dark">{c.category}</span></td>
                    <td><span className={`status-badge ${badge(c.status)}`}>{c.status}</span></td>
                    <td>
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : '-'}
                      {c.waitHours > 0 && <small className="d-block text-muted">{c.waitHours}h ago</small>}
                    </td>
                    <td><Link to={`/admin/complaints/${c._id}`} className="btn btn-sm btn-outline-primary">Manage</Link></td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>
      </div>
    </AdminSidebarLayout>
  );
}

export default AdminDashboardPage;
