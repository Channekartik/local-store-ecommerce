import { Alert, Button, Col, Container, Form, Pagination, Row } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import ProductGrid from '../components/ProductGrid.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { productService } from '../services/productService.js';
import { cartService } from '../services/cartService.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProductListingPage() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 0, totalPages: 0 });
  const [filters, setFilters] = useState({ search: '', category: '', minPrice: '', maxPrice: '', sort: 'name,asc' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const { isAuthenticated, isAdmin } = useAuth();

  const load = async (page = 0) => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries({ ...filters, page, size: 8 }).filter(([, v]) => v !== ''));
    const data = await productService.list(params);
    setProducts(data.content || []);
    setMeta({ page: data.number || 0, totalPages: data.totalPages || 0 });
    setLoading(false);
  };

  useEffect(() => { load(0); }, []);

  const add = async (id) => {
    if (!isAuthenticated) return setMessage('Please login to add items to cart.');
    await cartService.add(id, 1);
    setMessage('Product added to cart.');
  };

  return <Container className="py-4">
    <div className="toolbar mb-4">
      <Form onSubmit={(e) => { e.preventDefault(); load(0); }}>
        <Row className="g-2">
          <Col md={3}><Form.Control placeholder="Search products" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} /></Col>
          <Col md={2}><Form.Control placeholder="Category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} /></Col>
          <Col md={2}><Form.Control type="number" placeholder="Min price" value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} /></Col>
          <Col md={2}><Form.Control type="number" placeholder="Max price" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} /></Col>
          <Col md={2}><Form.Select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}><option value="name,asc">Name A-Z</option><option value="price,asc">Price Low</option><option value="price,desc">Price High</option><option value="createdAt,desc">Newest</option></Form.Select></Col>
          <Col md={1}><Button type="submit" className="w-100">Filter</Button></Col>
        </Row>
      </Form>
    </div>
    {message && <Alert variant="info">{message}</Alert>}
    {loading ? <LoadingSpinner /> : <ProductGrid products={products} onAdd={!isAdmin ? add : null} />}
    <Pagination className="mt-4">{Array.from({ length: meta.totalPages }, (_, i) => <Pagination.Item key={i} active={i === meta.page} onClick={() => load(i)}>{i + 1}</Pagination.Item>)}</Pagination>
  </Container>;
}

