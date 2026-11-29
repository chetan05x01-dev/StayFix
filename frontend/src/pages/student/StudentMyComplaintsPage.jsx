import { useState, useEffect } from 'react';
import { Table, Form, Row, Col, Button, InputGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';
import StudentSidebarLayout from '../../components/layout/StudentSidebarLayout';

// PHP my_complaints.php copy - sidebar + bootstrap-icons
function StudentMyComplaintsPage() {
  const { studentUser: user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    const sid = user?.id || user?._id;
    if (!sid) return;
    const res = await backendApi.get(`/student/my-complaints.php?studentId=${sid}`);
    setComplaints(res.data);
  };

  useEffect(() => { fetchData(); }, [user]);

  const filtered = complaints.filter((c) => !search || c.title.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this complaint?')) return;
    await backendApi.delete(`/common/delete-complaint.php?id=${id}`);
    fetchData();
  };

  const badgeClass = (s) => (s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-inprogress' : 'status-pending');

  return (
    <StudentSidebarLayout title="My Complaints">
      <div className="table-card">
        <div className="card-header">
          <Row className="g-2 align-items-center">
            <Col md={8}>
              <InputGroup>
                <Form.Control placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
                {search && <Button variant="outline-secondary" onClick={() => setSearch('')}>Clear</Button>}
              </InputGroup>
            </Col>
            <Col md={4} className="text-md-end">
              <Button as={Link} to="/student/new" className="btn-submit-student btn-sm"><i className="bi bi-plus-circle me-1"></i> New Complaint</Button>
            </Col>
          </Row>
        </div>
        <div className="table-responsive">
          <Table hover className="mb-0 align-middle">
            <thead className="table-light"><tr><th>ID</th><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 ? <tr><td colSpan={6} className="text-center text-muted py-4">No complaints found.</td></tr> :
                filtered.map((c) => (
                  <tr key={c._id}>
                    <td className="fw-bold">{c.complaintId}</td>
                    <td>{c.title}</td>
                    <td><span className="badge bg-light text-dark">{c.category}</span></td>
                    <td><span className={`status-badge ${badgeClass(c.status)}`}>{c.status}</span></td>
                    <td>{c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : '-'}</td>
                    <td>
                      <div className="d-flex gap-1">
                        <Link to={`/complaint/${c._id}`} className="btn btn-sm btn-outline-primary"><i className="bi bi-eye"></i></Link>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(c._id)}><i className="bi bi-trash"></i></Button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>
      </div>
    </StudentSidebarLayout>
  );
}

export default StudentMyComplaintsPage;
