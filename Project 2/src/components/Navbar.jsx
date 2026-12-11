import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">

      <Link to="/" className="logo" onClick={closeMenu}>
        VÉRONA
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/women" onClick={closeMenu}>Women</Link>
        <Link to="/men" onClick={closeMenu}>Men</Link>
        <Link to="/accessories" onClick={closeMenu}>Accessories</Link>
      </div>

      <Link to="/cart" className="cart-link" onClick={closeMenu}>
        Shopping Bag ({cartCount})
      </Link>

    </nav>
  );
}

export default Navbar;
