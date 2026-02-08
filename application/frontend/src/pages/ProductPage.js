import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { GET_PRODUCT } from '../graphql/queries';
import './ProductPage.css';

function ProductPage() {
  const { id } = useParams();
  const productId = id || '1';

  const { loading, error, data } = useQuery(GET_PRODUCT, {
    variables: { id: productId },
  });

  const product = data?.product;

  return (
    <div className="page-container">
      <Header />
      <main className="content">
        <div className="product-details">
          <h2>Product Details</h2>
          {loading && <p className="loading">Loading product...</p>}
          {error && <p className="error">Error: {error.message}</p>}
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
