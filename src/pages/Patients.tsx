import { useState } from "react";

const data = [
  { id: 1, name: "John", age: 30 },
  { id: 2, name: "Jane", age: 25 },
];

const Patients = () => {
  const [view, setView] = useState("grid");

  return (
    <div className="p-6">
      <button
        onClick={() => setView(view === "grid" ? "list" : "grid")}
        className="mb-4 bg-blue-500 text-white px-4 py-2"
      >
        Toggle
      </button>

      {view === "grid" ? (
        <div className="grid grid-cols-2 gap-4">
          {data.map((p) => (
            <div key={p.id} className="border p-4">
              {p.name} - {p.age}
            </div>
          ))}
        </div>
      ) : (
        <ul>
          {data.map((p) => (
            <li key={p.id}>
              {p.name} - {p.age}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Patients;