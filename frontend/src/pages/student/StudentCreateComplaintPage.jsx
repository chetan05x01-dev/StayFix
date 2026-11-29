import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';
import StudentSidebarLayout from '../../components/layout/StudentSidebarLayout';

// PHP create_complaint.php copy - sidebar + bootstrap-icons
const CATEGORIES = ['Electrical', 'Plumbing', 'Cleaning', 'Internet', 'Furniture', 'Water Supply', 'Others'];

function StudentCreateComplaintPage() {
  const { studentUser: user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', category: '', description: '', roomNumber: user?.roomNumber || '', hostelName: user?.hostelName || '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title || !form.description || !form.category || !form.roomNumber || !form.hostelName) {
      setError('All fields are required.');
      return;
    }
    try {
      await backendApi.post('/student/create-complaint.php', { ...form, studentId: user?.id || user?._id });
      navigate('/my-complaints');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit complaint');
    }
  };

  return (
    <StudentSidebarLayout title="File a Complaint">
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      <div className="form-card">
        <Form onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={8}>
              <Form.Label className="fw-semibold">Complaint Title</Form.Label>
              <Form.Control placeholder="e.g. Broken ceiling fan" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </Col>
            <Col md={4}>
              <Form.Label className="fw-semibold">Category</Form.Label>
              <Form.Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Form.Select>
            </Col>
            <Col xs={12}>
              <Form.Label className="fw-semibold">Description</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Describe your issue in detail..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            </Col>
            <Col md={4}>
              <Form.Label className="fw-semibold">Room Number</Form.Label>
              <Form.Control value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} required />
            </Col>
            <Col md={4}>
              <Form.Label className="fw-semibold">Hostel/PG Name</Form.Label>
              <Form.Control value={form.hostelName} onChange={(e) => setForm({ ...form, hostelName: e.target.value })} required />
            </Col>
            <Col md={4}>
              <Form.Label className="fw-semibold">Date</Form.Label>
              <Form.Control value={new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} disabled />
            </Col>
            <Col xs={12}>
              <div className="d-flex flex-column flex-sm-row gap-2">
                <Button type="submit" className="btn-submit-student"><i className="bi bi-send me-1"></i> Submit Complaint</Button>
                <Button as={Link} to="/student" variant="outline-secondary">Cancel</Button>
              </div>
            </Col>
          </Row>
        </Form>
      </div>
    </StudentSidebarLayout>
  );
}

export default StudentCreateComplaintPage;
