import { Button, Container, Form } from 'react-bootstrap';

export default function SupportPage() {
  return <Container className="py-4" style={{ maxWidth: 760 }}><div className="panel"><h1 className="h3">Customer Support</h1><p className="text-muted">Need help with an order or local delivery? Send a message to store support.</p>
    <Form><Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" required /></Form.Group><Form.Group className="mb-3"><Form.Label>Message</Form.Label><Form.Control as="textarea" rows={5} required /></Form.Group><Button>Submit</Button></Form>
  </div></Container>;
}

