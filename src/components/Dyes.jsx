import React from "react";

const Dyes = ({ days }) => {
  return (
    <div>
      <h1>Dyes</h1>
      {days.map((day, index) => (
        <h2 key={index}>{day}</h2>
      ))}
    </div>
  );
};

export default Dyes;
    