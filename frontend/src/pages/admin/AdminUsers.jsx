import React, { useState } from "react";

export default function AdminUsers() {
  const [doctors, setDoctors] = useState([
    { id: 1, username: "drmeera", name: "Dr. Meera", speciality: "Ayurveda" },
    { id: 2, username: "drarjun", name: "Dr. Arjun", speciality: "General Medicine" },
  ]);

  const [newDoctor, setNewDoctor] = useState({
    username: "",
    name: "",
    speciality: "",
  });

  const addDoctor = () => {
    if (!newDoctor.username || !newDoctor.name) return;
    setDoctors([...doctors, { id: Date.now(), ...newDoctor }]);
    setNewDoctor({ username: "", name: "", speciality: "" });
  };

  const removeDoctor = (id) => setDoctors(doctors.filter((d) => d.id !== id));

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Manage Doctors</h2>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Add New Doctor</h3>
        <div className="flex gap-2 flex-wrap">
          <input
            value={newDoctor.username}
            onChange={(e) => setNewDoctor({ ...newDoctor, username: e.target.value })}
            placeholder="Username"
            className="p-2 border rounded flex-1"
          />
          <input
            value={newDoctor.name}
            onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
            placeholder="Full Name"
            className="p-2 border rounded flex-1"
          />
          <input
            value={newDoctor.speciality}
            onChange={(e) => setNewDoctor({ ...newDoctor, speciality: e.target.value })}
            placeholder="Speciality"
            className="p-2 border rounded flex-1"
          />
          <button
            onClick={addDoctor}
            className="px-3 bg-green-600 text-white rounded"
          >
            Add
          </button>
        </div>
      </div>

      <ul className="space-y-2">
        {doctors.map((doc) => (
          <li
            key={doc.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <span>
              <strong>{doc.name}</strong> ({doc.username}) – {doc.speciality}
            </span>
            <button
              onClick={() => removeDoctor(doc.id)}
              className="px-2 py-1 bg-red-500 text-white rounded"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
