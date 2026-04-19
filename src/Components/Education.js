import React from "react";

const Education = ({ education }) => {
  return (
    <div>
      <h3>Education</h3>
      {education.map((edu, index) => (
        <div key={index}>
          <h4>{edu.degree}</h4>
          <p>{edu.institute}</p>
          <p>{edu.year}</p>
        </div>
      ))}
    </div>
  );
};

export default Education;