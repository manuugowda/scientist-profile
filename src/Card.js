import React from "react";

function Card({ children }) {
  return (
    <div
      style={{
        border: "2px solid purple",
        padding: "15px",
        borderRadius: "10px",
        width: "250px"
       
      }}
    >
      {children}
    </div>
  );
}

export default Card;