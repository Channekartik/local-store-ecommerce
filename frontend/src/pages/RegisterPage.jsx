import { Alert, Button, Card, Container, Form } from 'react-bootstrap';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'CUSTOMER' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await register(form);
      navigate(user.role === 'ADMIN' ? '/admin' : '/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return <Container className="py-5" style={{ maxWidth: 560 }}><Card><Card.Body>
    <h1 className="h3 mb-4">Register</h1>{error && <Alert variant="danger">{error}</Alert>}
    <Form onSubmit={submit}>
      <Form.Group className="mb-3"><Form.Label>Username</Form.Label><Form.Control required minLength={3} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Password</Form.Label><Form.Control type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Role</Form.Label><Form.Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option>CUSTOMER</option><option>ADMIN</option></Form.Select></Form.Group>
      <Button type="submit" className="w-100">Create Account</Button>
    </Form>
  </Card.Body></Card></Container>;
}

