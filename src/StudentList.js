import React, { useEffect, useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/students") // API call to backend
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  const average =
    students.length > 0
      ? students.reduce((acc, s) => acc + s.marks, 0) / students.length
      : 0;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Student Management</h1>
      <h2>Students</h2>
      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name} | Roll No: {student.rollNo} | Dept:{" "}
            {student.department} | Marks: {student.marks}
          </li>
        ))}
      </ul>
      <h3>Average Marks: {average.toFixed(2)}</h3>
    </div>
  );
}

export default StudentList;
