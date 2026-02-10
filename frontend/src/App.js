import React, { useEffect, useState } from "react";
import AddProject from "./components/AddProject";
import ProjectList from "./components/ProjectList";
import { getProjects } from "./services/api";

function App() {
  const [projects, setProjects] = useState([]);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Project Tracker</h1>
      <AddProject onProjectAdded={loadProjects} />
      <hr />
      <ProjectList projects={projects} onUpdate={loadProjects} />
    </div>
  );
}

export default App;
