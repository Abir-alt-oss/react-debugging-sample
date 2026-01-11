import React from "react";

const Profile = ({ fullName, bio, imgSrc, profession }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <img
        src={imgSrc}
        alt={fullName}
        style={{ width: "200px", borderRadius: "10px" }}
      />
      <h2>{fullName}</h2>
      <p>
        <strong>Bio:</strong> {bio}
      </p>
      <p>
        <strong>Profession:</strong> {profession}
      </p>
    </div>
  );
};

export default Profile;
