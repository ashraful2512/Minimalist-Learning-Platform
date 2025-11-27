import Navbar from "../components/Navbar";
import "../css/Certificates.css";
import { useNavigate } from "react-router-dom";

export default function Certificates() {
  const navigate = useNavigate();

  const certificates = [
    { course: "HTML Basics", date: "Jan 2025" },
    { course: "JavaScript Fundamentals", date: "Feb 2025" },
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

      <div className="cert-container">
        <h2>Certificates</h2>
        <p className="subtext">Your earned certificates will appear here.</p>

        <div className="cert-list">
          {certificates.map((c, index) => (
            <div className="cert-card" key={index}>
              <h3>{c.course}</h3>
              <p>Completed: {c.date}</p>
              <button className="btn">Download</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
