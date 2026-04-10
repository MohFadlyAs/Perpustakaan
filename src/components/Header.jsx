import React from 'react';

const Header = () => {
  return (
    <header className="header glass-panel">
      <div className="container header-container">
        <div className="logo">
          <span className="logo-icon">&#10022;</span>
          <span>DigiLib</span>
        </div>
        
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#books">Catalog</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>
        
        <div className="user-actions">
          <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
