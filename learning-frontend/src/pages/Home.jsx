import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "../css/Home.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="hero-left">
          <h1 className="hero-title">Learn Smarter With a Clean UI.</h1>
          <p className="hero-text">
            A minimalist learning platform designed to help students stay
            focused.
          </p>

          <Link to="/register" className="btn big-btn">
            Start Learning
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2886/2886662.png"
            className="feature-icon"
          />
          <h3>Courses</h3>
          <p>Structured lessons for easier learning.</p>
        </div>

        <div className="feature-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            className="feature-icon"
          />
          <h3>Notes</h3>
          <p>Write, edit, and save notes easily.</p>
        </div>

        <div className="feature-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3845/3845245.png"
            className="feature-icon"
          />
          <h3>Quizzes</h3>
          <p>Test your knowledge instantly.</p>
        </div>
      </div>
    </>
  );
}
