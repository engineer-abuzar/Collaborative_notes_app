import Note from "../model/notes.model.js";
const notes=async (req, res) => {
  const note = await Note.create({ ...req.body, updatedAt: new Date() });
  res.json(note);
}

const notes_id_get= async (req, res) => {
  const note = await Note.findById(req.params.id);
  res.json(note);
}


const notes_id_put= async (req, res) => {
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    { content: req.body.content, updatedAt: new Date() },
    { new: true }
  );
  res.json(note);
}

export {notes_id_get,notes_id_put,notes}