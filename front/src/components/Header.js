import React from 'react';
import './Header.css';
import icon from "../assets/icon1.png"


const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <img src={icon} alt="Trinity Logo" />
        </div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#our-story">Our Story</a>
          <a href="#contact">Contact</a>
          <a href="#signin">Se connecter</a>
          <a href="#shop" className="shop-btn">Shop</a>
        </nav>
      </div>
    </header>
  );
};


export default Header;


