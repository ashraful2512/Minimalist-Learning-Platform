import Navbar from "../components/Navbar";
import "../css/Notes.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Notes() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState([]);

  // Load Notes from Backend
  async function loadNotes() {
    const res = await fetch("http://localhost:5000/api/notes", {
      headers: { Authorization: token },
    });

    const data = await res.json();
    setNotesList(data);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  // Add Note
  async function addNote() {
    if (note.trim() === "") return;

    const res = await fetch("http://localhost:5000/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ content: note }),
    });

    const newNote = await res.json();
    setNotesList([...notesList, newNote]);
    setNote("");
  }

  // Delete Note
  async function deleteNote(id) {
    await fetch(`http://localhost:5000/api/notes/${id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    });

    setNotesList(notesList.filter((n) => n._id !== id));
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

      <div className="notes-container">
        <h2>Your Notes</h2>

        <div className="add-note-box">
          <textarea
            className="note-input"
            placeholder="Write your note..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          ></textarea>

          <button className="btn" onClick={addNote}>
            Add Note
          </button>
        </div>

        <div className="notes-list">
          {notesList.length === 0 ? (
            <p className="empty-msg">No notes added yet.</p>
          ) : (
            notesList.map((item) => (
              <div className="note-card" key={item._id}>
                <p>{item.content}</p>
                <button
                  className="delete-btn"
                  onClick={() => deleteNote(item._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
