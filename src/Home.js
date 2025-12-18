

import React, { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [showLogin, setShowLogin] = useState(false);

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#1e1e2f",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
  };

  const titleStyle = {
    fontSize: "3rem",
    marginBottom: "10px",
  };

  const textStyle = {
    fontSize: "1.2rem",
    marginBottom: "30px",
  };

  const buttonStyle = {
    textDecoration: "none",
    backgroundColor: "#4a90e2",
    color: "white",
    padding: "12px 20px",
    margin: "10px",
    borderRadius: "8px",
    fontSize: "1rem",
    display: "inline-block",
    cursor: "pointer",
  };

  const loginBoxStyle = {
    backgroundColor: "#2a2a40",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
    marginBottom: "20px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "none",
    outline: "none",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Student Management App</h1>
      <p style={textStyle}>Easily manage student records</p>

      {/* Login Form (shown when Login clicked) */}
      {showLogin && (
        <div style={loginBoxStyle}>
          <h2>Login</h2>
          <input type="text" placeholder="Username" style={inputStyle} />
          <input type="password" placeholder="Password" style={inputStyle} />
          <button style={buttonStyle}>Login</button>
        </div>
      )}

      {/* Buttons */}
      <div>
        <button
          style={buttonStyle}
          onClick={() => setShowLogin(!showLogin)}
        >
          {showLogin ? "Close Login" : "Login"}
        </button>

        <Link to="/add" style={buttonStyle}>Add Student</Link>
        <Link to="/list" style={buttonStyle}>Student List</Link>
        <Link to="/about" style={buttonStyle}>About</Link>
      </div>
    </div>
  );
}

export default Home; 