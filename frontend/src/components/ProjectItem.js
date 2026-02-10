import React, { useState } from "react";
import ExpenseList from "./ExpenseList";

function ProjectItem({ project, onUpdate }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
      <h3>{project.name}</h3>
      <p>Client: {project.client_name}</p>
      <p>Budget: {project.estimated_budget}</p>
      <p>Total Expense: {project.total_expenses}</p>
      <p>Remaining Budget: {project.remaining_budget}</p>

      <button onClick={() => setOpen(!open)}>
        {open ? "Hide Expenses" : "View Expenses"}
      </button>

      {open && <ExpenseList projectId={project.id} onUpdate={onUpdate} />}
    </div>
  );
}

export default ProjectItem;
