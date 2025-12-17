import { Link } from 'react-router-dom';
import './UI.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <div className="product-image">
          <img src={product.thumbnail || '/placeholder.jpg'} alt={product.title} />
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-price">${product.price}</p>
          {product.rating && (
            <div className="product-rating">
              ⭐ {product.rating} / 5
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;