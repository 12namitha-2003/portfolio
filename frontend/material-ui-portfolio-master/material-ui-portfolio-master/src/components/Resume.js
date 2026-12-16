
import React, { useEffect, useState } from "react";
import "./Resume.css";

import CodeIcon from "@material-ui/icons/Code";
import StorageIcon from "@material-ui/icons/Storage";
import VisibilityIcon from "@material-ui/icons/Visibility";
import SchoolIcon from "@material-ui/icons/School";
import WorkIcon from "@material-ui/icons/Work";
import GetAppIcon from "@material-ui/icons/GetApp";
import MemoryIcon from "@material-ui/icons/Memory";
import AccountTreeIcon from "@material-ui/icons/AccountTree";

// Django API
import { API_BASE_URL } from "../services/adminApi";

// Devicon classes and Simple Icons fallbacks
const skillIcons = {
  // Programming Languages
python: {
    type: "image",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
   java: {
    type: "image",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  javascript: { type: "devicon", className: "devicon-javascript-plain colored" },

  // Frontend
  html: { type: "devicon", className: "devicon-html5-plain colored" },
  html5: { type: "devicon", className: "devicon-html5-plain colored" },
  css: { type: "devicon", className: "devicon-css3-plain colored" },
  css3: { type: "devicon", className: "devicon-css3-plain colored" },
  react: { type: "devicon", className: "devicon-react-original colored" },
  reactjs: { type: "devicon", className: "devicon-react-original colored" },

  // Backend

  django: {
  type: "image",
  src: "https://cdn.jsdelivr.net/gh/devicons/devicon@master/icons/django/django-plain.svg",
},

djangorestframeworkdrf: {
  type: "image",
  src: "https://cdn.jsdelivr.net/gh/devicons/devicon@master/icons/djangorest/djangorest-plain.svg",

},
aws: {
  type: "image",
  src: "https://cdn.jsdelivr.net/gh/devicons/devicon@master/icons/amazonwebservices/amazonwebservices-original.svg",
},

  // AI and Generative AI
  generativeai: { type: "concept", icon: MemoryIcon },
  llms: { type: "concept", icon: MemoryIcon },

  vlms: { type: "concept", icon: VisibilityIcon },
  promptengineering: { type: "concept", icon: CodeIcon },

  // Machine Learning
  machinelearning: { type: "concept", icon: MemoryIcon },
  pytorch: { type: "devicon", className: "devicon-pytorch-original colored" },
  tensorflow: { type: "devicon", className: "devicon-tensorflow-original colored" },

  // AI Frameworks and Libraries
  langchain: { type: "simple", slug: "langchain" },
    faiss: {
    type: "concept",
    icon: StorageIcon,
  },
  googlegeminiapi: { type: "simple", slug: "googlegemini" },
  gemini: { type: "simple", slug: "googlegemini" },
  opencv: { type: "devicon", className: "devicon-opencv-plain colored" },
  
  llava: { type: "concept", icon: MemoryIcon },
  yolo: { type: "concept", icon: VisibilityIcon },

  // Database
  postgresql: { type: "devicon", className: "devicon-postgresql-plain colored" },
  sql: { type: "concept", icon: StorageIcon },

  // Cloud, DevOps and Tools
 
  docker: { type: "devicon", className: "devicon-docker-plain colored" },
  git: { type: "devicon", className: "devicon-git-plain colored" },
  github: { type: "devicon", className: "devicon-github-original colored" },
  postman: { type: "devicon", className: "devicon-postman-plain colored" },
  vscode: { type: "devicon", className: "devicon-vscode-plain colored" },
  numpy: {
  type: "image",
  src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg",
},

restapidevelopment: {
  type: "concept",
  icon: AccountTreeIcon,
},

rag: {
  type: "concept",
  icon: StorageIcon,
},
};

// Normalize skill names from Django
const normalizeSkillName = (value) =>
  (value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Render the appropriate logo


function SkillLogo({ name }) {
  const normalizedName = normalizeSkillName(name);
  const logo = skillIcons[normalizedName];

  // No matching logo
  if (!logo) {
    return <CodeIcon className="resume-skill-icon" />;
  }

  // Direct SVG image
  if (logo.type === "image") {
  return (
    <img
      className="resume-skill-icon resume-brand-image"
      src={logo.src}
      alt={`${name} logo`}
      width="44"
      height="44"
      loading="lazy"
      onError={(event) => {
        console.error("Logo failed to load:", logo.src);
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

  // Simple Icons SVG
  if (logo.type === "simple") {
    return (
      <img
        className="resume-skill-icon resume-brand-image"
        src={`https://cdn.simpleicons.org/${logo.slug}`}
        alt={`${name} logo`}
        width="32"
        height="32"
        loading="lazy"
      />
    );
  }

  // Devicon CSS class
  if (logo.type === "devicon") {
    return (
      <i
        className={`${logo.className} resume-brand-icon`}
        aria-label={`${name} logo`}
        role="img"
      />
    );
  }

  // Material UI technical icon
  const IconComponent = logo.icon;

  if (typeof IconComponent === "function") {
    return <IconComponent className="resume-skill-icon" />;
  }

  // Safe fallback
  return <CodeIcon className="resume-skill-icon" />;
}



function Resume() {
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Resume content from Django
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/resume/`
        );

        if (!response.ok) {
          throw new Error("Unable to load Resume content.");
        }

        const data = await response.json();
        setResumeData(data);
      } catch (err) {
        console.error("Resume API error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, []);

  if (loading) {
    return (
      <section className="resume-page">
        <p className="resume-status">Loading Resume...</p>
      </section>
    );
  }

  if (error || !resumeData) {
    return (
      <section className="resume-page">
        <p className="resume-status">
          {error || "Resume content is not available."}
        </p>
      </section>
    );
  }

  const educations = resumeData.educations || [];
  const experiences = resumeData.experiences || [];
  const skillCategories = resumeData.skill_categories || [];

  return (
    <section className="resume-page">

      {/* Resume Heading */}
      <div className="resume-heading">
        <h1 className="resume-background-title">
          {resumeData.background_heading}
        </h1>

        <div className="resume-heading-content">
          <h2>{resumeData.heading}</h2>
          <span className="resume-underline"></span>
        </div>
      </div>

      {/* Education and Experience */}
      <div className="resume-timeline-grid">

        <div className="resume-column">
          <h3 className="resume-column-title">
            <SchoolIcon />
            My Education
          </h3>

          {educations.map((item) => (
            <div className="resume-card" key={item.id}>
              <span className="resume-date">
                {item.start_year} - {item.end_year}
              </span>

              <h4>{item.degree}</h4>
              <h5>{item.institution}</h5>

              {item.description && <p>{item.description}</p>}
            </div>
          ))}

          {educations.length === 0 && (
            <p className="resume-empty">
              Education details will be updated soon.
            </p>
          )}
        </div>

        <div className="resume-column">
          <h3 className="resume-column-title">
            <WorkIcon />
            My Experience
          </h3>

          {experiences.map((item) => (
            <div className="resume-card" key={item.id}>
              <span className="resume-date">
                {item.start_date} - {item.end_date || "Present"}
              </span>

              <h4>{item.job_title}</h4>
              <h5>{item.company}</h5>
              <p>{item.description}</p>
            </div>
          ))}

          {experiences.length === 0 && (
            <p className="resume-empty">
              Experience details will be updated soon.
            </p>
          )}
        </div>
      </div>

      {/* Skills */}
      <div className="resume-skills-section">
        <h3 className="resume-column-title">
          <CodeIcon />
          My Skills
        </h3>

        <div className="resume-skills-grid">
          {skillCategories.map((category) => (
            <div
              className="resume-skill-category"
              key={category.id}
            >
              <h4>{category.name}</h4>

              <div className="resume-skill-items">
                {(category.skills || []).map((skill) => (
                  <div
                    className="resume-skill-card"
                    key={skill.id}
                    title={skill.name}
                  >
                    <SkillLogo name={skill.name} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Download CV */}
      {resumeData.cv_file && (
        <div className="resume-download-section">
          <a
            href={resumeData.cv_file}
            className="resume-download-button"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            Download CV
            <GetAppIcon />
          </a>
        </div>
      )}

    </section>
  );
}

export default Resume;
