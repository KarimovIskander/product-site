import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { localStorageService } from '../services/localStorageService';
import './EditProductPage.css';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = parseInt(id);
  
  const product = useMemo(() => {
    return localStorageService
      .getCreatedProducts()
      .find(p => p.id === productId);
  }, [productId]);
  
  const [formData, setFormData] = useState(() => {
    if (product) {
      return {
        title: product.title || '',
        price: product.price?.toString() || '',
        description: product.description || '',
        published: product.published || false,
      };
    }
    return {
      title: '',
      price: '',
      description: '',
      published: false,
    };
  });
  
  const [errors, setErrors] = useState({});
  const [productFound] = useState(!!product);

  useState(() => {
    if (!product) {
      alert('Продукт не найден');
      navigate('/products');
    }
  });

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Требуется название';
    }
    
    if (!formData.price || Number(formData.price) <= 0) {
      newErrors.price = 'Цена должна быть больше 0';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Требуется описание';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const updatedProduct = {
      title: formData.title,
      price: Number(formData.price),
      description: formData.description,
      published: formData.published,
      updatedAt: new Date().toISOString(),
    };

    localStorageService.updateCreatedProduct(productId, updatedProduct);
    alert('Продукт усешно обновлен!');
    navigate('/products');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleDelete = () => {
    if (window.confirm('Вы уверены, что хотите удалить этот продукт?')) {
      localStorageService.deleteCreatedProduct(productId);
      alert('Продукт успешно удален!');
      navigate('/products');
    }
  };

  if (!productFound) {
    return (
      <div className="loading">
        <p>Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="edit-product-page">
      <div className="page-header">
        <h1>Редактировать продукт {productId}</h1>
        <button onClick={handleDelete} className="delete-button">
          Удалить продукт
        </button>
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="title">Название *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
            placeholder="Укажите название"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Цена *</label>
          <div className="price-input">
            <span className="currency">$</span>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              step="0.01"
              min="0"
              className={errors.price ? 'error' : ''}
              placeholder="0.00"
            />
          </div>
          {errors.price && <span className="error-message">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Описание *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="6"
            className={errors.description ? 'error' : ''}
            placeholder="Укажите описание..."
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
        </div>

        <div className="form-group checkbox-group">
          <label htmlFor="published" className="switch-label">
            <div className="switch-container">
              <input
                type="checkbox"
                id="published"
                name="published"
                checked={formData.published}
                onChange={handleChange}
                className="switch-input"
              />
              <span className="switch-slider"></span>
            </div>
            <span className="switch-text">
              {formData.published ? 'Опубликованный' : 'Draft'}
            </span>
          </label>
          <p className="hint">
            Опубликованные продукты видны и в основном списке
          </p>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Обновить продукт
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="cancel-btn"
          >
            Отменить
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;
