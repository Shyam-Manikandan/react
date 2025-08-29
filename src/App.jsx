import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Game from "./pages/Game";
import Table from "./pages/Table";
import ContactManager from "./pages/ContactManager";
import Note from "./pages/Note";
import Weather from "./pages/Weather";
import LendersPage from "./pages/LendersPage";
import EmployeesPage from "./pages/EmployeesPage";
import AmortizationSchedule from "./pages/AmortizationSchedule";
import amortizationScheduleData from "./Data/amortizationScheduleData.json";
import UserRolePermissions from "./pages/UserRolePermission";


export default function App() {
  const aprValue= 5.0;
  return (
      <BrowserRouter>
        <div className="flex h-screen ">
          <aside className="fixed top-0 left-[-240px] md:left-0 h-screen w-60 bg-slate-800 text-white p-5 flex flex-col">
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>
            <nav>
              <ul className="space-y-4">
                <li>
                  <Link to="/">Table</Link>
                </li>
                <li>
                  <Link to="/game">Game</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Manager</Link>
                </li>
                <li>
                  <Link to="/notes">NoteBook</Link>
                </li>
                 <li>
                  <Link to="/weather">Weather App</Link>
                </li>
                <li>
              <Link to="/users" >
                Lenders & Users
              </Link>
            </li>
            <li>
              <Link to="/employees">
                Lenders & Employees
              </Link>
            </li>
            <li>
              <Link to="/schedule">
                Amortization Schedule
              </Link>
            </li>
            <li>
              <Link to="/userpermission">
                User Roles & Permissions
              </Link>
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
              <Route path="/weather" element={<Weather />} />
               <Route path="/users" element={<LendersPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/schedule" 
            element={<AmortizationSchedule amortizationSchedule={amortizationScheduleData} aprValue={aprValue}/>} />
             <Route path="/userpermission" element={<UserRolePermissions />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  );
}
