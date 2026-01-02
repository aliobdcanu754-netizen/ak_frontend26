import React from 'react';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          &copy; 2025 AK Trading Broker. All rights reserved. 
          <br />
          <span style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
            Done By Ali Radi & Khaled Hamdan
          </span>
        </p>
        
        <div className="social-icons">
    
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="icon-link"
            style={{ color: '#1877F2' }} 
          >
            <FaFacebookF />
          </a>

        
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="icon-link"
            style={{ color: '#E4405F' }} 
          >
            <FaInstagram />
          </a>

    
          <a 
            href="https://whatsapp.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="icon-link"
            style={{ color: '#25D366' }} 
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;