import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';

export default function NoteEditor() {
  const { id } = useParams();
  const [note, setNote] = useState({ title: '', content: '', updatedAt: '' });
  const [collaborators, setCollaborators] = useState(1);
  const socketRef = useRef(null);

  // Fetch note + setup socket
  useEffect(() => {
    fetch(`http://localhost:4000/notes/${id}`)
      .then((res) => res.json())
      .then(setNote);

    socketRef.current = io('http://localhost:4000');
    socketRef.current.emit('join_note', id);

    socketRef.current.on('receive_update', (content) => {
      setNote((prev) => ({ ...prev, content }));
    });

    socketRef.current.on('active_users', (count) => {
      setCollaborators(count);
    });

    const interval = setInterval(() => {
      autoSave();
    }, 5000);

    return () => {
      socketRef.current.disconnect();
      clearInterval(interval);
    };
  }, [id]);

  // Handle typing
  const handleChange = (e) => {
    const content = e.target.value;
    setNote((prev) => ({ ...prev, content }));
    socketRef.current.emit('emit_update', content);
  };

  // Manual save
  const manualSave = async () => {
    const res = await fetch(`http://localhost:4000/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: note.content }),
    });
    const data = await res.json();
    setNote((prev) => ({ ...prev, updatedAt: data.updatedAt }));
  };

  // Auto-save
  const autoSave = async () => {
    if (!note.content) return;
    await fetch(`http://localhost:4000/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: note.content }),
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{note.title}</h1>
      <textarea
        className="w-full h-96 border p-4"
        value={note.content || ''}
        onChange={handleChange}
      />
      <div className="mt-2 text-sm text-gray-600">
        Last updated: {note.updatedAt ? new Date(note.updatedAt).toLocaleTimeString() : '—'}
      </div>
      <div className="text-sm text-green-600 mb-4">
        Active collaborators: {collaborators}
      </div>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={manualSave}
      >
        Save Now
      </button>
    </div>
  );
}
