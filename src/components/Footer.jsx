import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer relative overflow-hidden">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg
                viewBox="0 0 60 60"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle
                  cx="30"
                  cy="30"
                  r="27"
                  fill="none"
                  stroke="#D8CBAE"
                  strokeWidth="1.5"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="23"
                  fill="none"
                  stroke="#D8CBAE"
                  strokeWidth="0.75"
                />
                <text
                  x="30"
                  y="37"
                  textAnchor="middle"
                  fontFamily="'Playfair Display', serif"
                  fontSize="20"
                  fill="#D8CBAE"
                >
                  R&P
                </text>
              </svg>
              <span className="footer-logo-text">Rings &amp; Promises</span>
            </div>
            <p className="footer-tagline">
              Event management specializing in weddings and celebrations —
              planned with care, from the first promise to the final dance.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/specialization">Specialization</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-contact">
            <h4>Get in Touch</h4>

            <a
              style={{ textDecoration: "underline" }}
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@ringsandpromises.com&su=Event%20Enquiry"
              target="_blank"
              rel="noopener noreferrer"
            >
              hello@ringsandpromises.com
            </a>

            <a style={{ textDecoration: "underline" }} href="tel:+918610735440">
              +91 86107 35440
            </a>

            <a
              style={{ textDecoration: "underline" }}
              href="https://maps.app.goo.gl/Mx5y81WPpKBbkbtc8?g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tirunelveli, Tamil Nadu, India
            </a>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a
                href="https://www.instagram.com/ringsandpromises__events/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <FaInstagram />
              </a>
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
