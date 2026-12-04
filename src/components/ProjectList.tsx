import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import "../pages/PageLayout.css";

type ProjectListProps = {
  projects: Project[];
};

function ProjectList({ projects }: ProjectListProps) {
  return (
    <ul className="cp-project-list" role="list">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link className="cp-index-row cp-project-row" to={`/projects/${project.slug}`}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="cp-tag-row">
              {project.technologies.slice(0, 4).map((technology) => (
                <span className="cp-tag" key={technology}>{technology}</span>
              ))}
            </div>
            <span className="cp-index-arrow" aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default ProjectList;
