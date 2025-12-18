import React from "react";

function StudentList({ students }) {
  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#1e1e2f",
    color: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const cardStyle = {
    backgroundColor: "#2a2a40",
    padding: "30px",
    borderRadius: "10px",
    width: "360px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  };

  const listStyle = {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  };

  const listItemStyle = {
    backgroundColor: "#3a3a55",
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "10px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center" }}>Student List</h2>

        {students.length === 0 ? (
          <p style={{ textAlign: "center", opacity: 0.8 }}>
            No students added
          </p>
        ) : (
          <ul style={listStyle}>
            {students.map((student) => (
              <li key={student.id} style={listItemStyle}>
                <strong>{student.name}</strong>
                <br />
                <span style={{ opacity: 0.85 }}>{student.course}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default StudentList;
