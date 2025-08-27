import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Game from "./pages/Game";
import Table from "./pages/Table";
import ContactManager from "./pages/ContactManager";
import Note from "./pages/Note";

export default function App() {
  return (
      <BrowserRouter>
        <div className="flex h-screen ">
          <aside className="fixed top-0 left-0 h-screen w-60 bg-slate-800 text-white p-5 flex flex-col">
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>
            <nav>
              <ul className="space-y-4">
                <li>
                  <Link to="/">table</Link>
                </li>
                <li>
                  <Link to="/game">game</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Manager</Link>
                </li>
                <li>
                  <Link to="/notes">NoteBook</Link>
                </li>
              </ul>
            </nav>
          </aside>

          <main className="flex-1 bg-gray-100 overflow-auto sm:ml-60">
            <Routes>
              <Route path="/" element={<Table />} />
              <Route path="/game" element={<Game />} />
              <Route path="/contact" element={<ContactManager />} />
              <Route path="/notes" element={<Note />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  );
}
