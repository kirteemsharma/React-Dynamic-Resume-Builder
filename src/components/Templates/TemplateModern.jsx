import React from "react";

export default function TemplateModern({ data }) {
  return (
    <div className="w-full max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden border p-10">

      {/* ===== HEADER (Your Name + Role) ===== */}
      <div className="text-center py-10 bg-white">

  {/* NAME */}
  <h1 className="text-4xl font-extrabold tracking-wide text-gray-900 uppercase">
    {data.fullName || "Your Name"}
  </h1>

  {/* ROLE */}
  <p className="text-xl text-gray-600 mt-2 tracking-wide">
    {data.role || "Professional Title"}
  </p>

  {/* CONTACT ROW */}
  <div className="flex items-center justify-center gap-8 mt-6 text-gray-600 text-[15px]">

    {/* PHONE */}
    <div className="flex items-center gap-2">
      <span>📞</span>
      <span>{data.phone || "+123-456-7890"}</span>
    </div>

    {/* EMAIL */}
    <div className="flex items-center gap-2">
      <span>✉️</span>
      <span>{data.email || "hello@example.com"}</span>
    </div>

    {/* LOCATION */}
    <div className="flex items-center gap-2">
      <span>📍</span>
      <span>{data.address || "Your City, Country"}</span>
    </div>

  </div>
</div>


      {/* Thick underline */}
      <div className="mx-auto w-32 border-b-4 border-black mb-12"></div>

      {/* ======================================================= */}
      {/* ===================== 1. ABOUT ME ===================== */}
      {/* ======================================================= */}
      <div className="mb-12">
        <h2 className="text-xl font-bold uppercase tracking-wide mb-3">
          About Me
        </h2>

        <p className="text-gray-700 text-[15px] leading-relaxed">
          {data.about ||
            "Write about yourself here. This section will update live from user input."}
        </p>

        <hr className="mt-6 border-gray-300" />
      </div>

      {/* ======================================================= */}
      {/* ==================== 2. EDUCATION ====================== */}
      {/* ======================================================= */}
      <div className="mb-12">
        <h2 className="text-xl font-bold uppercase tracking-wide mb-3">
          Education
        </h2>

        {(data.education || []).length === 0 && (
          <p className="text-gray-600">No education added.</p>
        )}

        {(data.education || []).map((edu, i) => (
          <div key={i} className="mb-8">
            <p className="text-sm text-gray-600">
              {edu.institute} {edu.yearRange ? `| ${edu.yearRange}` : ""}
            </p>

            <p className="font-semibold mt-1">{edu.degree}</p>

            <p className="text-gray-700 text-[15px] leading-relaxed mt-1">
              {edu.description}
            </p>
          </div>
        ))}

        <hr className="border-gray-300" />
      </div>

      {/* ======================================================= */}
      {/* ================ 3. WORK EXPERIENCE ==================== */}
      {/* ======================================================= */}
      <div className="mb-12">
        <h2 className="text-xl font-bold uppercase tracking-wide mb-3">
          Work Experience
        </h2>

        {(data.experiences || []).length === 0 && (
          <p className="text-gray-600">No experience added.</p>
        )}

        {(data.experiences || []).map((exp, i) => (
          <div key={i} className="mb-8">
            <p className="text-sm text-gray-600">
              {exp.company} {exp.duration ? `| ${exp.duration}` : ""}
            </p>

            <p className="font-semibold mt-1">{exp.title}</p>

            <p className="text-gray-700 text-[15px] leading-relaxed mt-1">
              {exp.description}
            </p>
          </div>
        ))}

        <hr className="border-gray-300" />
      </div>

      {/* ======================================================= */}
      {/* ==================== 4. SKILLS ========================= */}
      {/* ======================================================= */}
      <div className="mb-12">
  <h2 className="text-xl font-bold uppercase tracking-wide mb-3">
    Skills
  </h2>

  <ul className="list-disc list-inside space-y-1 text-gray-700">
    {(data.skills || []).map((skill, i) => (
      <li key={i} className="text-[15px]">{skill}</li>
    ))}
  </ul>

  <hr className="mt-6 border-gray-300" />
</div>

    </div>
  );
}
