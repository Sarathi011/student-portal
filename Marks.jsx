import { useEffect, useState } from "react";
import {
  getMarks,
  addMark,
  updateMark,
  deleteMark,
} from "../services/markService";
function Marks() {
  const [marks, setMarks] = useState([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [mark, setMark] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMarks();
  }, []);

  const loadMarks = async () => {
    const data = await getMarks();
    setMarks(data);
  };

  const saveMark = async () => {
    if (!name || !subject || !mark) {
      alert("Fill all fields");
      return;
    }

    if (Number(mark) < 0 || Number(mark) > 100) {
      alert("Mark must be between 0 and 100");
      return;
    }

    if (editingId) {
      await updateMark(editingId, {
        name,
        subject,
        mark,
      });
    } else {
      await addMark({
        name,
        subject,
        mark,
      });
    }

    loadMarks();

    setEditingId(null);
    setName("");
    setSubject("");
    setMark("");
  };
  const editMark = (m) => {
    setEditingId(m.id);
    setName(m.name);
    setSubject(m.subject);
    setMark(m.mark);
  };

  const removeMark = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await deleteMark(id);
    loadMarks();
  };

  const getGrade = (mark) => {
    const m = Number(mark);

    if (m >= 90) return "A";
    if (m >= 75) return "B";
    if (m >= 60) return "C";
    if (m >= 50) return "D";
    return "F";
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Marks Management</h1>
      <input
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <input
        placeholder="Mark"
        value={mark}
        onChange={(e) => setMark(e.target.value)}
      />

      <button onClick={saveMark}>
        Save Mark
      </button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            
            <th>Name</th>
            <th>Subject</th>
            <th>Mark</th>
            <th>Grade</th>
            <th>Status</th>
            <th>Action</th>

          </tr>
        </thead>

        <tbody>
          {marks
            .filter((m) =>
              m.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.subject}</td>
                <td>{m.mark}</td>
                <td>{getGrade(m.mark)}</td>
                <td>{Number(m.mark) >= 50 ? "Pass" : "Fail"}</td>
              <td>
                <button onClick={() => editMark(m)}>
                  Edit
                </button>

                <button
                  onClick={() => removeMark(m.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Marks;