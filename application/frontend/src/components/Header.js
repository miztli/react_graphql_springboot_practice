import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' }
];

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/">
          <h1>My react test app</h1>
        </Link>
      </div>
      <nav className="header-nav">
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
