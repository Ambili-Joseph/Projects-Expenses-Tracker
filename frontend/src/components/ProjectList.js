import React from "react";
import ProjectItem from "./ProjectItem";

function ProjectList({ projects, onUpdate }) {
  return (
    <>
      <h2>Projects</h2>
      {projects.map(project => (
        <ProjectItem key={project.id} project={project} onUpdate={onUpdate} />
      ))}
    </>
  );
}

export default ProjectList;
