import { Link } from 'react-router-dom';
import AuthButton from '../AuthButton';
import { useAuth } from '../../hooks/useAuth'; 
import './UI2.css';

const Header = () => {
  const { isAuthenticated, username } = useAuth();

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">Product Manager</Link>
      </div>
      <nav className="nav">
        <Link to="/">На главную</Link>
        <Link to="/products">Продукт</Link>
        <Link to="/create-product">Создать</Link>
      </nav>
      <div className="auth-section">
        {isAuthenticated && (
          <span className="username-display">
            Привет  {username || 'User'}
          </span>
        )}
        <AuthButton />
      </div>
    </header>
  );
};

export default Header;