import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const FEATURES = [
  { icon: 'bi-lightning-charge-fill', color: '#7c3aed', title: 'Quick Complaint Filing', text: 'File electrical, plumbing or cleaning issues in under a minute with auto-filled room details.' },
  { icon: 'bi-kanban-fill', color: '#3b82f6', title: 'Live Status Tracking', text: 'Track every complaint from Pending to In Progress to Resolved with admin remarks.' },
  { icon: 'bi-grid-1x2-fill', color: '#f59e0b', title: 'Smart Categories', text: 'Electrical, Plumbing, Cleaning, Internet, Furniture, Water Supply and more.' },
  { icon: 'bi-shield-lock-fill', color: '#22c55e', title: 'Secure Student Accounts', text: 'Bcrypt-hashed passwords, verified room allocation and protected dashboards.' },
  { icon: 'bi-chat-left-text-fill', color: '#e94560', title: 'Admin Remarks', text: 'Get clear resolution messages from hostel management on every complaint.' },
  { icon: 'bi-phone-fill', color: '#0f3460', title: 'Fully Responsive', text: 'Works perfectly on mobile, tablet and desktop with sidebar navigation.' },
];

const STEPS = [
  { n: '01', icon: 'bi-person-plus-fill', title: 'Create Account', text: 'Register with your name, email, room number and hostel block.' },
  { n: '02', icon: 'bi-pencil-square', title: 'File Complaint', text: 'Describe your issue, pick a category and submit in one click.' },
  { n: '03', icon: 'bi-check-circle-fill', title: 'Track & Resolve', text: 'Watch live status updates until management resolves it.' },
];

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-light">
      {/* HERO */}
      <div style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #6d28d9 100%)', padding: '80px 0 70px' }}>
        <Container>
          <Row className="justify-content-center">
            <Col lg={8} className="text-center">
              <Badge bg="light" text="dark" className="px-3 py-2 rounded-pill mb-3 fw-semibold">
                <i className="bi bi-buildings me-1"></i> Official Hostel Management Platform
              </Badge>
              <h1 className="display-4 fw-bold text-white mb-3" style={{ lineHeight: 1.15 }}>
                Hostel complaints,<br />resolved <span className="text-warning">faster.</span>
              </h1>
              <p className="text-light opacity-75 fs-5 mb-4 mx-auto" style={{ maxWidth: 620 }}>
                StayFix helps students raise maintenance requests in seconds and lets
                hostel management track, assign and resolve them — all in one place.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Button variant="warning" size="lg" className="px-4 py-2 fw-bold rounded-3 shadow" onClick={() => navigate('/login')}>
                  <i className="bi bi-box-arrow-in-right me-1"></i> Student Login
                </Button>
                <Button variant="outline-light" size="lg" className="px-4 py-2 fw-bold rounded-3" onClick={() => navigate('/register')}>
                  Create Account
                </Button>
              </div>
              <div className="d-flex gap-4 justify-content-center mt-4 text-light">
                <div><div className="fw-bold fs-4">6+</div><small className="opacity-75">Categories</small></div>
                <div className="border-start border-light opacity-25"></div>
                <div><div className="fw-bold fs-4">3-step</div><small className="opacity-75">Simple process</small></div>
                <div className="border-start border-light opacity-25"></div>
                <div><div className="fw-bold fs-4">24x7</div><small className="opacity-75">Always accessible</small></div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* HOW IT WORKS */}
      <Container className="py-5">
        <div className="text-center mb-4">
          <small className="fw-bold text-uppercase" style={{ color: '#7c3aed', letterSpacing: 1 }}>How it works</small>
          <h2 className="fw-bold mt-1">Three simple steps</h2>
          <p className="text-muted">From reporting to resolution — no paperwork, no waiting in queues.</p>
        </div>
        <Row className="g-4">
          {STEPS.map((s) => (
            <Col md={4} key={s.n}>
              <Card className="h-100 border-0 shadow-sm rounded-4">
                <Card.Body className="p-4">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="d-flex align-items-center justify-content-center rounded-3 text-white fw-bold" style={{ width: 48, height: 48, background: '#7c3aed', fontSize: '1.2rem' }}>
                      <i className={`bi ${s.icon}`}></i>
                    </div>
                    <span className="fw-bold text-muted">{s.n}</span>
                  </div>
                  <h5 className="fw-bold">{s.title}</h5>
                  <p className="text-muted mb-0">{s.text}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* FEATURES */}
      <div className="py-5" style={{ background: '#fff' }}>
        <Container>
          <div className="text-center mb-4">
            <small className="fw-bold text-uppercase" style={{ color: '#7c3aed', letterSpacing: 1 }}>Features</small>
            <h2 className="fw-bold mt-1">Everything you need</h2>
            <p className="text-muted">Built for students and hostel staff alike.</p>
          </div>
          <Row className="g-4">
            {FEATURES.map((f) => (
              <Col md={6} lg={4} key={f.title}>
                <Card className="h-100 border-0 shadow-sm rounded-4 bg-light">
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center justify-content-center rounded-3 mb-3" style={{ width: 46, height: 46, background: `${f.color}1a`, color: f.color, fontSize: '1.3rem' }}>
                      <i className={`bi ${f.icon}`}></i>
                    </div>
                    <h5 className="fw-bold">{f.title}</h5>
                    <p className="text-muted mb-0">{f.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

    </div>
  );
}

export default HomePage;
