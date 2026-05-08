import React from "react";

function Profile({ name, image, profession, description }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>{name}</h2>
      <img src={image} alt={name} width="250" />
      <h4>{profession}</h4>
      <p>{description}</p>
    </div>
  );
}

export default Profile;