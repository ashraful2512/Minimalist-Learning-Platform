import Navbar from "../components/Navbar";
import "../css/MyLearning.css";
import { Link, useNavigate } from "react-router-dom";

export default function MyLearning() {
  const navigate = useNavigate();

  // Dummy enrolled courses (replace with backend later)
  const enrolled = [
    { id: 1, title: "HTML Basics", progress: 70 },
    { id: 3, title: "JavaScript Fundamentals", progress: 40 },
    { id: 4, title: "React Essentials", progress: 20 },
  ];

  return (
    <>
      <Navbar showAuthLinks={false} />

      {/* GO BACK BUTTON */}
      <div className="back-btn-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>

      <div className="learning-container">
        <h2>My Learning</h2>
        <p className="subtext">Continue your enrolled courses.</p>

        <div className="learning-list">
          {enrolled.map((course) => (
            <div className="learning-card" key={course.id}>
              <h3>{course.title}</h3>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              <p className="progress-text">{course.progress}% Completed</p>

              <Link to={`/courses`} className="btn">
                Continue
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
