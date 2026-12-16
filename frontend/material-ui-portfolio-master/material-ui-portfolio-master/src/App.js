
import React from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import CssBaseline from "@material-ui/core/CssBaseline";

import Home from "./components";
import Resume from "./components/Resume";
import Navbar from "./components/Navbar";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import WhatIDo from "./components/WhatIDo";
import About from "./components/About";

import VisitorTracker from "./components/VisitorTracker";
import VisitorDashboard from "./components/VisitorDashboard";

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <CssBaseline />

      <VisitorTracker />

      <Switch>
        {/* Private Portfolio Management */}
        <Route exact path="/manage" component={AdminLogin} />

        <Route path="/manage/dashboard" component={AdminDashboard} />

        {/* Visitor Analytics */}
        <Route exact path="/my-dashboard">
          <VisitorDashboard />
        </Route>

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
    </BrowserRouter>
  );
}

export default App;
