import React from "react";

const Experience = ({ experience }) => {
  return (
    <div>
      <h3>Experience</h3>
      {experience.map((exp, index) => (
        <div key={index}>
          <h4>{exp.role} - {exp.company}</h4>
          <p>{exp.duration}</p>
        </div>
      ))}
    </div>
  );
};

export default Experience;