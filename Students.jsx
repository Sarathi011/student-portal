import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  getStudents,
  addStudentDB,
  updateStudentDB,
  deleteStudentDB,
} from "../services/studentService";
import "../Students.css";
function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadStudents = async () => {
      try {
        setLoading(true);

        const data = await getStudents();

        setStudents(data);
        localStorage.setItem("students", JSON.stringify(data));

      } catch (error) {
        console.error(error);
        alert("Failed to load students.");
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, []);
  const addStudent = async () => {
    try {
      if (!name || !department || !year) {
        toast.warning("Please fill all the fields.");
        return;
      }

      if (editingId !== null) {
        await updateStudentDB(editingId, {
          name,
          department,
          year,
        });

        const data = await getStudents();

        setStudents(data);
        localStorage.setItem("students", JSON.stringify(data));
        toast.success("Student updated successfully!");

        setEditingId(null);
        setName("");
        setDepartment("");
        setYear("");

        return;
      }

      const newStudent = {
        name,
        department,
        year,
      };

      await addStudentDB(newStudent);

      const data = await getStudents();

      setStudents(data);
      localStorage.setItem("students", JSON.stringify(data));

      setName("");
      setDepartment("");
      setYear("");

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  const deleteStudent = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this student?"
      );

      if (!confirmDelete) return;

      await deleteStudentDB(id);

      const data = await getStudents();

      setStudents(data);

      localStorage.setItem("students", JSON.stringify(data));
      toast.success("Student deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to delete student.");
    }
  };
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);
  
  const editStudent = (student) => {
    setName(student.name);
    setDepartment(student.department);
    setYear(student.year);

    setEditingId(student.id);
  }; 
  const filteredStudents = students
    .filter((student) =>
      student.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
    if (loading) {
      return (
        <div className="container">
          <h2>Loading Students...</h2>
        </div>
      );
    }

  return (
    <div className="container">
      <h1>Students Page</h1>
      <div className="dashboard">
        <div className="card">
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

      <div className="card">
        <h2>{students.filter(s => s.department === "CSE").length}</h2>
        <p>CSE Students</p>
      </div>

      <div className="card">
        <h2>{students.filter(s => s.department === "ECE").length}</h2>
        <p>ECE Students</p>
      </div>

      <div className="card">
        <h2>{students.filter(s => s.department === "IT").length}</h2>
        <p>IT Students</p>
      </div>
    </div>

      <h3>Total Students: {students.length}</h3>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="text"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <input
          type="text"
          placeholder="Search by Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            marginBottom: "20px",
            padding: "8px",
            width: "250px"
          }}
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{
            padding: "8px",
            marginLeft: "10px"
          }}
        >
          <option value="asc">Sort A → Z</option>
          <option value="desc">Sort Z → A</option>
      </select>

      </div>
      <button onClick={addStudent}>
        {editingId !== null ? "Update Student" : "Add Student"}
      </button>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.year}</td>
                <td>
                  <button onClick={() => editStudent(student)}>Edit</button>

                  <button
                    onClick={() => deleteStudent(student.id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No students found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Students;