import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:8080/students");
    setStudents(res.data);
  };

  const addStudent = async () => {
    await axios.post("http://localhost:8080/students", {
      name, rollNo, email
    });
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    fetchStudents();
  };

  const updateStudent = async (id) => {
    await axios.put(`http://localhost:8080/students/${id}`, {
      name, rollNo, email
    });
    fetchStudents();
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Add Student</h2>

      <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <input placeholder="Roll No" onChange={(e)=>setRollNo(e.target.value)} />
      <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />

      <br /><br />
      <button onClick={addStudent}>Add</button>

      <h2>Students</h2>

      {students.map(s => (
        <div key={s.id}>
          {s.name} | {s.rollNo} | {s.email}
          <button onClick={()=>updateStudent(s.id)}>Update</button>
          <button onClick={()=>deleteStudent(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;