import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header sticky top-0 bg-white/95 backdrop-blur-md">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <svg className="logo-emblem" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="30" cy="30" r="27" fill="none" stroke="#B08D57" strokeWidth="1.5" />
            <circle cx="30" cy="30" r="23" fill="none" stroke="#B08D57" strokeWidth="0.75" />
            <text x="30" y="37" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="20" fill="#B08D57">R&P</text>
          </svg>
          <div className="logo-text">
            <span className="logo-title">Rings &amp; Promises</span>
            <span className="logo-tagline">Event Management — Weddings &amp; Celebrations</span>
          </div>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`header-right ${isMenuOpen ? 'is-open' : ''}`}>
          <nav className="main-nav">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/specialization" onClick={closeMenu}>Specialization</Link>
            <Link to="/gallery" onClick={closeMenu}>Gallery</Link>
            <Link to="/about" onClick={closeMenu}>About Us</Link>
          </nav>

          <Link to="/contact" className="contact-btn" onClick={closeMenu}>
            Contact Us <span className="arrow">↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
