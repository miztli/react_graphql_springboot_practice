import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './HomePage.css';

function HomePage() {
  return (
    <div className="page-container">
      <Header />
      <main className="content">
        <div className="product-showcase">
          <h2>Featured Product</h2>
          <Link to="/product" className="product-link">
            <img
              src="https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Nike+Air+Max+90"
              alt="Featured Product"
              className="product-image"
            />
            <p className="product-caption">Click to view product details</p>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
