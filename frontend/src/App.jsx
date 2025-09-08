import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NoteCreation from './components/NoteCreation';
import NoteEditor from './components/NoteEditor';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<NoteCreation />} />
        <Route path="/note/:id" element={<NoteEditor />} />
      </Routes>
    </Router>
  );
}
