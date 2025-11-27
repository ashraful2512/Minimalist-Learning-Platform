import Navbar from "../components/Navbar";
import "../css/Dashboard.css";
import { Link } from "react-router-dom";
import profileIcon from "../assets/profile.png";

export default function Dashboard() {
  // Get logged-in user from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const user = {
    name: storedUser?.name || "Student",
    progress: 40,
    coursesEnrolled: 3,
  };

  return (
    <>
      <Navbar showAuthLinks={false} />

      <div className="dashboard-container">
        {/* Welcome Card */}
        <div className="welcome-card">
          <h2>Welcome back, {user.name} 👋</h2>
          <p>Continue learning and track your progress easily.</p>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          <div className="stat-card">
            <h3>{user.coursesEnrolled}</h3>
            <p>Courses Enrolled</p>
          </div>

          <div className="stat-card">
            <h3>{user.progress}%</h3>
            <p>Total Progress</p>
          </div>
        </div>

        {/* Quick Links */}
        <h3 className="section-title">Quick Access</h3>

        <div className="quick-links">
          <Link to="/courses" className="quick-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2886/2886662.png"
              alt=""
            />
            <p>Browse Courses</p>
          </Link>

          <Link to="/notes" className="quick-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt=""
            />
            <p>Your Notes</p>
          </Link>

          <Link to="/quiz" className="quick-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3845/3845245.png"
              alt=""
            />
            <p>Take a Quiz</p>
          </Link>
        </div>

        <h3 className="section-title">Student Tools</h3>

        <div className="quick-links">
          <Link to="/certificates" className="quick-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/992/992700.png"
              alt=""
            />
            <p>Certificates</p>
          </Link>

          <Link to="/achievements" className="quick-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
              alt=""
            />
            <p>Achievements</p>
          </Link>

          <Link to="/leaderboard" className="quick-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828911.png"
              alt=""
            />
            <p>Leaderboard</p>
          </Link>
        </div>
      </div>
    </>
  );
}
