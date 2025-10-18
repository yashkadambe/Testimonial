import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} TestimonialHub. All rights reserved.</p>
        <div className="footer-links">
          <a href="#" aria-label="Privacy">Privacy</a>
          <a href="#" aria-label="Terms">Terms</a>
          <a href="#" aria-label="Contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



