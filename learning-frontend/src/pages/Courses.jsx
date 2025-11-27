import Navbar from "../components/Navbar";
import "../css/Courses.css";
import { Link, useNavigate } from "react-router-dom";

// Import your images
import htmlImg from "../assets/courses/html.png";
import cssImg from "../assets/courses/css.png";
import jsImg from "../assets/courses/js.png";
import reactImg from "../assets/courses/react.png";
import nodeImg from "../assets/courses/node.png";
import mongoImg from "../assets/courses/mongo.png";
import pythonImg from "../assets/courses/python.png";
import javaImg from "../assets/courses/java.png";
import uiuxImg from "../assets/courses/uiux.png";
import cyberImg from "../assets/courses/cyber.png";
import cloudImg from "../assets/courses/cloud.png";
import dsaImg from "../assets/courses/dsa.png";

export default function Courses() {
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "HTML Basics",
      description: "Learn HTML.",
      thumbnail: htmlImg,
    },
    {
      id: 2,
      title: "CSS Mastery",
      description: "Learn CSS.",
      thumbnail: cssImg,
    },
    {
      id: 3,
      title: "JavaScript Fundamentals",
      description: "Learn JS.",
      thumbnail: jsImg,
    },
    {
      id: 4,
      title: "React Essentials",
      description: "Learn React.",
      thumbnail: reactImg,
    },
    {
      id: 5,
      title: "Node.js Fundamentals",
      description: "Backend in JS.",
      thumbnail: nodeImg,
    },
    {
      id: 6,
      title: "MongoDB Basics",
      description: "Learn NoSQL.",
      thumbnail: mongoImg,
    },
    {
      id: 7,
      title: "Python Basics",
      description: "Learn Python.",
      thumbnail: pythonImg,
    },
    {
      id: 8,
      title: "Java Basics",
      description: "Learn OOP.",
      thumbnail: javaImg,
    },
    {
      id: 9,
      title: "UI/UX Basics",
      description: "Learn Design.",
      thumbnail: uiuxImg,
    },
    {
      id: 10,
      title: "Cybersecurity Essentials",
      description: "Stay secure.",
      thumbnail: cyberImg,
    },
    {
      id: 11,
      title: "Cloud Computing",
      description: "Learn cloud systems.",
      thumbnail: cloudImg,
    },
    {
      id: 12,
      title: "DSA for Beginners",
      description: "Crack interviews.",
      thumbnail: dsaImg,
    },
  ];

  return (
    <>
      <Navbar showAuthLinks={false} />

      <div className="back-btn-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>

      <div className="courses-container">
        <h2>Available Courses</h2>

        <div className="course-grid">
          {courses.map((course) => (
            <div className="course-card" key={course.id}>
              <img src={course.thumbnail} className="course-img" />

              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <Link className="btn">View Course</Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
