import { useState } from "react";
import type { PersonType } from "../types/Persontype";
import { SelectNotify } from "./Alerts/Selectnotify";
import { UpdatePerson } from "../services/Updateperson";

type PersonCardProps = {
  person: PersonType;
};

export default function PersonCard({ person }: PersonCardProps) {
  const [isfound, setisfoun] = useState(false);
  const [notify, setnotify] = useState(false);
  if (isfound) {
    const id = person.id;
    UpdatePerson({ id });
  }

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-md p-5 border hover:shadow-lg transition">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-semibold text-gray-800">{person.name}</h2>

        <span
          className={`px-3 py-1 text-sm rounded-full ${
            person.isfound
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {person.isfound ? "Found" : "Missing"}
        </span>
      </div>

      {/* Age + Last Seen */}
      <p className="text-gray-600 mt-2">
        <span className="font-medium">Age:</span> {person.age}
      </p>

      <p className="text-gray-600">
        <span className="font-medium">Last Seen:</span> {person.lastseen}
      </p>

      {/* District */}
      {person.district && (
        <p className="text-gray-600">
          <span className="font-medium">District:</span> {person.district}
        </p>
      )}

      {/* Description */}
      <p className="mt-3 text-gray-700 leading-6">{person.description}</p>

      {/* Contact */}
      <div className="mt-5">
        <button
          onClick={() => setnotify(true)}
          className="block w-full text-center bg-blue-500 hover:bg-blue-600 
                     text-white py-2 rounded-lg transition font-medium"
        >
          {person.isfound ? "See Found details" : "Set Person is found"}
        </button>
      </div>
      {notify && <SelectNotify setSelect={setisfoun} setshow={setnotify} />}
    </div>
  );
}
