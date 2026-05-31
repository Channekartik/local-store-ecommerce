import { Alert, Button, Card, Container, Form } from 'react-bootstrap';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(form);
      navigate(user.role === 'ADMIN' ? '/admin' : '/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return <Container className="py-5" style={{ maxWidth: 520 }}><Card><Card.Body>
    <h1 className="h3 mb-4">Login</h1>{error && <Alert variant="danger">{error}</Alert>}
    <Form onSubmit={submit}>
      <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Password</Form.Label><Form.Control type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></Form.Group>
      <Button type="submit" className="w-100">Login</Button>
    </Form>
  </Card.Body></Card></Container>;
}

