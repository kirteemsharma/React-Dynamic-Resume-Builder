# Resume Builder - Assignment (JS Version)

- Controlled inputs
- Dynamic experience rows (add/remove/edit)
- Dynamic skills (Enter to add, click to remove)
- Live preview updates in real-time
- LocalStorage persistence
- Export to PDF (html2canvas + jsPDF)
- Built with React + Tailwind (no form libraries)

## Run locally
1. npm install
2. npm run dev
3. Open http://localhost:5173/

## Notes
- The form state is saved under localStorage key: `resume_assignment_state`
- All inputs are controlled and synced to preview immediately.
