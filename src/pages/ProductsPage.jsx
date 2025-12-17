import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { localStorageService } from '../services/localStorageService';
import ProductCard from '../components/ProductCard';
import ProductTable from '../components/ProductTable';
import LoadMoreButtons from '../components/LoadMoreButtons';
import './ProductsPage.css';

const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [apiProducts, setApiProducts] = useState([]);
  const [createdProducts, setCreatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPublishedOnly, setShowPublishedOnly] = useState(false);

  useEffect(() => {
    loadApiProducts(8);
    loadCreatedProducts();
  }, []);

  const loadApiProducts = async (limit) => {
    setLoading(true);
    try {
      const data = await api.getProducts(limit);
      setApiProducts(data.products);
    } catch (error) {
      console.error('Ошибка создания продукта:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCreatedProducts = () => {
    const products = localStorageService.getCreatedProducts();
    setCreatedProducts(products);
  };

  const handleDeleteCreatedProduct = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить продукт?')) {
      localStorageService.deleteCreatedProduct(id);
      loadCreatedProducts();
    }
  };

  const filteredCreatedProducts = showPublishedOnly
    ? createdProducts.filter((p) => p.published)
    : createdProducts;

  return (
    <div className="products-page">
      <div className="tabs-container">
        <div className="tabs-header">
          <button 
            className={`submit-btn ${activeTab === 0 ? 'active' : ''}`}
            onClick={() => setActiveTab(0)}
          >
            API продукта
          </button>
          <button 
            className={`submit-btn ${activeTab === 1 ? 'active' : ''}`}
            onClick={() => setActiveTab(1)}
          >
            Созданные продукты
          </button>
        </div>
        
        <div className="tabs-content">
          {activeTab === 0 ? (
            <>
              <LoadMoreButtons onLoadMore={loadApiProducts} />
              
              {loading ? (
                <div className="loading">Загрузка...</div>
              ) : (
                <div className="products-grid">
                  {apiProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="filters">
                <label className="filter-label">
                  <input
                    type="checkbox"
                    checked={showPublishedOnly}
                    onChange={(e) => setShowPublishedOnly(e.target.checked)}
                    className="filter-checkbox"
                  />
                  Показать опубликованные
                </label>
              </div>
              
              <ProductTable
                products={filteredCreatedProducts}
                onDelete={handleDeleteCreatedProduct}
                onRefresh={loadCreatedProducts}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;