import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart(); // live cart count from Context
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu open/closed

  const closeMenu = () => setMenuOpen(false);

  // "Products" scrolls to the products section on the Home page
  const handleProductsClick = () => {
    closeMenu();
    const section = document.getElementById("products");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          🛍️ Shop<span>Ease</span>
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "navbar__links open" : "navbar__links"}>
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>
            Home
          </NavLink>
          <Link
            to={{ pathname: "/", hash: "#products" }}
            className="nav-link"
            onClick={handleProductsClick}
          >
            Products
          </Link>
          <NavLink to="/cart" className={linkClass} onClick={closeMenu}>
            Cart
            <span className="cart-badge" aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
