import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Sidebar = () => {
  const { logout, user } = useAuth();
  return (
    <aside className="w-64 bg-indigo-800 text-white h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">PRONOTE Clone</h2>
      <nav className="space-y-2">
        <NavLink className="block p-2 rounded hover:bg-indigo-700" to="/">Dashboard</NavLink>
        <NavLink className="block p-2 rounded hover:bg-indigo-700" to="/timetable">Emploi du temps</NavLink>
        <NavLink className="block p-2 rounded hover:bg-indigo-700" to="/grades">Notes</NavLink>
        <NavLink className="block p-2 rounded hover:bg-indigo-700" to="/homeworks">Devoirs</NavLink>
        <NavLink className="block p-2 rounded hover:bg-indigo-700" to="/messages">Messagerie</NavLink>
      </nav>
      <div className="mt-10 text-sm">
        <div>Connecté comme {user?.name} ({user?.role})</div>
        <button onClick={logout} className="mt-3 bg-red-500 px-3 py-1 rounded">Déconnexion</button>
      </div>
    </aside>
  );
};

export default Sidebar;
