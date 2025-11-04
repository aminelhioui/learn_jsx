import product from './product';

// Ce composant gere l'affichage de l'image produit.
const Image = () => (
  <img
    className="product-visual card-img-top"
    src={product.image}
    alt={`Visuel du produit ${product.name}`}
  />
);

export default Image;
