import Navbar from "../components/Navbar";
import "../css/Leaderboard.css";
import { useNavigate } from "react-router-dom";

export default function Leaderboard() {
  const navigate = useNavigate();

  const leaders = [
    { rank: 1, name: "John", points: 980 },
    { rank: 2, name: "Emma", points: 920 },
    { rank: 3, name: "Alex", points: 880 },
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

      <div className="leader-container">
        <h2>Leaderboard</h2>
        <p className="subtext">Top learners around the platform</p>

        <table className="leader-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Points</th>
            </tr>
          </thead>

          <tbody>
            {leaders.map((l) => (
              <tr key={l.rank}>
                <td>{l.rank}</td>
                <td>{l.name}</td>
                <td>{l.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
