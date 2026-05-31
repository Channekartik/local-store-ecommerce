import { Button, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return <Container className="py-4"><h1 className="h3">Admin Dashboard</h1><Row className="g-4 mt-1">
    <Col md={6}><div className="panel h-100"><h2 className="h5">Product Management</h2><p className="text-muted">Create, edit, delete, and monitor local store inventory.</p><Button as={Link} to="/admin/products">Manage Products</Button></div></Col>
    <Col md={6}><div className="panel h-100"><h2 className="h5">Order Management</h2><p className="text-muted">Review customer orders and update delivery status.</p><Button as={Link} to="/admin/orders">Manage Orders</Button></div></Col>
  </Row></Container>;
}

