import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { GET_PRODUCTS, GET_FACTORIES } from '../graphql/queries';
import { CREATE_PRODUCT, DELETE_PRODUCT } from '../graphql/mutations';
import './ProductsPage.css';

function ProductsPage() {
  const [formData, setFormData] = useState({ name: '', price: '', factoryId: '' });
  const [formErrors, setFormErrors] = useState({ name: '', price: '', factoryId: '' });
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { loading, error, data } = useQuery(GET_PRODUCTS);
  const { loading: factoriesLoading, data: factoriesData } = useQuery(GET_FACTORIES);

  const [createProduct, { loading: submitting }] = useMutation(CREATE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  const [deleteProduct] = useMutation(DELETE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  const products = data?.products || [];
  const factories = factoriesData?.factories || [];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormErrors({ ...formErrors, [name]: '' });
    setSubmitError('');
    setSubmitSuccess(false);
  };

  const validateForm = () => {
    const errors = { name: '', price: '', factoryId: '' };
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

    if (!formData.factoryId) {
      errors.factoryId = 'Factory is required';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitError('');
    setSubmitSuccess(false);

    try {
      await createProduct({
        variables: {
          input: {
            name: formData.name,
            price: Number.parseFloat(formData.price),
            factoryId: formData.factoryId,
          },
        },
      });

      setFormData({ name: '', price: '', factoryId: '' });
      setSubmitSuccess(true);
    } catch (err) {
      setSubmitError(err.message);
    }
  };

  const handleDelete = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await deleteProduct({
        variables: { id: productId },
      });
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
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

              <div className="form-group">
                <label htmlFor="factoryId">Factory</label>
                <select
                  id="factoryId"
                  name="factoryId"
                  value={formData.factoryId}
                  onChange={handleInputChange}
                  className={formErrors.factoryId ? 'error-input' : ''}
                  disabled={factoriesLoading}
                >
                  <option value="">Select a factory</option>
                  {factories.map(factory => (
                    <option key={factory.id} value={factory.id}>
                      {factory.name}
                    </option>
                  ))}
                </select>
                {formErrors.factoryId && (
                  <span className="field-error">{formErrors.factoryId}</span>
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
            {error && <p className="error">Error: {error.message}</p>}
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
                      {product.factory && (
                        <div className="factory-info">
                          <span className="product-factory">
                            Factory: {product.factory.name}
                          </span>
                        </div>
                      )}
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
