const AdminDashboard = () => (
  <div>
    <h3 className="text-xl font-bold mb-4">Tableau de bord administrateur</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded shadow">Gestion utilisateurs</div>
      <div className="bg-white p-4 rounded shadow">Suivi absences</div>
      <div className="bg-white p-4 rounded shadow">Notifications</div>
    </div>
  </div>
);

export default AdminDashboard;
