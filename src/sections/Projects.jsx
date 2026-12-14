import { useEffect, useState } from 'react';
import ProjectCard from '../components/projectCard.jsx';
import { getProjects } from '../services/projectService.js';

export default function Projects({ projects: initialProjects }) {
  const [projects, setProjects] = useState(initialProjects || []);

  useEffect(() => {
    if (initialProjects) return undefined;

    getProjects()
      .then((items) => setProjects(items.filter((project) => project.status !== 'Draft')))
      .catch(() => setProjects([]));
  }, [initialProjects]);
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-heading projects-heading">
          <div><p className="section-kicker">03 / Selected work</p><h2>Projects that speak<br /><span>for themselves.</span></h2></div>
          <a className="button button-outline" href="#contact">Start a project <span aria-hidden="true">↗</span></a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}