import { Badge, Container, Table } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { orderService } from '../services/orderService.js';

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState(null);
  useEffect(() => { orderService.list().then(setOrders); }, []);
  if (!orders) return <LoadingSpinner />;
  return <Container className="py-4"><h1 className="h3">Order History</h1><div className="table-card table-responsive">
    <Table hover><thead><tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th><th>Tracking</th></tr></thead><tbody>
      {orders.map((o) => <tr key={o.id}><td>{o.orderNumber}</td><td>{new Date(o.orderDate).toLocaleString()}</td><td>${Number(o.totalAmount).toFixed(2)}</td><td><Badge bg="secondary">{o.status}</Badge></td><td>{o.trackingNote}</td></tr>)}
    </tbody></Table>
  </div></Container>;
}

