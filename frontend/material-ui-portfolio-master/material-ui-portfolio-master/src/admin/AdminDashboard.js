
import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@material-ui/core";

import {
  Dashboard as DashboardIcon,
  Home as HomeIcon,
  Person as PersonIcon,
  Code as CodeIcon,
  Description as ResumeIcon,
  Folder as PortfolioIcon,
  Mail as ContactIcon,
  BarChart as AnalyticsIcon,
  ExitToApp as LogoutIcon,
  AccountCircle as AccountCircleIcon,
} from "@material-ui/icons";

import {
  Switch,
  Route,
  NavLink,
  useHistory,
  useRouteMatch,
} from "react-router-dom";

import { adminRequest } from "../services/adminApi";
import "./AdminDashboard.css";

import HomeEditor from "./pages/HomeEditor";
import ProfilePhotoEditor from "./pages/ProfilePhotoEditor";
import AboutEditor from "./pages/AboutEditor";
import WhatIDoEditor from "./pages/WhatIDoEditor";
import ResumeEditor from "./pages/ResumeEditor";
import PortfolioEditor from "./pages/PortfolioEditor";

import AnalyticsPage from "./pages/AnalyticsPage";

const menuItems = [
  { name: "Overview", path: "", icon: DashboardIcon },
  { name: "Home", path: "/home", icon: HomeIcon },
  { name: "Profile Photo", path: "/profile-photo", icon: AccountCircleIcon },
  { name: "About Me", path: "/about", icon: PersonIcon },
  { name: "What I Do", path: "/what-i-do", icon: CodeIcon },
  { name: "Resume", path: "/resume", icon: ResumeIcon },
  { name: "Portfolio", path: "/portfolio", icon: PortfolioIcon },
  
  { name: "Analytics", path: "/analytics", icon: AnalyticsIcon },
];

function Overview() {
  return (
    <div>
      <Typography variant="h4" className="admin-page-title">
        Dashboard Overview
      </Typography>

      <Typography color="textSecondary">
        Manage all your portfolio content from one place.
      </Typography>

      <div className="admin-overview-grid">
        {menuItems.slice(1).map((item) => {
          const Icon = item.icon;

          return (
            <div className="admin-overview-card" key={item.name}>
              <Icon />
              <Typography variant="h6">{item.name}</Typography>
              <Typography color="textSecondary">
                Manage your {item.name.toLowerCase()} section.
              </Typography>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { path, url } = useRouteMatch();
  const history = useHistory();

  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    let mounted = true;

    adminRequest("/api/analytics/me/")
      .then((data) => {
        if (!mounted) return;

        setAuthorized(true);
        setUsername(data.username);
      })
      .catch((error) => {
        console.error("Authorization check failed:", error);

        if (mounted) {
          history.replace("/manage");
        }
      })
      .finally(() => {
        if (mounted) {
          setChecking(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [history]);

  const handleLogout = async () => {
    try {
      await adminRequest("/api/analytics/logout/", {
        method: "POST",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      history.replace("/manage");
    }
  };

  if (checking) {
    return (
      <div className="admin-loading">
        <CircularProgress />
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Typography variant="h6">
            Portfolio CMS
          </Typography>

          <Typography variant="caption">
            Management Dashboard
          </Typography>
        </div>

        <nav className="admin-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                exact
                to={`${url}${item.path}`}
                className="admin-nav-link"
                activeClassName="admin-nav-active"
              >
                <Icon fontSize="small" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <Button
          className="admin-logout"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <Typography>
            Welcome, <strong>{username}</strong>
          </Typography>

          <Button
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </header>

        <section className="admin-page-content">
          <Switch>
            <Route exact path={path} component={Overview} />
            <Route path={`${path}/home`} component={HomeEditor} />
            <Route
              path={`${path}/profile-photo`}
              component={ProfilePhotoEditor}
            />
            <Route path={`${path}/about`} component={AboutEditor} />
            <Route
              path={`${path}/what-i-do`}
              component={WhatIDoEditor}
            />
            <Route path={`${path}/resume`} component={ResumeEditor} />
            <Route
              path={`${path}/portfolio`}
              component={PortfolioEditor}
            />
          
            <Route
              path={`${path}/analytics`}
              component={AnalyticsPage}
            />
 
          </Switch>
        </section>
      </main>
    </div>
  );
}
