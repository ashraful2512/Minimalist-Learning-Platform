import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  content: { type: String, required: true },
});

export default mongoose.model("Note", noteSchema);
