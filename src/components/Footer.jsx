import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaPinterestP } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="30" cy="30" r="27" fill="none" stroke="#D8CBAE" strokeWidth="1.5" />
                <circle cx="30" cy="30" r="23" fill="none" stroke="#D8CBAE" strokeWidth="0.75" />
                <text x="30" y="37" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="20" fill="#D8CBAE">R&P</text>
              </svg>
              <span className="footer-logo-text">Rings &amp; Promises</span>
            </div>
            <p className="footer-tagline">Event management specializing in weddings and celebrations — planned with care, from the first promise to the final dance.</p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <a href="#specialization">Specialization</a>
            <a href="#gallery">Gallery</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-contact">
            <h4>Get in Touch</h4>
            <p>hello@ringsandpromises.com</p>
            <p>+91 86107 35440</p>
            <p>Tirunelveli, Tamil Nadu, India</p>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="https://www.instagram.com/ringsandpromises__events/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon"><FaInstagram /></a>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon"><FaFacebookF /></a>
              <a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="social-icon"><FaPinterestP /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Rings &amp; Promises. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}