import { Button, Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Container>
          <Row>
            <Col lg={7}>
              <h1 className="display-4 fw-bold">Local Store E-Commerce</h1>
              <p className="lead">Browse groceries, home essentials, and daily favorites from your neighborhood store.</p>
              <Button as={Link} to="/products" size="lg" variant="light">Shop Products</Button>
            </Col>
          </Row>
        </Container>
      </section>
      <Container className="py-5">
        <Row className="g-4">
          {['Fresh catalog', 'Secure checkout', 'Order tracking'].map((title) => (
            <Col md={4} key={title}><div className="panel h-100"><h3 className="h5">{title}</h3><p className="mb-0 text-muted">A simple, responsive buying experience for local customers.</p></div></Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

