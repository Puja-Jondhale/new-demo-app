import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-logo">🌸 FlowerShop</h2>
          <p className="footer-text">
            Fresh flowers delivered with love and care.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Flowers</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">About</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📧 support@flowershop.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Nashik, India</p>
        </div>

        <div className="footer-section">
          <h3>Newsletter</h3>
          <input
            type="email"
            placeholder="Enter email"
            className="footer-input"
          />
          <button className="footer-btn">Subscribe</button>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 FlowerShop. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;