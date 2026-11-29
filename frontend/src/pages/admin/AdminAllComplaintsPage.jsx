import { useState, useEffect } from 'react';
import { Table, Form, Row, Col, Button } from 'react-bootstrap';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import backendApi from '../../services/backendApiClient';
import AdminSidebarLayout from '../../components/layout/AdminSidebarLayout';

// PHP admin/manage_complaints.php + bootstrap-icons
const CATEGORIES = ['', 'Electrical', 'Plumbing', 'Cleaning', 'Internet', 'Furniture', 'Water Supply', 'Others'];

function AdminAllComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const view = searchParams.get('view'); // 'new' | 'pending' | null

  const fetchData = async () => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    if (status) params.append('status', status);
    const res = await backendApi.get(`/admin/all-complaints.php?${params.toString()}`);
    setComplaints(res.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this complaint?')) return;
    await backendApi.delete(`/common/delete-complaint.php?id=${id}`);
    fetchData();
  };

  const badge = (s) => (s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-inprogress' : 'status-pending');

  // ?view=new -> sirf new chats, ?view=pending -> sirf pending chats
  const filtered = view === 'new'
    ? complaints.filter((c) => c.isNew)
    : view === 'pending'
      ? complaints.filter((c) => c.isPending)
      : complaints;
  const viewLabel = view === 'new' ? 'New' : view === 'pending' ? 'Pending' : null;

  return (
    <AdminSidebarLayout title="Manage Complaints">
      {viewLabel && (
        <div className="alert-banner mb-3">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span className="fw-bold">
              <i className="bi bi-funnel me-1"></i> Showing only <em>{viewLabel}</em> complaints ({filtered.length})
            </span>
            <Button size="sm" variant="outline-dark" onClick={() => navigate('/admin/complaints')}>Show All</Button>
          </div>
        </div>
      )}
      <div className="filter-bar">
        <Row className="g-2 align-items-end">
          <Col md={3}><Form.Label className="small">Search by Name/Title</Form.Label><Form.Control size="sm" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} /></Col>
          <Col md={3}>
            <Form.Label className="small">Filter by Category</Form.Label>
            <Form.Select size="sm" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {CATEGORIES.filter(Boolean).map((c) => <option key={c} value={c}>{c}</option>)}
            </Form.Select>
          </Col>
          <Col md={3}>
            <Form.Label className="small">Filter by Status</Form.Label>
            <Form.Select size="sm" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
            </Form.Select>
          </Col>
          <Col md={3} className="d-flex gap-2">
            <Button size="sm" style={{ background: '#0f3460', border: 'none' }} onClick={fetchData}><i className="bi bi-funnel me-1"></i> Filter</Button>
            <Button size="sm" variant="outline-secondary" onClick={() => { setSearch(''); setCategory(''); setStatus(''); setTimeout(fetchData, 0); }}>Reset</Button>
          </Col>
        </Row>
      </div>
      <div className="table-card">
        <div className="card-header">Complaints ({filtered.length})</div>
        <div className="table-responsive">
          <Table hover className="mb-0 align-middle">
            <thead className="table-light"><tr><th>ID</th><th>Student</th><th>Room</th><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 ? <tr><td colSpan={8} className="text-center text-muted py-4">No complaints found.</td></tr> :
                filtered.map((c) => (
                  <tr key={c._id} className={c.isOverdue ? 'row-overdue' : c.isNew ? 'row-new' : ''}>
                    <td className="fw-bold">
                      {c.complaintId}
                      {c.isOverdue && <span className="badge tag-overdue ms-1">Overdue</span>}
                      {!c.isOverdue && c.isNew && <span className="badge tag-new ms-1">New</span>}
                      {!c.isOverdue && !c.isNew && c.isPending && <span className="badge tag-pending ms-1">Pending</span>}
                    </td>
                    <td>{c.studentName}</td>
                    <td>{c.roomNumber}</td>
                    <td>{c.title}</td>
                    <td><span className="badge bg-light text-dark">{c.category}</span></td>
                    <td><span className={`status-badge ${badge(c.status)}`}>{c.status}</span></td>
                    <td>
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : '-'}
                      {c.waitHours > 0 && <small className="d-block text-muted">{c.waitHours}h ago</small>}
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <Link to={`/admin/complaints/${c._id}`} className="btn btn-sm btn-outline-primary" title="View/Edit"><i className="bi bi-pencil-square"></i></Link>
                        <Button size="sm" variant="outline-danger" title="Delete" onClick={() => handleDelete(c._id)}><i className="bi bi-trash"></i></Button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>
      </div>
    </AdminSidebarLayout>
  );
}

export default AdminAllComplaintsPage;
