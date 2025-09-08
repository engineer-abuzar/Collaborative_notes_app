import { Router } from "express";
import { notes,notes_id_get,notes_id_put } from "../controllers/notes.controller.js";
const notesRouter=Router()

// REST API
notesRouter.post('/notes',notes );

notesRouter.get('/notes/:id',notes_id_get);

notesRouter.put('/notes/:id',notes_id_put);

export default notesRouter;