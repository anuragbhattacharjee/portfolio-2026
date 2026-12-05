import { Link } from "react-router-dom";
import fallbackBlogImage from "../assets/blogs/fallback.jpeg";
import ProfileIcon from "../components/ProfileIcon";
import ProjectList from "../components/ProjectList";
import Recommendations from "../components/Recommendations";
import ResearchCard from "../components/ResearchCard";
import { blogs } from "../data/blogs";
import { experiences } from "../data/experiences";
import { connectProfiles, externalProfiles } from "../data/links";
import { projects } from "../data/projects";
import { recommendations } from "../data/recommendations";
import { researchItems } from "../data/researches";
import "./HomePage.css";

const selectedProjects = projects.filter((project) => project.featured);

function HomePage() {
  return (
    <>
      <header
        className="cp-home-hero"
        id="home"
        aria-label="Anurag Bhattacharjee, full stack developer and software engineer"
      >
        <div>
          <div className="cp-kicker">
            Full Stack Developer &amp; Software Engineer · Canada{" "}
            <span className="cp-canada-flag" aria-hidden="true">
              🇨🇦
            </span>
          </div>
          <h1 className="cp-display cp-home-title">
            10+ years of professional experience, specialising
            on <em>Python, React/TypeScript and applied AI.</em>
          </h1>
        </div>
        <div className="cp-home-side">
          <p className="cp-body">
            I&apos;m a full-stack software engineer with 10+ years across
            software development, applied AI and machine learning research. I
            specialize in Python, TypeScript and React. I&apos;ve led development
            teams, owned production releases and modernized legacy applications.
            For my master&apos;s thesis, I built BERT-KenMeSH, a biomedical
            indexing model that achieved 94% Precision@1. I&apos;m open to
            full-stack and applied AI engineering roles.
          </p>
          <div className="cp-home-actions">
            <a
              className="cp-text-link"
              href="/Anurag_Bhattacharjee_Resume_2026.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Read my résumé ↗
            </a>
          </div>
        </div>
      </header>

      <section className="cp-connect" aria-labelledby="connect-title">
        <div className="cp-connect-copy">
          <div className="cp-kicker">Open To Work</div>
          <h2 id="connect-title">Let&apos;s connect and discuss possibilities.</h2>
          <p>
            I&apos;m currently open to full-time software engineering roles,
            business ideas and creative ventures.
          </p>
        </div>
        <div className="cp-connect-links" aria-label="Ways to connect">
          {connectProfiles.map((profile) => {
            const opensNewTab = profile.url.startsWith("http");

            return (
              <a
                className="cp-connect-link"
                key={profile.name}
                href={profile.url}
                target={opensNewTab ? "_blank" : undefined}
                rel={opensNewTab ? "noreferrer" : undefined}
                aria-label={"Connect with Anurag on " + profile.name}
              >
                <ProfileIcon icon={profile.icon} color={profile.color} />
                <span>{profile.name}</span>
              </a>
            );
          })}
        </div>
      </section>

      <Recommendations items={recommendations} />

      <section className="cp-experience" id="experiences" aria-labelledby="experience-title">
        <div className="cp-section-head">
          <h2 className="cp-section-title" id="experience-title">Professional Experience &amp; Leadership</h2>
        </div>

        <div className="cp-experience-list">
          {experiences.map((item) => (
            <article className="cp-experience-row" key={item.company}>
              <div>
                <h3>{item.company}</h3>
                {item.roles.map((role) => (
                  <p className="cp-experience-role" key={role.title}>
                    <span>{role.title}</span>
                    <span className="cp-mono">{role.period}</span>
                  </p>
                ))}
              </div>

              <div>
                <ul className="cp-body cp-experience-highlights">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                {item.caseStudy && (
                  <Link className="cp-text-link cp-experience-case-study" to={`/projects/${item.caseStudy.slug}`}>
                    {item.caseStudy.label} ↗
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" aria-labelledby="selected-projects-title">
        <div className="cp-section-head">
          <h2 className="cp-section-title" id="selected-projects-title">Selected projects</h2>
          <Link className="cp-mono" to="/projects">
            All projects →
          </Link>
        </div>
        <ProjectList projects={selectedProjects} />
      </section>

      <section id="research">
        <div className="cp-section-head">
          <h2 className="cp-section-title">AI/ML research</h2>

          <Link className="cp-mono" to="/researches">
            All research →
          </Link>
        </div>

        {researchItems.slice(0, 2).map((research) => (
          <ResearchCard key={research.slug} research={research} />
        ))}
      </section>

      <section className="cp-blogs" id="blogs">
        <div className="cp-section-head">
          <h2 className="cp-section-title">Blogs</h2>

          <Link className="cp-mono" to="/blogs">
            All blogs →
          </Link>
        </div>

        <div className="cp-blog-preview-grid">
          {blogs.slice(0, 3).map((blog) => (
            <a
              className="cp-blog-preview"
              key={blog.url}
              href={blog.url}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={blog.image}
                alt={blog.imageAlt}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = fallbackBlogImage;
                }}
              />
              <div>
                <time className="cp-mono" dateTime={blog.date}>
                  {blog.date}
                </time>
                <h3>{blog.title}</h3>
                {blog.description && <p>{blog.description}</p>}
              </div>
              <span className="cp-index-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      <section
        className="cp-profile-section"
        aria-labelledby="profiles-title"
      >
        <div className="cp-section-head cp-section-head-with-copy">
          <div>
            <h2 className="cp-section-title" id="profiles-title">
              Code, writing & community
            </h2>
            <p className="cp-body">
              A wider trail of open-source projects, technical answers,
              programming practice and published writing.
            </p>
          </div>
        </div>

        <div className="cp-profile-grid">
          {externalProfiles.map((profile) => (
            <a
              className="cp-profile-link"
              key={profile.url}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="cp-profile-link-main">
                <ProfileIcon icon={profile.icon} color={profile.color} />
                <div>
                  <h3>{profile.name}</h3>
                  <p>{profile.description}</p>
                </div>
              </div>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

    </>
  );
}

export default HomePage;
