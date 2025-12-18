
import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";
import About from "./About";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/add">Add Student</Link> |{" "}
        <Link to="/list">Student List</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddStudent addStudent={addStudent} />} />
        <Route path="/list" element={<StudentList students={students} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;