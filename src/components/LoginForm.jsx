import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import './UI.css';

const LoginForm = ({ onClose, onSwitchToRegister }) => {
  const { login } = useAuth(); 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!username.trim() || !password.trim()) {
      setError('Заполните все поля');
      return;
    }

    try {
      const user = await authService.loginWithProvider(username, password, login);
      
      onClose();
      
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Вход в систему</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-username">Имя пользователя или Email</label>
            <input
              type="text"
              id="login-username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
              placeholder="Введите имя пользователя или email"
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="login-password">Пароль</label>
            <input
              type="password"
              id="login-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Введите пароль"
            />
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Войти
            </button>
            
            <div className="auth-switch">
              <span>Нет аккаунта?</span>
              <button 
                type="button" 
                className="btn-link"
                onClick={onSwitchToRegister}
              >
                Зарегистрироваться
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;