import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import LoginForm from './LoginForm';
import RegForm from './RegistForm';
import './UI.css';

const AuthButton = () => {
  const { isAuthenticated, logout } = useAuth();
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div className="auth-section">
      {isAuthenticated ? (
        <button
          onClick={logout}
          className="auth-btn logout"
        >
          Выйти
        </button>
      ) : (
        <>
          <button
            onClick={() => setActiveModal('login')}
            className="auth-btn login"
          >
            Войти
          </button>
          <button
            onClick={() => setActiveModal('register')}
            className="auth-btn register"
          >
            Регистрация
          </button>
        </>
      )}
      {activeModal === 'login' && (
        <LoginForm onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'register' && (
        <RegForm onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
};

export default AuthButton;