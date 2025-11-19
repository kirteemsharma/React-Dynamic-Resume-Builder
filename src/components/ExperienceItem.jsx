import React from "react";

export default function ExperienceItem({ item, onChange, onRemove }) {
  return (
    <div className="border rounded p-3 bg-white">

      {/* COMPANY + DURATION */}
      <div className="flex gap-2">
        <input
          value={item.company}
          onChange={(e) => onChange(item.id, { company: e.target.value })}
          placeholder="Company Name"
          className="flex-1 border rounded px-2 py-1"
        />

        <input
          value={item.duration}
          onChange={(e) => onChange(item.id, { duration: e.target.value })}
          placeholder="Duration (e.g. 2021-2023)"
          className="border rounded px-2 py-1 w-16 md:w-20"
        />
      </div>

      {/* JOB TITLE */}
      <input
        value={item.title}
        onChange={(e) => onChange(item.id, { title: e.target.value })}
        placeholder="Job Title"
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
        className="mt-2 px-3 py-1 bg-red-500 text-white rounded"
      >
        Remove
      </button>

    </div>
  );
}
