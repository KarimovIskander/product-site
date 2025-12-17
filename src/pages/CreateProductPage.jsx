import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { localStorageService } from '../services/localStorageService';
import './CreateProductPage.css';

const CreateProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    published: false,
  });
  const [errors, setErrors] = useState({});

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

    const product = {
      ...formData,
      price: Number(formData.price),
      createdAt: new Date().toISOString(),
    };

    localStorageService.saveCreatedProduct(product);
    alert('Продукт успешно создан!');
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

  return (
    <div className="create-product-page">
      <h1>Создать новый продукт</h1>
      
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Цена *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            step="0.01"
            min="0"
            className={errors.price ? 'error' : ''}
          />
          {errors.price && <span className="error-message">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Описание *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className={errors.description ? 'error' : ''}
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
        </div>

        <div className="form-group checkbox-group">
          <label htmlFor="published">
            <input
              type="checkbox"
              id="published"
              name="published"
              checked={formData.published}
              onChange={handleChange}
            />
            Опубликованный
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            Создать продукт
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

export default CreateProductPage;