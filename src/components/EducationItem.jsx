import React from "react";

export default function EducationItem({ item, onChange, onRemove }) {
  return (
    <div className="border rounded p-3 bg-white">

      {/* INSTITUTE + YEAR */}
      <div className="flex gap-2">
        <input
          value={item.institute}
          onChange={(e) => onChange(item.id, { institute: e.target.value })}
          placeholder="Institute Name"
          className="flex-1 border rounded px-2 py-1"
        />

 <input
  value={item.yearRange}
  onChange={(e) => onChange(item.id, { yearRange: e.target.value })}
  placeholder="Years (e.g. 2020–2024)"
  className="border rounded px-2 py-1 w-16 md:w-20"
/>


      </div>

      {/* DEGREE */}
      <input
        value={item.degree}
        onChange={(e) => onChange(item.id, { degree: e.target.value })}
        placeholder="Degree / Course"
        className="w-full mt-2 border rounded px-2 py-1"
      />

      {/* DESCRIPTION */}
      <textarea
        value={item.description}
        onChange={(e) => onChange(item.id, { description: e.target.value })}
        placeholder="Description"
        className="w-full mt-2 border rounded p-2 min-h-[70px]"
      />

      {/* REMOVE BUTTON */}
      <button
        onClick={() => onRemove(item.id)}
        className="mt-3 px-3 py-1 bg-red-500 text-white rounded"
      >
        Remove
      </button>
    </div>
  );
}
