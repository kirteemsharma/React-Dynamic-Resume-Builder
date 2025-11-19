import React from "react";
import TemplateModern from "./Templates/TemplateModern";

export default function PreviewPanel({ state }) {
  return (
    <div id="resume-preview">
      <TemplateModern data={state} />
    </div>
  );
}
