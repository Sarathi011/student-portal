import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getStudents } from "../services/studentService";
import { getAttendance } from "../services/attendanceService";
import { getMarks } from "../services/markService";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";


import {
  FaHome,
  FaUserGraduate,
  FaCalendarCheck,
  FaChartBar,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [marks, setMarks] = useState([]);
  const handleLogout = async () => {
    await signOut(auth);

    toast.success("Logged out successfully");

    navigate("/");
  };

  useEffect(() => {
    const loadData = async () => {
      const studentData = await getStudents();
      const attendanceData = await getAttendance();
      const markData = await getMarks();

      setStudents(studentData);
      setAttendance(attendanceData);
      setMarks(markData);
    };

    loadData();
  }, []);
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🎓 Student Portal</h2>

        <ul>
          <li onClick={() => navigate("/dashboard")}>
            <FaHome /> Dashboard
          </li>
          <li onClick={() => navigate("/students")}>
            <FaUserGraduate /> Students
          </li>
          <li onClick={() => navigate("/attendance")}>
            <FaCalendarCheck /> Attendance
          </li>
          <li onClick={() => navigate("/marks")}>
            <FaChartBar /> Marks
          </li>
          <li onClick={() => navigate("/profile")}>
            <FaUser /> Profile
          </li>
          <li onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1>Welcome Back, Sarat 👋</h1>

        <div className="cards">
          <div className="card">
            <h2>{students.length}</h2>
            <p>Total Students</p>
          </div>

          <div className="card">
            <h2>
              {
                attendance.filter(
                  (item) =>
                    item.status === "Present" &&
                    item.date === new Date().toLocaleDateString()
                ).length
              }
            </h2>
            <p>Today's Present</p>
          </div>

          <div className="card">
            <h2>{marks.length}</h2>
            <p>Marks Records</p>
          </div>

          <div className="card">
            <h2>8</h2>
            <p>Teachers</p>
          </div>
          <h2 style={{ marginTop: "30px" }}>Recent Students</h2>

          <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Year</th>
              </tr>
            </thead>

            <tbody>
              {students.slice(-5).reverse().map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;