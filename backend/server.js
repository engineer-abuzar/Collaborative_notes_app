import express from 'express';
import http from 'http';
import mongoose from 'mongoose';
import cors from 'cors';
import { Server } from 'socket.io';
import db from './config/db.js'
import notesRouter from './routes/notes.route.js';
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

app.use('/',notesRouter);



const activeUsers = {};

io.on('connection', (socket) => {
  let currentNoteId = null;

  socket.on('join_note', (noteId) => {
    currentNoteId = noteId;
    socket.join(noteId);
    activeUsers[noteId] = (activeUsers[noteId] || 0) + 1;
    io.to(noteId).emit('active_users', activeUsers[noteId]);
  });

  socket.on('emit_update', (content) => {
    if (currentNoteId) {
      socket.to(currentNoteId).emit('receive_update', content);
    }
  });

  socket.on('disconnect', () => {
    if (currentNoteId && activeUsers[currentNoteId]) {
      activeUsers[currentNoteId] = Math.max(activeUsers[currentNoteId] - 1, 0);
      io.to(currentNoteId).emit('active_users', activeUsers[currentNoteId]);
    }
  });
});
server.listen(4000, () => console.log('Server running on port 4000'));
