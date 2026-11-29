import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Alert } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';

function StudentLoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginStudent } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await backendApi.post('/auth/user-login.php', formData);
      const user = res.data.user;
      if ((user.role || '').toLowerCase() !== 'student') {
        setError('This account is not a student account. Please contact admin.');
        return;
      }
      loginStudent(user);
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => navigate('/student'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrap narrow">
        <div className="auth-card">
          <div className="auth-header">
            <div className="icon-circle"><i className="bi bi-tools"></i></div>
            <h3 className="fw-bold mb-1">StayFix</h3>
            <p className="m-0 small opacity-75">Student Login</p>
          </div>
          <div className="auth-body">
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small text-muted">Email Address</Form.Label>
                <div className="position-relative">
                  <Form.Control type="email" name="email" placeholder="Enter your email" className="auth-input" value={formData.email} onChange={handleChange} required />
                  <i className="bi bi-envelope input-icon"></i>
                </div>
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label className="fw-semibold small text-muted">Password</Form.Label>
                <div className="position-relative">
                  <Form.Control type={showPass ? 'text' : 'password'} name="password" placeholder="Enter your password" className="auth-input pe-5" value={formData.password} onChange={handleChange} required />
                  <i className="bi bi-lock input-icon"></i>
                  <Button variant="link" onClick={() => setShowPass(!showPass)} className="position-absolute top-50 end-0 translate-middle-y text-muted text-decoration-none">
                    <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </Button>
                </div>
              </Form.Group>
              <div className="text-end mb-3">
                <Link to="/forgot-password" className="small text-decoration-none">Forgot Password?</Link>
              </div>
              <Button type="submit" className="auth-btn" disabled={loading}>
                <i className="bi bi-box-arrow-in-right me-1"></i> {loading ? 'Signing in...' : 'Login'}
              </Button>
              <div className="text-center mt-3 small">
                Don&apos;t have an account? <Link to="/register" className="fw-bold text-decoration-none">Register here</Link>
              </div>
              <div className="text-center mt-2 small">
                <Link to="/" className="text-muted text-decoration-none"><i className="bi bi-arrow-left me-1"></i>Back to Home</Link>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLoginPage;
