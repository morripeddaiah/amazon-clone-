import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <Link className="logo" to="/">
        Amazon Clone
      </Link>

      <div className="search">
        <input
          type="text"
          placeholder="Search Amazon"
        />
        <button>Search</button>
      </div>

      <div className="menu">
        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

        <Link to="/orders">Orders</Link>

        <Link to="/wishlist">
          ❤️ Wishlist ({wishlist.length})
        </Link>

        <Link to="/coupons">
          🎟 Coupons
        </Link>

        <Link to="/cart">
          🛒 Cart ({cart.length})
        </Link>

        <Link to="/admin/dashboard">
          Admin
        </Link>

        <button
          onClick={toggleTheme}
          style={{
            marginLeft: "10px",
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
