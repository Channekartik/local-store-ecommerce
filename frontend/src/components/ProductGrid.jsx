import { Col, Row } from 'react-bootstrap';
import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, onAdd }) {
  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col md={6} lg={4} xl={3} key={product.id}>
          <ProductCard product={product} onAdd={onAdd} />
        </Col>
      ))}
    </Row>
  );
}

