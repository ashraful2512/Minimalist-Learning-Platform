import Navbar from "../components/Navbar";
import "../css/Achievements.css";
import { useNavigate } from "react-router-dom";

export default function Achievements() {
  const navigate = useNavigate();

  const badges = [
    {
      name: "First Quiz Completed",
      icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png",
    },
    {
      name: "Course Completed",
      icon: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
    },
    {
      name: "7-Day Learning Streak",
      icon: "https://cdn-icons-png.flaticon.com/512/1828/1828911.png",
    },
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

      <div className="ach-container">
        <h2>Achievements</h2>
        <p className="subtext">Your unlocked badges</p>

        <div className="badge-grid">
          {badges.map((b, index) => (
            <div className="badge-card" key={index}>
              <img src={b.icon} className="badge-icon" />
              <p>{b.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
