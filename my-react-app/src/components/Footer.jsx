import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>E-Shop</h3>
          <p>Your trusted ecommerce destination for fashion and electronics.</p>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/products">Products</Link>
          </div>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <p>Email: support@eshop.com</p>
          <p>Phone: +1 202 555 0123</p>
        </div>
      </div>
      <p className="footer-bottom">© 2026 E-Shop. All rights reserved.</p>
    </footer>
  );
}

export default Footer;