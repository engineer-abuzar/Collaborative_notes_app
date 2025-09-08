import mongoose from "mongoose";
const NoteSchema = new mongoose.Schema({
  title: String,
  content: String,
  updatedAt: Date,
});
const Note = mongoose.model('Note', NoteSchema);
export default Note