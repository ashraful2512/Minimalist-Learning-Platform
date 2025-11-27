import Navbar from "../components/Navbar";
import "../css/Quiz.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const navigate = useNavigate();

  const questions = [
    {
      q: "What does HTML stand for?",
      options: [
        "Home Tool Markup Language",
        "Hyperlink Markup Language",
        "HyperText Markup Language",
      ],
      answer: 2,
    },
    {
      q: "CSS is used for?",
      options: ["Styling pages", "Database storage", "Server-side programming"],
      answer: 0,
    },
    {
      q: "JavaScript runs in the?",
      options: ["Browser", "Database", "Graphics Card"],
      answer: 0,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function submitAnswer() {
    if (selected === null) return;

    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  }

  return (
    <>
      <Navbar showAuthLinks={false} />

      {/* GO BACK BUTTON */}
      <div className="back-btn-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>

      <div className="quiz-container">
        <h2>Quick Quiz</h2>

        {finished ? (
          <div className="quiz-result">
            <h3>
              Your Score: {score}/{questions.length}
            </h3>
          </div>
        ) : (
          <div className="quiz-box">
            <h3>{questions[current].q}</h3>

            <div className="options">
              {questions[current].options.map((opt, idx) => (
                <div
                  key={idx}
                  className={`option ${selected === idx ? "selected" : ""}`}
                  onClick={() => setSelected(idx)}
                >
                  {opt}
                </div>
              ))}
            </div>

            <button className="btn" onClick={submitAnswer}>
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
}
