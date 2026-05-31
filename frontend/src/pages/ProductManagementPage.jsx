import { Alert, Button, Container, Form, Modal, Table } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { productService } from '../services/productService.js';

const empty = { name: '', description: '', category: '', price: '', stockQuantity: '', imageUrl: '' };

export default function ProductManagementPage() {
  const [products, setProducts] = useState([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const load = async () => setProducts((await productService.list({ size: 100, sort: 'createdAt,desc' })).content || []);
  useEffect(() => { load(); }, []);

  const edit = (product) => { setForm(product || empty); setShow(true); };
  const save = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stockQuantity: Number(form.stockQuantity) };
    try { form.id ? await productService.update(form.id, payload) : await productService.create(payload); setShow(false); await load(); } catch (err) { setError(err.response?.data?.message || 'Save failed'); }
  };
  const remove = async (id) => { await productService.remove(id); load(); };

  return <Container className="py-4"><div className="d-flex justify-content-between align-items-center mb-3"><h1 className="h3">Product Management</h1><Button onClick={() => edit(null)}>Add Product</Button></div>{error && <Alert variant="danger">{error}</Alert>}
    <div className="table-card table-responsive"><Table hover><thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>{products.map((p) => <tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td>${Number(p.price).toFixed(2)}</td><td>{p.stockQuantity}</td><td className="text-end"><Button size="sm" variant="outline-primary" onClick={() => edit(p)}>Edit</Button> <Button size="sm" variant="outline-danger" onClick={() => remove(p.id)}>Delete</Button></td></tr>)}</tbody></Table></div>
    <Modal show={show} onHide={() => setShow(false)}><Form onSubmit={save}><Modal.Header closeButton><Modal.Title>{form.id ? 'Edit Product' : 'Add Product'}</Modal.Title></Modal.Header><Modal.Body>
      {['name','description','category','imageUrl'].map((f) => <Form.Group className="mb-3" key={f}><Form.Label>{f}</Form.Label><Form.Control required={f !== 'imageUrl'} as={f === 'description' ? 'textarea' : 'input'} value={form[f] || ''} onChange={(e) => setForm({ ...form, [f]: e.target.value })} /></Form.Group>)}
      <Form.Group className="mb-3"><Form.Label>price</Form.Label><Form.Control type="number" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>stockQuantity</Form.Label><Form.Control type="number" required value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })} /></Form.Group>
    </Modal.Body><Modal.Footer><Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button><Button type="submit">Save</Button></Modal.Footer></Form></Modal>
  </Container>;
}

