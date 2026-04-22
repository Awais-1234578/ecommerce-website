import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useEffect, useState, useRef } from "react";
import { api } from "../Services/api"; 
import { useCart } from "../context/CartContext";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const { cart } = useCart();
  const cartCount = cart.items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); 
    setIsAdmin(localStorage.getItem("role") === "admin");
    setUserName(localStorage.getItem("userName") || "User");
    setUserEmail(localStorage.getItem("userEmail") || "");
  }, [location]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  const handleLogout = async () => {
    try {
      await api.logout(); 
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.clear(); 
      window.location.href = "/login";
    }
  };

  return (
    <nav className="site-navbar">
      <Link to="/" className="brand navbar-home-link">
        E-Shop
      </Link>

      <div className="nav-actions">
        {!isLoggedIn && (
          <>
            <Link className="nav-btn" to="/login">Login</Link>
            <Link className="nav-btn" to="/register">Register</Link>
          </>
        )}
        
        {isLoggedIn && (
          <>
            {isAdmin ?(
              <Link
                className="nav-btn admin-btn"
                to="/admin"   
                title="Admin Dashboard"
              >
                Dashboard
              </Link>
            ) : (
              <div
                className="nav-btn user-btn"
                onClick={() => setShowDropdown((v) => !v)}
                ref={dropdownRef}
              >
                {userName}
                {showDropdown && (
                  <div className="user-dropdown">
                    <div className="user-info"><b>Name:</b> {userName}</div>
                    <div className="user-info"><b>Email:</b> {userEmail}</div>
                  </div>
                )}
              </div>
            )}
            <button className="nav-btn logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
        <Link className="cart-btn" to="/cart">
          Cart <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;