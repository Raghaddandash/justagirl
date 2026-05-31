import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.png";
import "../styles/NavBar.css";

function NavBar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header>
      <div className="top-bar">Delivery All Over Lebanon</div>

      <nav className="navbar">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          &#9776;
        </button>

        <div className={open ? "nav-links open" : "nav-links"}>
          <Link to="/" onClick={() => setOpen(false)}>
            Homepage
          </Link>
          <Link to="/shop" onClick={() => setOpen(false)}>
            Shop All
          </Link>
          <Link to="/about" onClick={() => setOpen(false)}>
            About Us
          </Link>
        </div>

        <div className="logo">
          <Link to="/">
            <img src={logo} alt="justagirl logo" />
          </Link>
        </div>

        <div className="cart-link">
          <Link to="/cart">
            <button className="cart-btn">
              Cart {count > 0 && <span className="cart-count">{count}</span>}
            </button>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;