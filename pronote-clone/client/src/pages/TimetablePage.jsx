import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import api from "../api/api";

const TimetablePage = () => {
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/timetable");
        setTimetable(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-6 bg-slate-50">
        <h1 className="text-2xl font-bold mb-4">Emploi du temps</h1>
        <table className="min-w-full bg-white rounded shadow">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3">Jour</th>
              <th className="p-3">Matière</th>
              <th className="p-3">Heure</th>
              <th className="p-3">Prof</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((item) => (
              <tr key={item._id} className="border-t hover:bg-slate-100">
                <td className="p-2">{item.day}</td>
                <td className="p-2">{item.subjectId?.name || "-"}</td>
                <td className="p-2">{item.startTime} - {item.endTime}</td>
                <td className="p-2">{item.teacherId?.name || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default TimetablePage;
