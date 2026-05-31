import { Button, Container, Form, Table } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { orderService } from '../services/orderService.js';

export default function OrderManagementPage() {
  const [orders, setOrders] = useState([]);
  const load = async () => setOrders(await orderService.list());
  useEffect(() => { load(); }, []);
  const update = async (id, status) => { await orderService.updateStatus(id, { status, trackingNote: `Order is ${status.toLowerCase()}` }); load(); };
  return <Container className="py-4"><h1 className="h3">Order Management</h1><div className="table-card table-responsive">
    <Table hover><thead><tr><th>Order</th><th>Total</th><th>Status</th><th>Tracking</th><th>Update</th></tr></thead><tbody>{orders.map((o) => <tr key={o.id}><td>{o.orderNumber}</td><td>${Number(o.totalAmount).toFixed(2)}</td><td>{o.status}</td><td>{o.trackingNote}</td><td><Form.Select value={o.status} onChange={(e) => update(o.id, e.target.value)}>{['PENDING','PROCESSING','SHIPPED','DELIVERED','CANCELLED'].map((s) => <option key={s}>{s}</option>)}</Form.Select></td></tr>)}</tbody></Table>
    <Button variant="outline-secondary" onClick={load}>Refresh</Button>
  </div></Container>;
}

