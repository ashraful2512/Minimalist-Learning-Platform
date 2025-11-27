import express from "express";
import auth from "../middleware/authMiddleware.js";
import {
  getNotes,
  addNote,
  deleteNote,
} from "../controllers/noteController.js";

const router = express.Router();

router.get("/", auth, getNotes);
router.post("/", auth, addNote);
router.delete("/:id", auth, deleteNote);

export default router;
