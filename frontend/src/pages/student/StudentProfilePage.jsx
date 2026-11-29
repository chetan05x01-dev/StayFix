import { useState } from 'react';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';
import StudentSidebarLayout from '../../components/layout/StudentSidebarLayout';

// PHP student_profile.php copy - sidebar + bootstrap-icons
function StudentProfilePage() {
  const { studentUser: user, loginStudent: login } = useAuth();
  const [form, setForm] = useState({ fullName: user?.fullName || '', mobileNumber: user?.mobileNumber || '', roomNumber: user?.roomNumber || '', hostelName: user?.hostelName || '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(''); setErr('');
    try {
      const res = await backendApi.put(`/auth/user-profile.php?id=${user?.id || user?._id}`, form);
      login(res.data.user);
      setMsg('Profile updated successfully!');
    } catch (e) {
      setErr(e.response?.data?.message || 'Update failed');
    }
  };

  return (
    <StudentSidebarLayout title="My Profile">
      <div className="form-card">
        <div className="text-center mb-4">
          <div className="mx-auto d-flex align-items-center justify-content-center rounded-circle text-white fw-bold" style={{ width: 70, height: 70, background: '#b45309', fontSize: '1.6rem' }}>
            <i className="bi bi-person"></i>
          </div>
          <h5 className="fw-bold mt-2 mb-0">{user?.fullName}</h5>
          <small className="text-muted"><i className="bi bi-envelope me-1"></i>{user?.email}</small>
        </div>
        {msg && <Alert variant="success">{msg}</Alert>}
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={6}><Form.Label className="fw-semibold">Full Name</Form.Label><Form.Control value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required /></Col>
            <Col md={6}><Form.Label className="fw-semibold">Mobile Number</Form.Label><Form.Control value={form.mobileNumber} onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })} required /></Col>
            <Col md={6}><Form.Label className="fw-semibold">Room Number</Form.Label><Form.Control value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} required /></Col>
            <Col md={6}><Form.Label className="fw-semibold">Hostel/PG Name</Form.Label><Form.Control value={form.hostelName} onChange={(e) => setForm({ ...form, hostelName: e.target.value })} required /></Col>
            <Col xs={12}><Button type="submit" className="btn-submit-student"><i className="bi bi-check-lg me-1"></i> Save Changes</Button></Col>
          </Row>
        </Form>
      </div>
    </StudentSidebarLayout>
  );
}

export default StudentProfilePage;
