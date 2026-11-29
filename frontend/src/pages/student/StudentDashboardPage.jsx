import { useState, useEffect } from 'react';
import { Row, Col, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';
import StudentSidebarLayout from '../../components/layout/StudentSidebarLayout';

// PHP student_dashboard.php copy - login ke baad dashboard with sidebar + bootstrap-icons
function StudentDashboardPage() {
  const { studentUser: user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sid = user?.id || user?._id;
    if (!sid) return;
    backendApi.get(`/student/my-complaints.php?studentId=${sid}`)
      .then((r) => setComplaints(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const inprog = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const recent = complaints.slice(0, 5);

  const badgeClass = (s) => {
    if (s === 'Resolved') return 'status-resolved';
    if (s === 'In Progress') return 'status-inprogress';
    return 'status-pending';
  };

  const stats = [
    { label: 'Total Complaints', value: total, icon: 'bi-clipboard-data', bg: 'linear-gradient(135deg, #0c0a09, #44403c)', glow: 'rgba(0,0,0,.25)' },
    { label: 'Pending', value: pending, icon: 'bi-hourglass-split', bg: 'linear-gradient(135deg, #b45309, #f59e0b)', glow: 'rgba(180,83,9,.35)' },
    { label: 'In Progress', value: inprog, icon: 'bi-arrow-repeat', bg: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)', glow: 'rgba(37,99,235,.35)' },
    { label: 'Resolved', value: resolved, icon: 'bi-check-circle', bg: 'linear-gradient(135deg, #047857, #22c55e)', glow: 'rgba(4,120,87,.35)' },
  ];

  return (
    <StudentSidebarLayout welcomeName={user?.fullName || 'Student'}>
      <Row className="g-3 mb-4">
        {stats.map((s) => (
          <Col xs={6} lg={3} key={s.label}>
            <div style={{ background: s.bg, borderRadius: 14, padding: '1.2rem 1.2rem 1rem', color: '#fff', boxShadow: `0 10px 24px ${s.glow}`, minHeight: 132 }}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="d-flex align-items-center justify-content-center" style={{ width: 46, height: 46, borderRadius: 12, background: 'rgba(255,255,255,.22)', fontSize: '1.3rem' }}>
                  <i className={`bi ${s.icon}`}></i>
                </div>
                <h2 className="fw-bold mb-0" style={{ fontSize: '2rem', color: '#fff', lineHeight: 1 }}>{s.value}</h2>
              </div>
              <p className="mb-0" style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', opacity: 0.85, color: '#fff' }}>{s.label}</p>
            </div>
          </Col>
        ))}
      </Row>

      <div className="table-card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <span>Recent Complaints</span>
          <Link to="/my-complaints" className="btn btn-sm btn-outline-primary">View All</Link>
        </div>
        <div className="table-responsive">
          <Table hover className="mb-0 align-middle">
            <thead className="table-light">
              <tr><th>ID</th><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th>Action</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center text-muted py-4">Loading...</td></tr>
              ) : recent.length === 0 ? (
                <tr><td colSpan={6} className="text-center text-muted py-4">No complaints yet. <Link to="/student/new">File one now!</Link></td></tr>
              ) : (
                recent.map((c) => (
                  <tr key={c._id}>
                    <td className="fw-bold">{c.complaintId}</td>
                    <td>{c.title}</td>
                    <td>{c.category}</td>
                    <td><span className={`status-badge ${badgeClass(c.status)}`}>{c.status}</span></td>
                    <td>{c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : '-'}</td>
                    <td><Link to={`/complaint/${c._id}`} className="btn btn-sm btn-outline-primary">View</Link></td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </div>
    </StudentSidebarLayout>
  );
}

export default StudentDashboardPage;
