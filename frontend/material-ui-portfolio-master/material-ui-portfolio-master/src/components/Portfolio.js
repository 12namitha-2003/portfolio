
import React, { useEffect, useState } from "react";
import "./Portfolio.css";

import GitHubIcon from "@material-ui/icons/GitHub";
import OpenInNewIcon from "@material-ui/icons/OpenInNew";
import CodeIcon from "@material-ui/icons/Code";

import { API_BASE_URL } from "../services/adminApi";

function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch projects from Django
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/projects/`
        );

        if (!response.ok) {
          throw new Error("Unable to load projects.");
        }

        const data = await response.json();

        setProjects(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error("Portfolio API error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section className="portfolio-page">
        <p className="portfolio-status">Loading projects...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="portfolio-page">
        <p className="portfolio-status">{error}</p>
      </section>
    );
  }

  return (
    <section className="portfolio-page">

      {/* Portfolio Heading */}
      <div className="portfolio-heading">
        <h1 className="portfolio-background-title">
          PORTFOLIO
        </h1>

        <div className="portfolio-heading-content">
          <h2>My Projects</h2>
          <span className="portfolio-underline"></span>
        </div>
      </div>

      {/* Project Cards */}
      {projects.length > 0 ? (
        <div className="portfolio-project-grid">
          {projects.map((project) => {
            const technologies = (project.technologies || "")
              .split(",")
              .map((technology) => technology.trim())
              .filter(Boolean);

            return (
              <article
                className="portfolio-project-card"
                key={project.id}
              >
                {/* Project Image */}
                <div className="portfolio-project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="portfolio-image-placeholder">
                      <CodeIcon />
                      <h3>{project.title}</h3>
                      <p>{technologies.slice(0, 3).join(" • ")}</p>
                    </div>
                  )}
                </div>

                {/* Project Information */}
                <div className="portfolio-project-content">
                  <h3>{project.title}</h3>

                  <p className="portfolio-project-description">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {technologies.length > 0 && (
                    <div className="portfolio-technologies">
                      {technologies.map((technology, index) => (
                        <span
                          className="portfolio-tech-tag"
                          key={`${project.id}-${index}`}
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Project Links */}
                  <div className="portfolio-project-actions">

                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-project-link"
                      >
                        <GitHubIcon />
                        GitHub
                        <OpenInNewIcon className="portfolio-link-external" />
                      </a>
                    )}

                    {project.live_demo_url && (
                      <a
                        href={project.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-project-link"
                      >
                        Live Demo
                        <OpenInNewIcon className="portfolio-link-external" />
                      </a>
                    )}

                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="portfolio-empty">
          <CodeIcon />
          <h3>No projects available yet</h3>
          <p>Projects will be added soon.</p>
        </div>
      )}

    </section>
  );
}

export default Portfolio;
