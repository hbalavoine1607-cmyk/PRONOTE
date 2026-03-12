const TeacherDashboard = () => (
  <div>
    <h3 className="text-xl font-bold mb-4">Tableau de bord professeur</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded shadow">Devoirs assignés</div>
      <div className="bg-white p-4 rounded shadow">Élèves en retard</div>
      <div className="bg-white p-4 rounded shadow">Messages récents</div>
    </div>
  </div>
);

export default TeacherDashboard;
