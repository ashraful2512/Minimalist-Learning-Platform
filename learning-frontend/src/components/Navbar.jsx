import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import profileIcon from "../assets/profile.png";

export default function Navbar({ showAuthLinks = true }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function logout() {
    alert("Logged out!");
    navigate("/");
  }

  return (
    <div className="nav">
      <div className="logo">LearnEase</div>

      {/* WHEN LOGGED OUT */}
      {showAuthLinks ? (
        <div className="nav-auth-buttons">
          <Link className="nav-btn login-btn" to="/login">
            Login
          </Link>
          <Link className="nav-btn register-btn" to="/register">
            Register
          </Link>
        </div>
      ) : (
        /* WHEN LOGGED IN */
        <div className="nav-right" ref={menuRef}>
          {/* My Learning */}
          <Link to="/mylearning" className="nav-learning-link">
            My Learning
          </Link>

          {/* Profile Icon + Dropdown */}
          <img
            src={profileIcon}
            className="profile-avatar-small"
            onClick={() => setOpen(!open)}
          />

          {open && (
            <div className="dropdown-menu">
              <Link to="/profile" className="dropdown-item">
                Profile
              </Link>

              <Link to="/settings" className="dropdown-item">
                Settings
              </Link>

              <div className="dropdown-item logout" onClick={logout}>
                Logout
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
