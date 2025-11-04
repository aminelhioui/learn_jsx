import './App.css';
import { Card, Col, Container, Row } from 'react-bootstrap';

import Description from './Description';
import Name from './Name';
import Price from './Price';
import ProductImage from './Image';

// Prenom defini ici pour personnaliser la salutation.
const firstName = 'Amine';

// Visuel affiche uniquement si un prenom est connu.
const greetingImageUrl = `${process.env.PUBLIC_URL}/amine.jpg`;

function App() {
  // On verifie si un prenom est disponible pour adapter les rendus conditionnels.
  const hasName = typeof firstName === 'string' && firstName.trim().length > 0;
  // Message final affiche dans la zone de salutation.
  const greetingMessage = hasName ? `Hello, ${firstName}` : 'Hello, there !';

  return (
    <div className="App">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="product-card shadow-lg border-0">
              <ProductImage />
              <Card.Body>
                <Name />
                <Price />
                <Description />
              </Card.Body>
            </Card>
            <div className="greeting-wrapper text-center mt-4">
              <p className="greeting-text">{greetingMessage}</p>
              {hasName && (
                <img
                  className="greeting-image"
                  src={greetingImageUrl}
                  alt={`Portrait de ${firstName}`}
                />
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
