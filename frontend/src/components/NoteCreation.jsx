import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function NoteCreation() {
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  const createNote = async () => {
    const res = await fetch('http://localhost:4000/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content: '' }),
    });
    const data = await res.json();
    navigate(`/note/${data._id}`);
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <input
        className="border p-2 w-1/2"
        placeholder="Enter note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="mt-4 bg-blue-500 text-white px-4 py-2" onClick={createNote}>
        Create Note
      </button>
    </div>
  );
}
