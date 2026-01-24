import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductsPage.css';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching products from API');
    fetch('http://localhost:8080/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container">
      <Header />
      <main className="content">
        <div className="products-container">
          <h2>Products</h2>
          {loading && <p className="loading">Loading products...</p>}
          {error && <p className="error">Error: {error}</p>}
          {products.length > 0 && (
            <div className="products-grid">
              {products.map(product => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="product-item"
                >
                  <div className="product-content">
                    <h3>{product.name}</h3>
                    <div className="product-meta">
                      <span className="product-id">ID: {product.id}</span>
                      <span className="product-price">${product.price.toFixed(2)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {!loading && !error && products.length === 0 && (
            <p className="no-products">No products available.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProductsPage;
