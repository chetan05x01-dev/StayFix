import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';

// Student-only registration
function StudentRegisterPage() {
  const [formData, setFormData] = useState({ fullName: '', email: '', mobileNumber: '', roomNumber: '', hostelName: '', password: '', role: 'Student' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateField = (name, value) => {
    let msg = '';
    if (name === 'fullName' && value.trim() && !/^[a-zA-Z\s]+$/.test(value)) msg = 'Name must contain only alphabets and spaces.';
    if (name === 'email' && value.trim() && !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(value)) msg = 'Email must be a valid @gmail.com address.';
    if (name === 'mobileNumber' && value.trim() && !/^[0-9]{10}$/.test(value)) msg = 'Mobile number must be exactly 10 digits.';
    if (name === 'password' && value && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value)) msg = 'Min 8 characters with at least 1 letter and 1 number.';
    if (name === 'roomNumber' && value.trim() && !/^[a-zA-Z0-9-]{1,5}$/.test(value)) msg = 'Invalid Room Number (e.g. 101, A-12).';
    setFieldErrors((p) => ({ ...p, [name]: msg }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(''); setSuccess('');
    const errors = {};
    if (!/^[a-zA-Z\s]+$/.test(formData.fullName.trim())) errors.fullName = 'Name must contain only alphabets and spaces.';
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(formData.email.trim())) errors.email = 'Email must be a valid @gmail.com address.';
    if (!/^[0-9]{10}$/.test(formData.mobileNumber.trim())) errors.mobileNumber = 'Mobile number must be exactly 10 digits.';
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(formData.password)) errors.password = 'Min 8 characters with at least 1 letter and 1 number.';
    if (!formData.hostelName.trim()) errors.hostelName = 'Hostel Name/Block is required.';
    if (!/^[a-zA-Z0-9-]{1,5}$/.test(formData.roomNumber.trim())) errors.roomNumber = 'Enter valid room number.';
    if (Object.keys(errors).length > 0) { setFieldErrors(errors); return; }
    setLoading(true);
    try {
      await backendApi.post('/auth/user-register.php', formData);
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const field = (name, label, icon, props = {}) => (
    <Form.Group className="mb-3">
      <Form.Label className="fw-semibold small text-muted">{label}</Form.Label>
      <div className="position-relative">
        <Form.Control name={name} value={formData[name]} onChange={handleChange} className="auth-input" required {...props} />
        <i className={`bi ${icon} input-icon`}></i>
      </div>
      {fieldErrors[name] && <div className="text-danger small fw-semibold mt-1">{fieldErrors[name]}</div>}
    </Form.Group>
  );

  return (
    <div className="auth-page">
      <div className="auth-wrap wide">
        <div className="auth-card">
          <div className="auth-header">
            <div className="icon-circle"><i className="bi bi-person-plus"></i></div>
            <h3 className="fw-bold mb-1">Create Account</h3>
            <p className="m-0 small opacity-75">Student Registration — StayFix</p>
          </div>
          <div className="auth-body">
            {serverError && <Alert variant="danger">{serverError}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>{field('fullName', 'Full Name', 'bi-person', { placeholder: 'Your full name', type: 'text' })}</Col>
                <Col md={6}>{field('email', 'Email Address', 'bi-envelope', { placeholder: 'yourname@gmail.com', type: 'email' })}</Col>
              </Row>
              <Row>
                <Col md={6}>{field('mobileNumber', 'Mobile Number', 'bi-telephone', { placeholder: '10-digit mobile number', type: 'text', maxLength: 10 })}</Col>
                <Col md={6}>{field('hostelName', 'Hostel Block / Name', 'bi-buildings', { placeholder: 'e.g. Block A', type: 'text' })}</Col>
              </Row>
              <Row>
                <Col md={6}>{field('roomNumber', 'Room Number', 'bi-door-open', { placeholder: 'e.g. 101', type: 'text' })}</Col>
                <Col md={6}>{field('password', 'Password', 'bi-lock', { placeholder: 'Min 8 chars, letters + numbers', type: 'password' })}</Col>
              </Row>
              <Button type="submit" className="auth-btn mt-2" disabled={loading}>
                <i className="bi bi-check-lg me-1"></i> {loading ? 'Creating account...' : 'Register Student Account'}
              </Button>
              <div className="text-center mt-3 small">
                Already have an account? <Link to="/login" className="fw-bold text-decoration-none">Login here</Link>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentRegisterPage;
