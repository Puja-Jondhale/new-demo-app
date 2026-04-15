import "./Header.css";
import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">

      {/* LOGO */}
      <h2 className="logo">🌸 FlowerShop</h2>

      {/* HAMBURGER */}
      <div
        className={`hamburger ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* NAV */}
      <nav className={`nav ${open ? "show" : ""}`}>
        <ul className="nav-list">
          <li><a href="#">Home</a></li>
          <li><a href="#">Flowers</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      {/* LOGIN BUTTON */}
      <button className="login-btn">Login</button>

      {/* OVERLAY */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}

    </header>
  );
}

export default Header;