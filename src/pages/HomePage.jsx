import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Добро пожаловать</h1>
        <p className="subtitle">
          Приложение для эффективного управления вашими продуктами
        </p>
        
        <div className="cta-buttons">
          <Link to="/products" className="cta-button primary">
            Найти продукт
          </Link>
          <Link to="/create-product" className="cta-button secondary">
            Создать новый продукт
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Особенности</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Список продуктов</h3>
            <p>
              Просматривайте продукты из внешнего API и управляйте созданными вами продуктами в отдельных вкладках.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">➕</div>
            <h3>Создать продукт</h3>
            <p>
              Добавляйте новые продукты с подробной информацией, ценами и статусом публикации. Все данные проверяются.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Редактируйте и обновляйте</h3>
            <p>
              Изменяйте существующие продукты, обновляйте цены, описания и переключайте статус публикации.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🗑️</div>
            <h3>Безопасное удаление</h3>
            <p>
              Удаляйте продукты с диалоговыми окнами подтверждения, чтобы предотвратить случайную потерю данных.
            </p>
          </div>
        </div>
      </section>

      <section className="quick-stats">
        <h2>С чего начать?</h2>
        <ol className="steps">
          <li>
            <strong>Просмотреть продукты</strong> - Нажмите "Просмотреть продукты", чтобы увидеть доступные продукты
          </li>
          <li>
            <strong>Создать свой собственный продукт</strong> - Добавляйте новые продукты, используя форму
          </li>
          <li>
            <strong>Управление</strong> - Редактируйте, обновляйте или удаляйте продукты по мере необходимости
          </li>
          <li>
            <strong>Аутентификация</strong> - Используйте кнопку входа для аутентификации
          </li>
        </ol>
      </section>
    </div>
  );
};

export default HomePage;