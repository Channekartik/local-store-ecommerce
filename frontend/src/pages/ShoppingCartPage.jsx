import { Alert, Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CartItem from '../components/CartItem.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { cartService } from '../services/cartService.js';

export default function ShoppingCartPage() {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState('');
  const load = async () => setCart(await cartService.get());
  useEffect(() => { load(); }, []);
  if (!cart) return <LoadingSpinner />;

  const update = async (productId, quantity) => {
    if (quantity < 1) return;
    try { setCart(await cartService.update(productId, quantity)); } catch (err) { setError(err.response?.data?.message || 'Update failed'); }
  };

  const remove = async (productId) => setCart(await cartService.remove(productId));

  return <Container className="py-4">
    <h1 className="h3">Shopping Cart</h1>{error && <Alert variant="danger">{error}</Alert>}
    <div className="table-card">{cart.items.length === 0 ? <p className="mb-0">Your cart is empty.</p> : cart.items.map((item) => <CartItem key={item.productId} item={item} onUpdate={update} onRemove={remove} />)}</div>
    <div className="text-end mt-3"><h2 className="h4">Total: ${Number(cart.total).toFixed(2)}</h2><Button as={Link} to="/checkout" disabled={cart.items.length === 0}>Checkout</Button></div>
  </Container>;
}

