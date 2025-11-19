import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from './hooks/useLocalStorage';
import FormPanel from './components/FormPanel';
import TemplateModern from './components/Templates/TemplateModern';
import { exportPDF } from './utils/exportPdf';

const defaultState = {
  fullName: '',
  role: '',
  email: '',
  phone: '',
  address: '',
  about: '',
  education: [],
  experiences: [],
  skills: []
};

export default function App() {

  const [state, setState] = useLocalStorage('resume_assignment_state', defaultState);

  // EXPERIENCE FUNCTIONS
  function addExperience() {
    const newExp = { id: uuidv4(), company: '', title: '', description: '', duration: '' };
    setState(s => ({ ...s, experiences: [newExp, ...s.experiences] }));
  }

  function removeExperience(id) {
    setState(s => ({ 
      ...s,
      experiences: s.experiences.filter(e => e.id !== id)
    }));
  }

  function updateExperience(id, data) {
    setState(s => ({
      ...s,
      experiences: s.experiences.map(e =>
        e.id === id ? { ...e, ...data } : e
      )
    }));
  }

  // RESET DATA
  function resetAll() {
    if (confirm("Reset all data?")) {
      setState(defaultState);
    }
  }

  // PDF EXPORT
  async function handleExport() {
    const el = document.getElementById("resume-preview");
    await exportPDF(el, (state.fullName || "resume") + ".pdf");
  }

  return (
    <div className="min-h-screen p-6 bg-slate-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SIDE — FORM */}
        <aside className="lg:col-span-1 bg-white rounded shadow overflow-auto">
          <div className="p-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Resume Builder</h2>

            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="text-heading bg-gradient-to-r from-lime-200 via-lime-400 to-lime-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-lime-300 dark:focus:ring-lime-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
              
                Export PDF
              </button>

              <button
                onClick={resetAll}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Reset
              </button>
            </div>
          </div>

          {/* FORM PANEL */}
          <FormPanel
            state={state}
            setState={setState}
            addExperience={addExperience}
            removeExperience={removeExperience}
            updateExperience={updateExperience}
          />
        </aside>

        {/* RIGHT SIDE — LIVE TEMPLATE */}
        <main className="lg:col-span-2">
          <h3 className="mb-3 text-sm text-slate-600">Live Preview</h3>

          <div id="resume-preview">
            <TemplateModern data={state} />
          </div>

        </main>
      </div>
    </div>
  );
}
