import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';
import { useAuth } from '../../context/AuthContext';

// Admin/warden login - classic centered card (teal theme), only via /admin/login URL
function AdminLoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await backendApi.post('/auth/user-login.php', form);
      if (res.data.user.role !== 'Admin') {
        setError('Access denied. This portal is for authorized admins only.');
        return;
      }
      loginAdmin(res.data.user);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="icon-circle"><i className="bi bi-shield-lock-fill"></i></div>
          <h3 className="fw-bold mb-1">StayFix</h3>
          <p className="m-0 small opacity-75">Admin / Warden Login</p>
        </div>
        <div className="p-4">
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold small text-muted">Email Address</Form.Label>
              <div className="position-relative">
                <Form.Control type="email" placeholder="Enter your email" className="admin-login-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <i className="bi bi-envelope input-icon"></i>
              </div>
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold small text-muted">Password</Form.Label>
              <div className="position-relative">
                <Form.Control type={show ? 'text' : 'password'} placeholder="Enter your password" className="admin-login-input pe-5" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <i className="bi bi-lock input-icon"></i>
                <Button variant="link" onClick={() => setShow(!show)} className="position-absolute top-50 end-0 translate-middle-y text-muted text-decoration-none">
                  <i className={`bi ${show ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </Button>
              </div>
            </Form.Group>
            <Button type="submit" className="admin-login-btn" disabled={loading}>
              {loading ? <><Spinner size="sm" className="me-2" />Signing in...</> : <><i className="bi bi-shield-lock me-1"></i> Sign In</>}
            </Button>
          </Form>
          <div className="text-center mt-3 small">
            <Link to="/" className="text-muted text-decoration-none"><i className="bi bi-arrow-left me-1"></i>Back to Home</Link>
          </div>
          <div className="text-center mt-2 small text-muted">
            <i className="bi bi-lock-fill me-1"></i>Authorized personnel only
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPage;
