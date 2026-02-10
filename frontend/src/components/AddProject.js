import React, { useState } from "react";
import { addProject } from "../services/api";

function AddProject({ onProjectAdded }) {
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [budget, setBudget] = useState("");

  const submit = async () => {
    if (!name || !client || !budget) return alert("All fields required");

    await addProject({
      name,
      client_name: client,
      estimated_budget: budget
    });

    setName("");
    setClient("");
    setBudget("");
    onProjectAdded();
  };

  return (
    <>
      <h3>Add Project</h3>
      <input placeholder="Project Name" value={name} onChange={e => setName(e.target.value)} />
      <br /><br />
      <input placeholder="Client Name" value={client} onChange={e => setClient(e.target.value)} />
      <br /><br />
      <input placeholder="Estimated Budget" type="number" value={budget} onChange={e => setBudget(e.target.value)} />
      <br /><br />
      <button onClick={submit}>Add Project</button>
    </>
  );
}

export default AddProject;
