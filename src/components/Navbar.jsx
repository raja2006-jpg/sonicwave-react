import { Link, useNavigate } from "react-router-dom";

function Navbar({ cartCount, toggleCart }) {
  const nav = useNavigate();

  const logout = () => {
    localStorage.clear();
    nav("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">SONICWAVE</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><a onClick={logout}>Logout</a></li>
      </ul>

      <div className="cart-icon" onClick={toggleCart}>
        🛒 <span id="cart-count">{cartCount}</span>
      </div>
    </nav>
  );
}

export default Navbar;
