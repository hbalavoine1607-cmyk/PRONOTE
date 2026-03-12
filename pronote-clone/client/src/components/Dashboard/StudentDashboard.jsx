const StudentDashboard = () => (
  <div>
    <h3 className="text-xl font-bold mb-4">Tableau de bord élève</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded shadow">Notes récentes</div>
      <div className="bg-white p-4 rounded shadow">Devoirs à venir</div>
      <div className="bg-white p-4 rounded shadow">Messages récents</div>
    </div>
  </div>
);

export default StudentDashboard;
