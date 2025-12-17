import './UI.css';

const LoadMoreButtons = ({ onLoadMore }) => {
  return (
    <div className="load-more-buttons">
      <button onClick={() => onLoadMore(8)} className="load-btn">
        Загрузить 8 продуктов
      </button>
      <button onClick={() => onLoadMore(16)} className="load-btn">
        Загрузить 16 продуктов
      </button>
      <button onClick={() => onLoadMore(0)} className="load-btn">
        Загрузить все продукты
      </button>
    </div>
  );
};

export default LoadMoreButtons;