import { Alert, Button, Container } from 'react-bootstrap';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orderService.js';

export default function CheckoutPage() {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const place = async () => {
    try { setOrder(await orderService.place()); } catch (err) { setError(err.response?.data?.message || 'Order failed'); }
  };

  return <Container className="py-4" style={{ maxWidth: 760 }}>
    <div className="panel"><h1 className="h3">Checkout</h1><p className="text-muted">Confirm your cart and place the order. Payment integration can be connected to this step.</p>
      {error && <Alert variant="danger">{error}</Alert>}
      {order ? <Alert variant="success">Order {order.orderNumber} placed successfully. Current status: {order.status}.</Alert> : <Button onClick={place}>Place Order</Button>}
      <Button as={Link} to="/orders" variant="outline-primary" className="ms-2">View Orders</Button>
    </div>
  </Container>;
}

