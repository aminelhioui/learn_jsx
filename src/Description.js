import product from './product';

// Ce composant resume les arguments marketing du produit.
const Description = () => (
  <p className="product-description">{product.description}</p>
);

export default Description;
