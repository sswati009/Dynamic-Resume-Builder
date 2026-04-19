import React from "react";

const Skills = ({ skills }) => {
  return (
    <div>
      <h3>Skills</h3>
      <div>
        {skills.map((skill, index) => (
          <span key={index} style={{
            padding: "5px 10px",
            margin: "5px",
            border: "1px solid #ccc",
            display: "inline-block"
          }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;