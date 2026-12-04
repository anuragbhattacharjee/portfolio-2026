import Breadcrumb from "../components/Breadcrumb";
import ProjectList from "../components/ProjectList";
import { projects } from "../data/projects";
import "./PageLayout.css";
import "./ProjectsPage.css";

const professionalProjects = projects.filter(
  (project) => project.category === "professional",
);
const personalProjects = projects.filter(
  (project) => project.category === "personal",
);

function ProjectsPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Projects" },
        ]}
      />

      <header className="cp-page-intro">
        <h1 className="cp-heading">Projects</h1>
      </header>

      <section aria-labelledby="professional-projects-title">
        <div className="cp-section-head">
          <h2 className="cp-section-title" id="professional-projects-title">
            Professional project case studies
          </h2>
        </div>

        <ProjectList projects={professionalProjects} />
      </section>

      <section
        className="cp-personal-projects"
        aria-labelledby="personal-projects-title"
      >
        <div className="cp-section-head">
          <h2 className="cp-section-title" id="personal-projects-title">
            Independent projects
          </h2>
          <a
            className="cp-mono"
            href="https://github.com/anuragbhattacharjee"
            target="_blank"
            rel="noreferrer"
          >
            More on GitHub ↗
          </a>
        </div>

        <ProjectList projects={personalProjects} />
      </section>
    </>
  );
}

export default ProjectsPage;
