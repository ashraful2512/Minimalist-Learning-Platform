import Note from "../models/Note.js";

// GET all notes for a user
export const getNotes = async (req, res) => {
  const notes = await Note.find({ userId: req.user });
  res.json(notes);
};

// ADD a new note
export const addNote = async (req, res) => {
  const note = await Note.create({
    userId: req.user,
    content: req.body.content,
  });
  res.json(note);
};

// DELETE a note
export const deleteNote = async (req, res) => {
  const { id } = req.params;
  await Note.findOneAndDelete({ _id: id, userId: req.user });
  res.json("Deleted");
};
