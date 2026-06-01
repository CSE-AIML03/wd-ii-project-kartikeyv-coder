import "./Navbar.css";
import amazonLogo from "../assets/amazon_logo.png";
function Navbar() {
  return (
    <div className="navbar">
      <div className="nav-logo">
        <div className="logo">
          
        </div>
      </div>

      <div className="nav-address border">
        <p className="address1">Deliver to</p>
        <div className="add-icon">
          <i className="fa-solid fa-location-dot"></i>
          <p className="address2">India</p>
        </div>
      </div>

      <div className="nav-search">
        <select className="search-select">
          <option>All</option>
        </select>

        <input
          className="search-input"
          placeholder="Search Amazon.in"
        />

        <div className="search-icon">
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
      </div>

      <div className="nav-signin border">
        <p>
          <span>Hello, Sign in</span>
        </p>
        <p className="nav-second">Account & Lists</p>
      </div>

      <div className="nav-returns border">
        <p>
          <span>Returns</span>
        </p>
        <p className="nav-second">& Orders</p>
      </div>

      <div className="nav-cart border">
        <i className="fa-solid fa-cart-shopping"></i>
        Cart
      </div>
    </div>
  );
}

export default Navbar;