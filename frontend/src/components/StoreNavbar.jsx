import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function StoreNavbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg="white" expand="lg" className="border-bottom sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/">Local Store</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/products">Products</Nav.Link>
            <Nav.Link as={NavLink} to="/support">Support</Nav.Link>
            {isAuthenticated && <Nav.Link as={NavLink} to="/cart">Cart</Nav.Link>}
            {isAuthenticated && <Nav.Link as={NavLink} to="/orders">Orders</Nav.Link>}
            {isAdmin && <Nav.Link as={NavLink} to="/admin">Admin</Nav.Link>}
          </Nav>
          <Nav className="align-items-lg-center gap-2">
            {isAuthenticated ? (
              <>
                <span className="text-muted small">{user.username}</span>
                <Button size="sm" variant="outline-dark" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" size="sm" variant="outline-primary">Login</Button>
                <Button as={Link} to="/register" size="sm" variant="primary">Register</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

