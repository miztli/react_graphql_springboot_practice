import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductsPage.css';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '' });
  const [formErrors, setFormErrors] = useState({ name: '', price: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const fetchProducts = () => {
    console.log('Fetching products from API');
    setLoading(true);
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
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormErrors({ ...formErrors, [name]: '' });
    setSubmitError('');
    setSubmitSuccess(false);
  };

  const validateForm = () => {
    const errors = { name: '', price: '' };
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = 'Product name is required';
      isValid = false;
    }

    if (!formData.price.trim()) {
      errors.price = 'Price is required';
      isValid = false;
    } else if (Number.parseFloat(formData.price) <= 0) {
      errors.price = 'Price must be greater than 0';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    fetch('http://localhost:8080/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        price: Number.parseFloat(formData.price)
      })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to create product');
        }
        return response.json();
      })
      .then(() => {
        setFormData({ name: '', price: '' });
        setSubmitSuccess(true);
        setSubmitting(false);
        fetchProducts();
      })
      .catch(err => {
        setSubmitError(err.message);
        setSubmitting(false);
      });
  };

  const handleDelete = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    fetch(`http://localhost:8080/products/${productId}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to delete product');
        }
        fetchProducts();
      })
      .catch(err => {
        alert(`Error: ${err.message}`);
      });
  };

  return (
    <div className="page-container">
      <Header />
      <main className="content">
        <div className="page-content-wrapper">
          <div className="form-container">
            <h2>Add New Product</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Product Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={formErrors.name ? 'error-input' : ''}
                />
                {formErrors.name && (
                  <span className="field-error">{formErrors.name}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="price">Price</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  className={formErrors.price ? 'error-input' : ''}
                />
                {formErrors.price && (
                  <span className="field-error">{formErrors.price}</span>
                )}
              </div>

              <button type="submit" disabled={submitting}>
                {submitting ? 'Creating...' : 'Create Product'}
              </button>

              {submitSuccess && (
                <div className="success-message">Product created successfully!</div>
              )}
              {submitError && (
                <div className="submit-error">Error: {submitError}</div>
              )}
            </form>
          </div>

          <div className="products-container">
            <h2>Products</h2>
            {loading && <p className="loading">Loading products...</p>}
            {error && <p className="error">Error: {error}</p>}
            {products.length > 0 && (
              <div id="products-grid" className="products-grid">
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
                    <button
                      className="delete-button"
                      onClick={(e) => handleDelete(e, product.id)}
                      aria-label="Delete product"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                    </button>
                  </Link>
                ))}
              </div>
            )}
            {!loading && !error && products.length === 0 && (
              <p className="no-products">No products available.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProductsPage;
