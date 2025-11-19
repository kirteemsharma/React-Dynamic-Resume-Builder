import React from 'react';
import AboutMeItem from './AboutMeItem';
import ExperienceItem from './ExperienceItem';
import EducationItem from './EducationItem';
import SkillInput from './SkillInput';
import { v4 as uuidv4 } from "uuid";

export default function FormPanel({
  state,
  setState,
  addExperience,
  removeExperience,
  updateExperience
}) {

  const onChangeField = (field, value) =>
    setState(s => ({ ...s, [field]: value }));

  // ADD EDUCATION FUNCTION
  function addEducation() {
    const newEdu = {
      id: uuidv4(),
      institute: "",
      degree: "",
      description: "",
      yearRange: ""
    };

    setState(s => ({
      ...s,
      education: [newEdu, ...s.education]
    }));
  }

  return (
    <div className="p-4 space-y-6">

      {/* BASIC INFO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="border rounded p-2" placeholder="Full Name" value={state.fullName} onChange={(e) => onChangeField("fullName", e.target.value)} />
        <input className="border rounded p-2" placeholder="Role" value={state.role} onChange={(e) => onChangeField("role", e.target.value)} />
        <input className="border rounded p-2" placeholder="Email" value={state.email} onChange={(e) => onChangeField("email", e.target.value)} />
        <input className="border rounded p-2" placeholder="Phone" value={state.phone} onChange={(e) => onChangeField("phone", e.target.value)} />
         <input
    className="border rounded p-2"
    placeholder="Address"
    value={state.address}
    onChange={(e) => onChangeField("address", e.target.value)}
  />
      </div>

      {/* ABOUT ME */}
      <section>
        <AboutMeItem
          value={state.about || ""}
          onChange={(val) => setState(s => ({ ...s, about: val }))}
        />
      </section>

      {/* EDUCATION */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">Education</h3>
          <button onClick={addEducation} className="bg-blue-600 text-white px-3 py-1 rounded">Add Education</button>
        </div>

        <div className="space-y-3">
          {state.education.map((edu) => (
            <EducationItem
              key={edu.id}
              item={edu}
              onChange={(id, update) =>
                setState(s => ({
                  ...s,
                  education: s.education.map(e =>
                    e.id === id ? { ...e, ...update } : e
                  )
                }))
              }
              onRemove={(id) =>
                setState(s => ({
                  ...s,
                  education: s.education.filter(e => e.id !== id)
                }))
              }
            />
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">Work Experience</h3>
          <button onClick={addExperience} className="bg-blue-600 text-white px-3 py-1 rounded">Add Experience</button>
        </div>

        <div className="space-y-3">
          {state.experiences.map((exp) => (
            <ExperienceItem key={exp.id} item={exp} onChange={updateExperience} onRemove={removeExperience} />
          ))}
        </div>
      </section>

      {/* SKILLS */}
    <SkillInput
  skills={state.skills}
  onAdd={(s) =>
    setState(st => ({ ...st, skills: Array.from(new Set([...st.skills, s])) }))
  }
  onRemove={(s) =>
    setState(st => ({ ...st, skills: st.skills.filter(x => x !== s) }))
  }
/>

    </div>
  );
}
