import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductPage.css';

function ProductPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/products/1')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch product');
        }
        return response.json();
      })
      .then(data => {
        setProduct(data);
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
        <div className="product-details">
          <h2>Product Details</h2>
          {loading && <p className="loading">Loading product...</p>}
          {error && <p className="error">Error: {error}</p>}
          {product && (
            <div className="product-card">
              <div className="product-info">
                <div className="info-row">
                  <span className="label">ID:</span>
                  <span className="value">{product.id}</span>
                </div>
                <div className="info-row">
                  <span className="label">Name:</span>
                  <span className="value">{product.name}</span>
                </div>
                <div className="info-row">
                  <span className="label">Price:</span>
                  <span className="value price">${product.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProductPage;
