import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './HomePage.css';

function HomePage() {
  return (
    <div className="page-container">
      <Header />
      <main className="content">
        <div className="product-showcase">
          <h2>HOME</h2>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
