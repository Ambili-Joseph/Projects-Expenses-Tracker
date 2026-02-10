import React, { useEffect, useState } from "react";
import API from "../services/api";
import AddExpense from "./AddExpense";

function ProjectDetails({ projectId }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get(`/projects/${projectId}`).then((res) => {
      setData(res.data);
    });
  }, [projectId]);

  if (!data) return null;

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Project Details</h3>
      <p><b>{data.project.name}</b></p>

      <h4>Expenses</h4>
      <ul>
        {data.expenses.map((exp) => (
          <li key={exp.id}>
            {exp.description} – {exp.amount} ({exp.category})
          </li>
        ))}
      </ul>

      <AddExpense projectId={projectId} />
    </div>
  );
}

export default ProjectDetails;
