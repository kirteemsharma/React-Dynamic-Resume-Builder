import React, { useState } from "react";

export default function SkillInput({ skills = [], onAdd, onRemove }) {
  const [input, setInput] = useState("");

  const addSkill = () => {
    const skill = input.trim();
    if (!skill) return;
    if (skills.includes(skill)) return;
    onAdd(skill);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div>
      {/* Input row */}
      <div className="flex gap-2">
        <input
          className="border rounded p-2 flex-1"
          placeholder="Type a skill and press Enter"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addSkill}
          className="bg-blue-600 text-white px-4 py-1 rounded"
        >
          Add
        </button>
      </div>

      {/* Clean professional bullet list */}
      <ul className="mt-3 list-disc list-inside space-y-1 text-gray-800">
        {skills.map((skill) => (
          <li key={skill} className="flex justify-between items-center">
            <span>{skill}</span>
            <button
              onClick={() => onRemove(skill)}
              className="text-red-600 font-bold"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {skills.length === 0 && (
        <p className="text-sm text-gray-500 mt-2">No skills added yet.</p>
      )}
    </div>
  );
}
