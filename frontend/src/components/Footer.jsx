import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <Container className="d-flex flex-column flex-md-row justify-content-between gap-2">
        <span>Local Store E-Commerce</span>
        <span className="text-white-50">Fresh local products, fast checkout, reliable delivery.</span>
      </Container>
    </footer>
  );
}

