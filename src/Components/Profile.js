import React from "react";

const Profile = ({ data }) => {
  return (
    <div>
      <h2>{data.name}</h2>
      <h4>{data.role}</h4>
      <p>{data.bio}</p>
    </div>
  );
};

export default Profile;