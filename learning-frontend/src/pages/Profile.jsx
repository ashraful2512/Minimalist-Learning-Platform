import Navbar from "../components/Navbar";
import "../css/Profile.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  // Read actual logged-in user
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  return (
    <>
      <Navbar showAuthLinks={false} />

      {/* GO BACK */}
      <div className="back-btn-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>

      <div className="profile-container">
        <h2>Your Profile</h2>

        {/* Profile Avatar */}
        <div className="profile-avatar-box">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            className="profile-avatar"
          />
        </div>

        {/* Real user info */}
        <div className="profile-section">
          <label>Name</label>
          <p className="readonly-text">{user?.name || "No Name Found"}</p>

          <label>Email</label>
          <p className="readonly-text">{user?.email || "No Email Found"}</p>
        </div>

        {/* Password — Hidden */}
        <div className="profile-section">
          <h3>Password</h3>
          <p className="readonly-text">********</p>
        </div>
      </div>
    </>
  );
}
