import ProjectRow from "../components/ProjectRow";
import Reveal from "../components/Reveal";
import { projectGroups } from "../data";
import "./Projects.css";

const Projects = () => {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <Reveal as="h2" className="section_title">
          Meus <span>Projetos</span>
        </Reveal>

        <div className="projects_groups">
          {projectGroups.map((group, index) => (
            <ProjectRow
              key={group.id}
              group={group}
              delay={index * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
