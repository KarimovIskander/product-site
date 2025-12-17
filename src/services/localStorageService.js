const LOCAL_STORAGE_KEY = 'created_products';

export const localStorageService = {
  getCreatedProducts: () => {
    const products = localStorage.getItem(LOCAL_STORAGE_KEY);
    return products ? JSON.parse(products) : [];
  },

  saveCreatedProduct: (product) => {
    const products = localStorageService.getCreatedProducts();
    const newProduct = {
      ...product,
      id: Date.now(), 
      createdAt: new Date().toISOString(),
    };
    products.push(newProduct);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(products));
    return newProduct;
  },

  updateCreatedProduct: (id, updatedProduct) => {
    const products = localStorageService.getCreatedProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedProduct };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(products));
    }
    return products[index];
  },

  deleteCreatedProduct: (id) => {
    const products = localStorageService.getCreatedProducts();
    const filteredProducts = products.filter((p) => p.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filteredProducts));
  },
};