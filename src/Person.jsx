import React from "react";

function Person({ name, greet }) {
  return (
    <div>
      <h1>Hello {name}</h1>
      <button onClick={greet}>greet user</button>
    </div>
  );
}

export default Person;
