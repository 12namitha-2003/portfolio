
import React, { useEffect, useState } from "react";
import "./WhatIDo.css";

import CodeIcon from "@material-ui/icons/Code";
import LanguageIcon from "@material-ui/icons/Language";
import StorageIcon from "@material-ui/icons/Storage";
import BuildIcon from "@material-ui/icons/Build";
import VisibilityIcon from "@material-ui/icons/Visibility";
import GitHubIcon from "@material-ui/icons/GitHub";
import OpenInNewIcon from "@material-ui/icons/OpenInNew";

import { API_BASE_URL } from "../services/adminApi";

// Service icons
const serviceIcons = {
  code: CodeIcon,
  web: LanguageIcon,
  api: BuildIcon,
  ai: CodeIcon,
  vision: VisibilityIcon,
  database: StorageIcon,
};

function WhatIDo() {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch What I Do content from Django
  useEffect(() => {
    const fetchWhatIDo = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/what-i-do/`
        );

        if (!response.ok) {
          throw new Error("Unable to load What I Do content.");
        }

        const data = await response.json();
        setPageData(data);

      } catch (err) {
        console.error("What I Do API error:", err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchWhatIDo();
  }, []);

  // Loading state
  if (loading) {
    return (
      <section className="whatido-page">
        <p className="whatido-status">
          Loading What I Do...
        </p>
      </section>
    );
  }

  // Error state
  if (error || !pageData) {
    return (
      <section className="whatido-page">
        <p className="whatido-status">
          {error || "What I Do content is not available."}
        </p>
      </section>
    );
  }

  // Discover My Work: GitHub and LinkedIn
  const workProfiles = [
    {
      name: "GitHub",
      url: pageData.github_url,
      icon: GitHubIcon,
    },
    {
      name: "LinkedIn",
      url: pageData.linkedin_url,
      shortName: "in",
    },
  ].filter((profile) => profile.url);

  // My Coding Profiles: HackerRank and LeetCode
  const codingProfiles = [
    {
      name: "HackerRank",
      url: pageData.hackerrank_url,
      shortName: "HR",
    },
    {
      name: "LeetCode",
      url: pageData.leetcode_url,
      shortName: "LC",
    },
  ].filter((profile) => profile.url);

  return (
    <section className="whatido-page">

      {/* Section Heading */}
      <div className="whatido-heading">

        <h1 className="whatido-background-title">
          {pageData.background_heading}
        </h1>

        <div className="whatido-heading-content">
          <h2>{pageData.heading}</h2>
          <span className="whatido-underline"></span>
        </div>

      </div>

      {/* Services */}
      <div className="whatido-services">

        {pageData.services.map((service) => {
          const IconComponent =
            serviceIcons[service.icon] || CodeIcon;

          return (
            <div
              className="whatido-service"
              key={service.id}
            >

              <div className="whatido-icon-box">
                <IconComponent className="whatido-icon" />
              </div>

              <div className="whatido-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

            </div>
          );
        })}

      </div>

      {/* Discover My Work */}
      {workProfiles.length > 0 && (
        <div className="whatido-profiles">

          <h3>Discover My Work</h3>

          <div className="whatido-profile-links">

            {workProfiles.map((profile) => {
              const ProfileIcon = profile.icon;

              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  className="whatido-profile-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <span className="whatido-profile-icon">
                    {ProfileIcon ? (
                      <ProfileIcon />
                    ) : (
                      profile.shortName
                    )}
                  </span>

                  <span>{profile.name}</span>

                  <OpenInNewIcon className="whatido-external" />

                </a>
              );
            })}

          </div>

        </div>
      )}

      {/* My Coding Profiles */}
      {codingProfiles.length > 0 && (
        <div className="whatido-profiles">

          <h3>My Coding Profiles</h3>

          <div className="whatido-profile-links">

            {codingProfiles.map((profile) => {
              const ProfileIcon = profile.icon;

              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  className="whatido-profile-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <span className="whatido-profile-icon">
                    {ProfileIcon ? (
                      <ProfileIcon />
                    ) : (
                      profile.shortName
                    )}
                  </span>

                  <span>{profile.name}</span>

                  <OpenInNewIcon className="whatido-external" />

                </a>
              );
            })}

          </div>

        </div>
      )}

    </section>
  );
}

export default WhatIDo;
