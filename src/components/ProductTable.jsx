import { Link } from 'react-router-dom';
import './UI.css';

const ProductTable = ({ products, onDelete, onRefresh }) => {
  return (
    <div className="product-table">
      <button onClick={onRefresh} className="refresh-btn">
        Обновить
      </button>
      
      {products.length === 0 ? (
        <div className="no-data-message">
          Не создано никаких продуктов. Создайте новый!
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Название</th>
                <th>Цена</th>
                <th>Описание</th>
                <th>Опубликован</th>
                <th>Созданный</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.title}</td>
                  <td>${product.price}</td>
                  <td className="description">
                    {product.description?.substring(0, 50)}...
                  </td>
                  <td>
                    <span className={`status ${product.published ? 'published' : 'draft'}`}>
                      {product.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td>{new Date(product.createdAt).toLocaleDateString()}</td>
                  <td className="actions">
                    <Link to={`/edit-product/${product.id}`} className="edit-btn">
                      Редактировать
                    </Link>
                    <button
                      onClick={() => onDelete(product.id)}
                      className="delete-btn"
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductTable;