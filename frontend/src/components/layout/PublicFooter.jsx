import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function PublicFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto text-light" style={{ background: '#14142b' }}>
      <Container className="py-5">
        <Row className="gy-4">
          <Col md={5}>
            <h5 className="fw-bold mb-2">
              <i className="bi bi-tools me-1 text-warning"></i>
              Stay<span className="text-warning">Fix</span>
            </h5>
            <p className="small mb-0" style={{ color: '#a0a0b8', maxWidth: 340 }}>
              Smart hostel complaint management system. Raise maintenance requests,
              track live status and get faster resolutions from hostel management.
            </p>
          </Col>
          <Col xs={6} md={3}>
            <h6 className="fw-bold mb-3 text-uppercase small" style={{ letterSpacing: 1 }}>Quick Links</h6>
            <ul className="list-unstyled small d-grid gap-2">
              <li><Link to="/" className="text-decoration-none" style={{ color: '#a0a0b8' }}><i className="bi bi-house me-1"></i> Home</Link></li>
              <li><Link to="/login" className="text-decoration-none" style={{ color: '#a0a0b8' }}><i className="bi bi-box-arrow-in-right me-1"></i> Student Login</Link></li>
              <li><Link to="/register" className="text-decoration-none" style={{ color: '#a0a0b8' }}><i className="bi bi-person-plus me-1"></i> Register</Link></li>
              <li><Link to="/forgot-password" className="text-decoration-none" style={{ color: '#a0a0b8' }}><i className="bi bi-key me-1"></i> Forgot Password</Link></li>
            </ul>
          </Col>
          <Col xs={6} md={4}>
            <h6 className="fw-bold mb-3 text-uppercase small" style={{ letterSpacing: 1 }}>Hostel Office</h6>
            <ul className="list-unstyled small d-grid gap-2" style={{ color: '#a0a0b8' }}>
              <li><i className="bi bi-geo-alt me-2"></i>Hostel Management Office, Block A, Varachha, Surat, Gujarat</li>
              <li><i className="bi bi-envelope me-2"></i>support@stayfix.com</li>
              <li><i className="bi bi-telephone me-2"></i>8476538528</li>
              <li><i className="bi bi-clock me-2"></i>Mon – Sat, 9:00 AM – 6:00 PM</li>
            </ul>
          </Col>
        </Row>
      </Container>
      <div className="border-top border-secondary">
        <Container className="py-3 text-center small" style={{ color: '#a0a0b8' }}>
          <span>© {year} StayFix. All rights reserved.</span>
        </Container>
      </div>
    </footer>
  );
}

export default PublicFooter;
