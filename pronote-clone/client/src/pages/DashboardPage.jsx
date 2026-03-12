import Sidebar from "../components/Sidebar";
import { useAuth } from "../contexts/AuthContext";
import StudentDashboard from "../components/Dashboard/StudentDashboard";
import TeacherDashboard from "../components/Dashboard/TeacherDashboard";
import AdminDashboard from "../components/Dashboard/AdminDashboard";

const DashboardPage = () => {
  const { user } = useAuth();
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-6 bg-slate-50">
        {user.role === "student" && <StudentDashboard />}
        {user.role === "teacher" && <TeacherDashboard />}
        {user.role === "admin" && <AdminDashboard />}
      </main>
    </div>
  );
};

export default DashboardPage;
