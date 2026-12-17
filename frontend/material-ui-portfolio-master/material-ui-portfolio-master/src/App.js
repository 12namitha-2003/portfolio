
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import CssBaseline from "@material-ui/core/CssBaseline";

import Navbar from "./components/Navbar";
import VisitorTracker from "./components/VisitorTracker";

import "./App.css";

// Lazy-load pages
const Home = lazy(() => import("./components"));
const About = lazy(() => import("./components/About"));
const WhatIDo = lazy(() => import("./components/WhatIDo"));
const Resume = lazy(() => import("./components/Resume"));
const Portfolio = lazy(() => import("./components/Portfolio"));
const Contact = lazy(() => import("./components/Contact"));

// Lazy-load private dashboard pages
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const VisitorDashboard = lazy(() => import("./components/VisitorDashboard"));

function App() {
  return (
    <BrowserRouter>
      <CssBaseline />

      <VisitorTracker />

      <Suspense
        fallback={
          <div className="page-loading">
            Loading...
          </div>
        }
      >
        <Switch>
          {/* Private Portfolio Management */}
          <Route exact path="/manage" component={AdminLogin} />

          <Route path="/manage/dashboard" component={AdminDashboard} />

          {/* Visitor Analytics */}
          <Route exact path="/my-dashboard" component={VisitorDashboard} />

          {/* Public Portfolio Website */}
          <Route path="/">
            <Navbar />

            <main className="main-content">
              <Switch>
                <Route exact path="/" component={Home} />
                <Route exact path="/about" component={About} />
                <Route exact path="/what-i-do" component={WhatIDo} />
                <Route exact path="/resume" component={Resume} />
                <Route exact path="/portfolio" component={Portfolio} />
                <Route exact path="/contact" component={Contact} />
              </Switch>
            </main>
          </Route>
        </Switch>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
