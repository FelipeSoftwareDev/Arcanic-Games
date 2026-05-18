
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Characters } from './pages/Characters';
import { Lore } from './pages/Lore';
import { MagicalCursorTrail } from './components/effects/MagicalCursorTrail';
import './styles/cursor.css';

function App() {
  return (
    <BrowserRouter>
      {/* Global Magical Cursor Trail */}
      <MagicalCursorTrail />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/lore" element={<Lore />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
