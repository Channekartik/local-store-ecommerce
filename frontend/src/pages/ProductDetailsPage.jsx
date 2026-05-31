import { Alert, Button, Col, Container, Form, Image, Row } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { productService } from '../services/productService.js';
import { cartService } from '../services/cartService.js';
import { reviewService } from '../services/reviewService.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [message, setMessage] = useState('');
  const { isAuthenticated, isAdmin } = useAuth();

  const load = async () => {
    setProduct(await productService.get(id));
    setReviews(await reviewService.byProduct(id));
  };

  useEffect(() => { load(); }, [id]);
  if (!product) return <LoadingSpinner />;

  const submitReview = async (e) => {
    e.preventDefault();
    await reviewService.create({ ...review, productId: Number(id) });
    setReview({ rating: 5, comment: '' });
    load();
  };

  return <Container className="py-4">
    {message && <Alert variant="success">{message}</Alert>}
    <Row className="g-4">
      <Col md={6}><Image rounded className="detail-image" src={product.imageUrl || 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1000&q=80'} /></Col>
      <Col md={6}>
        <h1>{product.name}</h1><p className="text-muted">{product.category}</p><p>{product.description}</p>
        <h2 className="h4">${Number(product.price).toFixed(2)}</h2>
        <p className="rating">{Number(product.averageRating || 0).toFixed(1)} rating ({product.reviewCount} reviews)</p>
        {!isAdmin && <Button disabled={!isAuthenticated || product.stockQuantity < 1} onClick={async () => { await cartService.add(product.id, 1); setMessage('Added to cart.'); }}>Add to Cart</Button>}
      </Col>
    </Row>
    <section className="mt-5">
      <h2 className="h4">Reviews</h2>
      {isAuthenticated && !isAdmin && <Form onSubmit={submitReview} className="panel mb-3">
        <Row className="g-2"><Col md={2}><Form.Select value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>{[5,4,3,2,1].map((r) => <option key={r}>{r}</option>)}</Form.Select></Col>
        <Col md={8}><Form.Control required placeholder="Share your experience" value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} /></Col>
        <Col md={2}><Button type="submit" className="w-100">Post</Button></Col></Row>
      </Form>}
      {reviews.map((r) => <div className="panel mb-2" key={r.id}><strong>{r.username}</strong> <span className="rating">{r.rating}/5</span><p className="mb-0">{r.comment}</p></div>)}
    </section>
  </Container>;
}
