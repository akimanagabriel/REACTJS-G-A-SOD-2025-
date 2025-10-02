import { useState } from "react";

function MultiplicationTable() {
  const [number, setNumber] = useState(9);
  return (
    <div>
      <button onClick={() => setNumber(number + 1)}>+</button>
      <button onClick={() => setNumber(number - 1)}>-</button>
      {[...Array(10)].map((_, index) => (
        <p key={index}>
          {number} x {index + 1} = {number * (index + 1)}
        </p>
      ))}
    </div>
  );
}

export default MultiplicationTable;
