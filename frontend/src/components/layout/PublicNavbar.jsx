import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function PublicNavbar() {
  const navigate = useNavigate();
  const { studentUser, adminUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="py-3 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
          <i className="bi bi-tools me-1"></i>Stay<span className="text-white">Fix</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-2">
            <Nav.Link as={Link} to="/" className="text-light fw-medium">Home</Nav.Link>
            {studentUser || adminUser ? (
              <>
                {studentUser && (
                  <Nav.Link as={Link} to="/student" className="text-info fw-bold">Dashboard</Nav.Link>
                )}
                {adminUser && (
                  <Nav.Link as={Link} to="/admin" className="text-warning fw-bold">Admin Portal</Nav.Link>
                )}
                <span className="text-light opacity-75 ms-2 me-2 small">
                  Hi, {(studentUser || adminUser).fullName} ({[studentUser && 'Student', adminUser && 'Admin'].filter(Boolean).join(' + ')})
                </span>
                <Button variant="outline-danger" size="sm" className="fw-bold" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="text-light fw-medium">Student Login</Nav.Link>
                <Button as={Link} to="/register" variant="primary" size="sm" className="fw-bold ms-2">
                  Get Started
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default PublicNavbar;
