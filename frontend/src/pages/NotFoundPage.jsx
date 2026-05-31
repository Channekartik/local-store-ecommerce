import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <Container className="py-5 text-center"><h1>404</h1><p className="text-muted">The page you requested does not exist.</p><Button as={Link} to="/">Go Home</Button></Container>;
}

