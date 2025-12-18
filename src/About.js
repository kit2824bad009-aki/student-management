

import React from "react";

function About() {
  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#1e1e2f", // Dark app background
    color: "#ffffff",           
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const cardStyle = {
    backgroundColor: "#2a2a40", // Slightly lighter card
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    lineHeight: "1.6",
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "20px",
  };

  const paragraphStyle = {
    marginBottom: "10px",
    opacity: 0.9,
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>About Me</h2>
        <p style={paragraphStyle}>The students</p>
        <p style={paragraphStyle}>
          I have good knowledge in fullstack development using HTML, CSS, JavaScript.
        </p>
        <p style={paragraphStyle}>I have completed my fullstack projects.</p>
        <p style={paragraphStyle}>
          I have completed many certificates like Coursera and Salesforce.
        </p>
        <p style={paragraphStyle}>I have learned Python, C++, and Java.</p>
      </div>
    </div>
  );
}

export default About;
