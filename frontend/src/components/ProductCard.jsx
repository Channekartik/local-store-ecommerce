import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img className="product-image" variant="top" src={product.imageUrl || 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=900&q=80'} />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between gap-2">
          <Card.Title className="h6">{product.name}</Card.Title>
          <span className="rating">{Number(product.averageRating || 0).toFixed(1)}</span>
        </div>
        <Card.Text className="text-muted small flex-grow-1">{product.description?.slice(0, 96)}...</Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <strong>${Number(product.price).toFixed(2)}</strong>
          <span className="badge text-bg-light">{product.category}</span>
        </div>
        <div className="d-grid gap-2 mt-3">
          <Button as={Link} to={`/products/${product.id}`} variant="outline-primary">View Details</Button>
          {onAdd && <Button onClick={() => onAdd(product.id)} disabled={product.stockQuantity < 1}>Add to Cart</Button>}
        </div>
      </Card.Body>
    </Card>
  );
}

