import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  saveAttendance,
  getAttendance,
} from "../services/attendanceService";
import { getStudents } from "../services/studentService";
import "./Attendance.css";

function Attendance() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [history, setHistory] = useState([]);
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    const loadStudents = async () => {
      const data = await getStudents();
      setStudents(data);
    };

    loadStudents();
    loadAttendance();
  }, []);
  const loadAttendance = async () => {
    const data = await getAttendance();
    setHistory(data);
  };
  const handleSaveAttendance = async () => {
    try {
      const today = new Date().toLocaleDateString();

      for (const student of students) {
        await saveAttendance({
          studentId: student.id,
          name: student.name,
          department: student.department,
          year: student.year,
          date: today,
          status: attendance[student.id] || "Absent",
        });
      }

      await loadAttendance();
      toast.success("Attendance saved successfully!");

    } catch (error) {
      console.error(error);
      toast.error("Failed to save attendance.");
    }
  };

  return (
    <div className="attendance-container">
      <input
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "20px", padding: "8px", width: "250px" }}
      />
      <h1>Attendance Management</h1>
        <div className="dashboard">
          <div className="card">
            <h2>{students.length}</h2>
            <p>Total Students</p>
          </div>

          <div className="card">
            <h2>
              {Object.values(attendance).filter(
                (s) => s === "Present"
              ).length}
            </h2>
            <p>Present</p>
          </div>

          <div className="card">
            <h2>
              {Object.values(attendance).filter(
                (s) => s === "Absent"
              ).length}
            </h2>
            <p>Absent</p>
          </div>
    </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students
            .filter((student) =>
              student.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td>
                <select
                  value={attendance[student.id] || ""}
                  onChange={(e) =>
                    setAttendance({
                      ...attendance,
                      [student.id]: e.target.value,
                    })
                  }
                >
                  <option value="">Select</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <input
        type="date"
        value={filterDate}
        onChange={(e) => setFilterDate(e.target.value)}
      />
      <h2>Attendance History</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {history
            .filter((item) =>
              filterDate
                ? item.date === new Date(filterDate).toLocaleDateString()
                : true
            )
            .map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.department}</td>
              <td>{item.year}</td>
              <td>{item.date}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        style={{ marginTop: "20px" }}
        onClick={handleSaveAttendance}
      >
        Save Attendance
      </button>
    </div>
  );
}

export default Attendance;