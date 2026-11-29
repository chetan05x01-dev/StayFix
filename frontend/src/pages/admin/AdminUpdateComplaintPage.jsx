import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';
import AdminSidebarLayout from '../../components/layout/AdminSidebarLayout';

// Converted from PHP admin/update_complaint.php
function AdminUpdateComplaintPage() {
  const { id } = useParams();
  const { adminUser } = useAuth();
  const adminId = adminUser?.id || adminUser?._id;
  const [c, setC] = useState(null);
  const [status, setStatus] = useState('');
  const [remark, setRemark] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const fetchData = async () => {
    try {
      const res = await backendApi.get(`/common/complaint-details.php?id=${id}&role=admin`);
      setC(res.data);
      setStatus(res.data.status);
      setRemark(res.data.adminRemark || '');
    } catch {
      setErr('Complaint not found');
    }
  };

  useEffect(() => { fetchData(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(''); setErr('');
    try {
      await backendApi.put(`/admin/update-complaint-status.php?id=${id}`, { status, adminRemark: remark, adminId });
      setMsg('Complaint updated successfully!');
      fetchData();
    } catch (e) {
      setErr(e.response?.data?.error || 'Update failed');
    }
  };

  if (!c && !err) return <AdminSidebarLayout title="Complaint"><p>Loading...</p></AdminSidebarLayout>;

  const badge = c && (c.status === 'Resolved' ? 'status-resolved' : c.status === 'In Progress' ? 'status-inprogress' : 'status-pending');

  return (
    <AdminSidebarLayout title={`Complaint ${c?.complaintId || ''}`}>
      <Link to="/admin/complaints" className="btn btn-sm btn-outline-secondary mb-3"><i className="bi bi-arrow-left me-1"></i> Back</Link>
      {msg && <Alert variant="success" dismissible onClose={() => setMsg('')}>{msg}</Alert>}
      {err && <Alert variant="danger">{err}</Alert>}
      {c?.isOverdue && (
        <Alert variant="warning" className="d-flex align-items-center gap-2">
          <i className="bi bi-exclamation-triangle-fill"></i>
          <span><strong>Overdue:</strong> ye complaint {c.waitHours > 0 ? `${c.waitHours} hours` : ''} se pending hai. Please ise action dein.</span>
        </Alert>
      )}
      {c && (
        <Row className="g-3">
          <Col lg={6}>
            <div className="stat-card h-100">
              <h5 className="fw-bold mb-3"><i className="bi bi-info-circle me-1"></i> Complaint Details <span className={`status-badge ${badge} ms-2`}>{c.status}</span></h5>
              <p className="mb-2"><strong>ID:</strong> {c.complaintId}</p>
              <p className="mb-2"><strong>Student:</strong> {c.studentName} ({c.studentEmail})</p>
              <p className="mb-2"><strong>Title:</strong> {c.title}</p>
              <p className="mb-2"><strong>Category:</strong> {c.category}</p>
              <p className="mb-2"><strong>Room:</strong> {c.roomNumber} | <strong>Hostel:</strong> {c.hostelName}</p>
              <p className="mb-2"><strong>Description:</strong><br />{c.description}</p>
              <p className="text-muted small mb-0"><strong>Created:</strong> {c.createdAt ? new Date(c.createdAt).toLocaleString('en-IN') : '-'}{c.waitHours > 0 ? ` · ${c.waitHours}h ago` : ''}</p>
            </div>
          </Col>
          <Col lg={6}>
            <div className="stat-card h-100">
              <h5 className="fw-bold mb-3"><i className="bi bi-pencil-square me-1"></i> Update Complaint</h5>
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Label>Status</Form.Label>
                    <Form.Select value={status} onChange={e => setStatus(e.target.value)} required>
                      <option>Pending</option><option>In Progress</option><option>Resolved</option>
                    </Form.Select>
                  </Col>
                  <Col md={6}>
                    <Form.Label>Updated Date</Form.Label>
                    <Form.Control value={new Date().toLocaleDateString('en-IN')} disabled />
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Resolution Remark</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="Add your remark..." value={remark} onChange={e => setRemark(e.target.value)} />
                  </Col>
                  <Col xs={12}><Button type="submit" style={{ background: '#e94560', border: 'none' }} className="fw-bold"><i className="bi bi-check-lg me-1"></i> Update Complaint</Button></Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      )}
    </AdminSidebarLayout>
  );
}
export default AdminUpdateComplaintPage;
