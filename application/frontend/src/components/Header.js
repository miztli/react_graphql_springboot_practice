import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <Link to="/">
        <h1>My react test app</h1>
      </Link>
    </header>
  );
}

export default Header;
