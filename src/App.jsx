import React from "react";
import Person from "./Person";
import MultiplicationTable from "./MultiplicationTable";

function App() {
  function greetPerson() {
    window.alert("Hello trainees");
  }

  const students = [
    "Claude",
    "Nobel",
    "Esther",
    "Didier",
    "Anabelle",
    "Alexianne",
    "Aline",
  ];

  const trainers = ["Lionel", "Mike"];

  const allPersons = [...students, ...trainers];
  console.log(allPersons);

  return (
    <div>
      <Person
        name={"Peter"}
        greet={greetPerson}
      />

      <h1>Multiplication table</h1>
      <MultiplicationTable/>

      <h1>All students</h1>
      <ol>
        {students.map((trainee, index) => (
          <li
            onClick={() => {
              window.alert(`Hello ${trainee}`);
            }}
            key={index}
          >
            {trainee}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default App;
