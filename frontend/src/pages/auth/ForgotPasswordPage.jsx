import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Alert } from 'react-bootstrap';
import backendApi from '../../services/backendApiClient';

function ForgotPasswordPage() {
  const [formData, setFormData] = useState({ fullName: '', email: '', mobileNumber: '', newPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setLoading(true);
    try {
      const res = await backendApi.post('/auth/user-forgot-password.php', formData);
      setSuccess(res.data.message + ' Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed.');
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
    </Form.Group>
  );

  return (
    <div className="auth-page">
      <div className="auth-wrap narrow">
        <div className="auth-card">
          <div className="auth-header">
            <div className="icon-circle"><i className="bi bi-key"></i></div>
            <h3 className="fw-bold mb-1">Reset Password</h3>
            <p className="m-0 small opacity-75">Verify your details to update password</p>
          </div>
          <div className="auth-body">
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Form onSubmit={handleSubmit}>
              {field('fullName', 'Full Name', 'bi-person', { placeholder: 'Your registered full name', type: 'text' })}
              {field('email', 'Registered Email', 'bi-envelope', { placeholder: 'Your registered email', type: 'email' })}
              {field('mobileNumber', 'Mobile Number', 'bi-telephone', { placeholder: 'Your registered mobile number', type: 'text' })}
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold small text-muted">New Password</Form.Label>
                <div className="position-relative">
                  <Form.Control type={showPass ? 'text' : 'password'} name="newPassword" placeholder="Enter new password" className="auth-input pe-5" value={formData.newPassword} onChange={handleChange} required />
                  <i className="bi bi-lock input-icon"></i>
                  <Button variant="link" onClick={() => setShowPass(!showPass)} className="position-absolute top-50 end-0 translate-middle-y text-muted text-decoration-none">
                    <i className={`bi ${showPass ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </Button>
                </div>
              </Form.Group>
              <Button type="submit" className="auth-btn" disabled={loading}>
                <i className="bi bi-check-lg me-1"></i> {loading ? 'Updating...' : 'Reset Password'}
              </Button>
              <div className="text-center mt-3 small">
                <Link to="/login" className="fw-bold text-decoration-none">Back to Login</Link>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
