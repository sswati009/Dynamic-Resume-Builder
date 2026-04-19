import React from "react";

const EditForm = ({ data, setData }) => {

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSkillChange = (index, value) => {
    const updatedSkills = [...data.skills];
    updatedSkills[index] = value;
    setData({ ...data, skills: updatedSkills });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Edit Resume</h3>

      <input name="name" value={data.name} onChange={handleChange} placeholder="Name" />
      <input name="role" value={data.role} onChange={handleChange} placeholder="Role" />
      <textarea name="bio" value={data.bio} onChange={handleChange} placeholder="Bio" />

      <h4>Skills</h4>
      {data.skills.map((skill, index) => (
        <input
          key={index}
          value={skill}
          onChange={(e) => handleSkillChange(index, e.target.value)}
        />
      ))}
    </div>
  );
};

export default EditForm;