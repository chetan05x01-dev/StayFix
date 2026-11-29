import { useState, useEffect } from 'react';
import { Table, Form, Row, Col, Button, Modal } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import AdminSidebarLayout from '../../components/layout/AdminSidebarLayout';

// Converted from PHP admin/manage_students.php
function AdminAllStudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [room, setRoom] = useState('');
  const [view, setView] = useState(null);

  const fetchData = async () => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (room) params.append('room', room);
    const res = await backendApi.get(`/admin/all-students.php?${params.toString()}`);
    setStudents(res.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student and all their complaints?')) return;
    await backendApi.delete(`/admin/delete-student.php?id=${id}`);
    fetchData();
  };

  return (
    <AdminSidebarLayout title="Manage Students">
      <div className="filter-bar">
        <Row className="g-2 align-items-end">
          <Col md={4}><Form.Label className="small">Search by Name/Email</Form.Label><Form.Control size="sm" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} /></Col>
          <Col md={4}><Form.Label className="small">Filter by Room Number</Form.Label><Form.Control size="sm" placeholder="Room number..." value={room} onChange={e => setRoom(e.target.value)} /></Col>
          <Col md={4} className="d-flex gap-2">
            <Button size="sm" style={{ background: '#0f3460', border: 'none' }} onClick={fetchData}><i className="bi bi-funnel me-1"></i> Filter</Button>
            <Button size="sm" variant="outline-secondary" onClick={() => { setSearch(''); setRoom(''); setTimeout(fetchData, 0); }}>Reset</Button>
          </Col>
        </Row>
      </div>
      <div className="table-card">
        <div className="card-header">Students ({students.length})</div>
        <div className="table-responsive">
          <Table hover className="mb-0 align-middle">
            <thead className="table-light"><tr><th>ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Room</th><th>Hostel</th><th>Complaints</th><th>Actions</th></tr></thead>
            <tbody>
              {students.length === 0 ? <tr><td colSpan={8} className="text-center text-muted py-4">No students found.</td></tr> :
                students.map((s, i) => (
                  <tr key={s._id || i}>
                    <td className="fw-bold">#{i + 1}</td>
                    <td>{s.fullName}</td>
                    <td>{s.email}</td>
                    <td>{s.mobileNumber}</td>
                    <td>{s.roomNumber}</td>
                    <td>{s.hostelName}</td>
                    <td><span className="badge bg-primary">{s.totalComplaints ?? 0}</span></td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button size="sm" variant="outline-info" title="View" onClick={() => setView(s)}><i className="bi bi-eye"></i></Button>
                        <Button size="sm" variant="outline-danger" title="Delete" onClick={() => handleDelete(s._id)}><i className="bi bi-trash"></i></Button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>
      </div>

      <Modal show={!!view} onHide={() => setView(null)} centered>
        <Modal.Header closeButton><Modal.Title>Student Details</Modal.Title></Modal.Header>
        <Modal.Body>
          {view && (
            <>
              <p><strong>Name:</strong> {view.fullName}</p>
              <p><strong>Email:</strong> {view.email}</p>
              <p><strong>Mobile:</strong> {view.mobileNumber}</p>
              <p><strong>Room:</strong> {view.roomNumber}</p>
              <p><strong>Hostel:</strong> {view.hostelName}</p>
              <p><strong>Total Complaints:</strong> {view.totalComplaints}</p>
              <p><strong>Registered:</strong> {view.createdAt ? new Date(view.createdAt).toLocaleDateString('en-IN') : '-'}</p>
            </>
          )}
        </Modal.Body>
      </Modal>
    </AdminSidebarLayout>
  );
}
export default AdminAllStudentsPage;
