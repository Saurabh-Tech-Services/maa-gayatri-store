import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaInstagram,
  FaPhoneAlt,
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaAngleRight,
  FaGlobe,
  FaHeart
} from 'react-icons/fa';
import { SiGooglemaps } from 'react-icons/si';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <footer className="footer">
      <div className="footer-content">

        {/* 1st Column: Logo, Trust & Guarantee */}
        <div className="footer-section footer-brand-section">
          <Link to="/" onClick={scrollToTop} className="footer-logo-link">
            <img
              src="/full-logo.png"
              alt="Maa Gayatri General Store"
              className="footer-logo-img"
            />
          </Link>

          <p className="footer-trust-text">
            Trust since 1992, we build lasting trust through quality,
            purity, and honest service for every family.
          </p>

          <div className="footer-guarantee-badge">
            <FaShieldAlt className="guarantee-icon" />
            <div className="guarantee-text">
              <strong>100% ORIGINAL guarantee</strong>
              <span>for all products at Maa Gayatri General Store</span>
            </div>
          </div>
        </div>

        {/* 2nd Column: Get to Know Us */}
        <div className="footer-section footer-links-section">
          <h4>Get to Know Us</h4>
          <Link to="/about" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>About Us</span>
          </Link>
          <Link to="/contact" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
          <Link to="/blog" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Blogs</span>
          </Link>
          <Link to="/service-areas" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Service Areas</span>
          </Link>
          <Link to="/b--g" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>------</span>
          </Link>
        </div>

        {/* 3rd Column: Customer Support */}
        <div className="footer-section footer-links-section">
          <h4>Customer Support</h4>
          <Link to="/faq" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>FAQs</span>
          </Link>
          <Link to="/help" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Help Centre</span>
          </Link>
          <Link to="/privacy" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Privacy Policy</span>
          </Link>
          <Link to="/cookie-policy" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Cookie Policy</span>
          </Link>
          <Link to="/terms" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Terms &amp; Conditions</span>
          </Link>
          <Link to="/return-policy" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Return &amp; Refund Policy</span>
          </Link>
          <Link to="/cancellation-policy" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Order Cancellation Policy</span>
          </Link>
          <Link to="/fssai" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>FSSAI Food Safety</span>
          </Link>
        </div>

        {/* 4th Column: Shop by */}
        <div className="footer-section footer-links-section">
          <h4>Shop by</h4>
          <Link to="/products/offers" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Offers</span>
          </Link>
          <Link to="/brands" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Brands</span>
          </Link>
          <Link to="/all-categories" onClick={scrollToTop} className="footer-nav-link">
            <FaAngleRight className="footer-link-arrow" aria-hidden="true" />
            <span>Categories</span>
          </Link>
        </div>

        {/* 5th Column: Contact Details */}
        <div className="footer-section footer-contact-section">
          <h4>Contact Details</h4>

          <p className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
            <span>NH 376, High School Road, Triveniganj, Supaul, Bihar, 852139</span>
          </p>

          <p className="contact-item">
            <FaPhoneAlt className="contact-icon" />
            <a href="tel:9006741663" className="contact-link">
              9006741663
            </a> /
            <a href="tel:6207995167" className="contact-link">
              6207995167
            </a>
          </p>

          <p className="contact-item">
            <FaClock className="contact-icon" />
            <span>Monday to Sunday (8AM to 10PM)</span>
          </p>

          <p className="contact-item">
            <FaEnvelope className="contact-icon" />
            <a href="mailto:support@maagayatristore.com" className="contact-link">
              support@maagayatristore.com
            </a>
          </p>

          <div className="footer-social-links">
            <a
              href="https://www.facebook.com/MaaGayatriStore"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn facebook"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>

            <a
              href="https://www.instagram.com/MaaGayatriStore"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn instagram"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://share.google/Y6fMdrLY2E4aGRhRK"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn gmap"
              aria-label="Google Maps Location"
            >
              <SiGooglemaps />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-copyright">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <Link to="/" onClick={scrollToTop} className="footer-bottom-link">
              Maa Gayatri General Store
            </Link>
            . All Rights Reserved.
          </p>
          <p className="footer-made-with">
            Made with <FaHeart className="footer-heart-icon" aria-label="love" /> for{' '}
            <Link to="/service-areas" onClick={scrollToTop} className="footer-bottom-link">
              Triveniganj
            </Link>
          </p>
        </div>

        <div className="footer-locale-options">
          <div className="footer-locale-pill">
            <FaGlobe className="locale-icon" aria-hidden="true" />
            <span className="locale-label">Country:</span>
            <strong>India</strong>
          </div>
          <div className="footer-locale-pill">
            <span className="locale-label">LN:</span>
            <strong>English</strong>
          </div>
        </div>

        <div className="footer-payment-icons">
          <img src="/footer/visa.png" alt="Visa" title="Visa" />
          <img src="/footer/master-card.png" alt="MasterCard" title="MasterCard" />
          <img src="/footer/rupay.png" alt="RuPay" title="RuPay" />
          <img src="/footer/upi.png" alt="UPI" title="UPI" />
          <img src="/footer/google-pay.png" alt="Google Pay" title="Google Pay" />
          <img src="/footer/paytm.png" alt="Paytm" title="Paytm" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
