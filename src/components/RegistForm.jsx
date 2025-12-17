import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import './UI.css';

const RegForm = ({ onClose, onSwitchToLogin }) => {
  const { login } = useAuth(); 
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availability, setAvailability] = useState({
    username: null,
    email: null
  });

  useEffect(() => {
    const checkAvailability = async () => {
      if (formData.username.length >= 3) {
        const { usernameExists } = authService.checkUserExists(formData.username, '');
        setAvailability(prev => ({
          ...prev,
          username: !usernameExists
        }));
      }
      
      if (formData.email.includes('@')) {
        const { emailExists } = authService.checkUserExists('', formData.email);
        setAvailability(prev => ({
          ...prev,
          email: !emailExists
        }));
      }
    };
    
    const timer = setTimeout(checkAvailability, 500);
    return () => clearTimeout(timer);
  }, [formData.username, formData.email]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Введите имя пользователя';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Имя должно содержать минимум 3 символа';
    } else if (formData.username.length > 20) {
      newErrors.username = 'Имя не должно превышать 20 символов';
    } 
    
    if (!formData.email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Введите пароль';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен содержать минимум 6 символов';
    } else if (formData.password.length > 50) {
      newErrors.password = 'Пароль не должен превышать 50 символов';
    } 
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }  
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (availability.username === false) {
      setErrors({ ...errors, username: 'Имя пользователя уже занято' });
      return;
    }
    
    if (availability.email === false) {
      setErrors({ ...errors, email: 'Email уже зарегистрирован' });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const newUser = await authService.registerWithProvider({
        username: formData.username,
        email: formData.email,
        password: formData.password
      }, login); 
      
      alert(`Регистрация прошла успешно! Добро пожаловать, ${newUser.username}!`);
      onClose();
      
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Регистрация</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="reg-username">
              Имя пользователя
            </label>
            <input
              type="text"
              id="reg-username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Придумайте имя пользователя"
              className={`${errors.username ? 'error' : ''} ${
                availability.username ? 'valid' : availability.username === false ? 'invalid' : ''
              }`}
              maxLength="20"
            />
            {errors.username && <span className="field-error">{errors.username}</span>}
            <div className="hint">
              От 3 до 20 символов.
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="reg-email">
              Почта
            </label>
            <input
              type="email"
              id="reg-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Введите ваш email"
              className={`${errors.email ? 'error' : ''} ${
                availability.email ? 'valid' : availability.email === false ? 'invalid' : ''
              }`}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="reg-password">Пароль</label>
            <input
              type="password"
              id="reg-password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Придумайте надежный пароль"
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
            <div className="password-strength">
              <div className={`strength-bar ${formData.password.length >= 6 ? 'active' : ''}`}></div>
            </div>
            <div className="hint">
              Минимум 6 символов.
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="reg-confirm-password">Подтвердите пароль</label>
            <input
              type="password"
              id="reg-confirm-password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Повторите пароль"
              className={errors.confirmPassword ? 'error' : ''}
            />
            {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
          </div>
          
          {errors.submit && <div className="error-message">{errors.submit}</div>}
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Регистрация...' : 'Зарегистрироваться'}
            </button>
            
            <div className="auth-switch">
              <span>Уже есть аккаунт?</span>
              <button 
                type="button" 
                className="btn-link"
                onClick={onSwitchToLogin}
              >
                Войти
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegForm;