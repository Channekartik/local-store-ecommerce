import { Button, Col, Form, Image, Row } from 'react-bootstrap';

export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <Row className="align-items-center border-bottom py-3 g-3">
      <Col xs={3} md={2}>
        <Image fluid rounded src={item.imageUrl || 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=400&q=80'} />
      </Col>
      <Col xs={9} md={4}>
        <strong>{item.name}</strong>
        <div className="text-muted">${Number(item.price).toFixed(2)}</div>
      </Col>
      <Col xs={6} md={3}>
        <Form.Control type="number" min="1" value={item.quantity} onChange={(e) => onUpdate(item.productId, Number(e.target.value))} />
      </Col>
      <Col xs={6} md={2} className="text-end fw-bold">${Number(item.subtotal).toFixed(2)}</Col>
      <Col md={1} className="text-md-end">
        <Button size="sm" variant="outline-danger" onClick={() => onRemove(item.productId)}>Remove</Button>
      </Col>
    </Row>
  );
}
