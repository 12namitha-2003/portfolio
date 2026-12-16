import { API_BASE_URL } from "../services/adminApi";
import React, { useEffect, useState } from "react";
import "./About.css";

const response = await fetch(`${API_BASE_URL}/api/about/`);

function About() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/about/`);

        if (!response.ok) {
          throw new Error("Unable to load About Me content.");
        }

        const data = await response.json();
        setAboutData(data);

      } catch (err) {
        console.error("About API error:", err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchAboutContent();
  }, []);

  if (loading) {
    return (
      <section className="about-page">
        <p className="about-status">Loading About Me...</p>
      </section>
    );
  }

  if (error || !aboutData) {
    return (
      <section className="about-page">
        <p className="about-status">
          {error || "About Me content is not available."}
        </p>
      </section>
    );
  }

  return (
    <section className="about-page">

      <div className="about-container">

        {/* Left Column: Introduction */}
        <div className="about-introduction">

          {/* Animated Heading */}
          <div className="about-section-heading">

            <h1 className="about-background-title">
              ABOUT ME
            </h1>

            <div className="about-heading-content">
              <h2>{aboutData.heading}</h2>
              <span className="about-underline"></span>
            </div>

          </div>

          {/* Introduction Title */}
          <h3 className="about-intro-title">
            {aboutData.intro_title}
          </h3>

          {/* Introduction Description */}
          <p className="about-description">
            {aboutData.short_intro}
          </p>

        </div>

        {/* Right Column: Personal Information */}
        <div className="about-personal-info">

          <div className="about-info-item">
            <span className="about-label">Name:</span>

            <span className="about-value">
              {aboutData.full_name}
            </span>
          </div>

          <div className="about-info-item">
            <span className="about-label">Email:</span>

            <a
              href={`mailto:${aboutData.email}`}
              className="about-email"
            >
              {aboutData.email || "Not provided"}
            </a>
          </div>

          <div className="about-info-item">
            <span className="about-label">From:</span>

            <span className="about-value">
              {aboutData.location}
            </span>
          </div>

          {/* Download CV */}
          {aboutData.cv_file && (
            <a
              href={aboutData.cv_file}
              className="about-download-btn"
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              Download CV
            </a>
          )}

        </div>

      </div>

    </section>
  );
}

export default About;
