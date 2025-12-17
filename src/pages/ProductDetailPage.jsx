import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        console.log('Fetching product ID:', id);
        const data = await api.getProduct(id);
        console.log('Product data:', data);
        setProduct(data);
      } catch (err) {
        console.error('Error details:', err);
        setError('Не удалось загрузить продукт');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchProduct();
    } else {
      setError('ID продукта не указан');
      setLoading(false);
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Вы уверены, что хотите удалить продукт?')) {
      try {
        await api.deleteProduct(id);
        alert('Удаление прошло успешно!');
        navigate('/products');
      } catch (err) {
        alert('Ошибка при удалении продукта');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="loading">Загрузка описания...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">{error}</div>
        <Link to="/products" className="back-button">
          ← Вернуться к продуктам
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Продукт не найден</h2>
        <Link to="/products" className="back-button">
          ← Вернуться к продуктам
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail-header">
        <Link to="/products" className="back-button">
          ← Вернуться
        </Link>
        <div className="header-actions">
          <Link to={`/edit-product/${id}`} className="edit-button">
            Редактировать
          </Link>
          <button onClick={handleDelete} className="delete-button">
            Удалить
          </button>
        </div>
      </div>

      <div className="product-detail-content">
        <div className="product-images">
          <div className="main-image">
            <img 
              src={product.thumbnail || '/placeholder.jpg'} 
              alt={product.title} 
              onError={(e) => {
                e.target.src = '/placeholder.jpg';
              }}
            />
          </div>
          {product.images && product.images.length > 0 && (
            <div className="image-gallery">
              {product.images.slice(0, 4).map((image, index) => (
                <img 
                  key={index} 
                  src={image} 
                  alt={`${product.title} ${index + 1}`}
                  onError={(e) => {
                    e.target.src = '/placeholder.jpg';
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-info">
          <h1 className="product-title">{product.title}</h1>
          
          <p className="product-category">
            Категория: <span>{product.category}</span>
          </p>
          
          {product.brand && (
            <p className="product-brand">
              Бренд: <span>{product.brand}</span>
            </p>
          )}

          <div className="product-price-section">
            <div className="price-main">
              <span className="current-price">${product.price}</span>
            </div>
          </div>

          {product.rating && (
            <div className="product-rating">
              <div className="stars">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
                <span className="rating-value">{product.rating}/5</span>
              </div>
            </div>
          )}

          <div className="product-description">
            <h3>Описание</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-specs">
            <h3>Характеристики</h3>
            <ul>
              <strong>Наличие:</strong> {product.stock} штук доступно
              <p></p>
              <strong>Рейтинг:</strong> {product.rating || 'Нет рейтинга'}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;