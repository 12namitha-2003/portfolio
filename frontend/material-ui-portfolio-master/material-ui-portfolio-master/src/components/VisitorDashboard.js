import "./VisitorDashboard.css";
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
} from "@material-ui/core";

import { API_BASE_URL } from "../services/adminApi";

function getCookie(name) {
  const cookies = document.cookie ? document.cookie.split(";") : [];

  for (let cookie of cookies) {
    cookie = cookie.trim();

    if (cookie.startsWith(`${name}=`)) {
      return decodeURIComponent(cookie.substring(name.length + 1));
    }
  }

  return "";
}

async function getCsrfToken() {
  await fetch(`${API_BASE_URL}/api/analytics/csrf/`, {
    method: "GET",
    credentials: "include",
  });

  return getCookie("csrftoken");
}

function VisitorDashboard() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [dashboard, setDashboard] = useState(null);
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [visitorHistory, setVisitorHistory] = useState(null);

  const loadDashboard = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/analytics/dashboard/`,
        { credentials: "include" }
      );

      if (!response.ok) {
        setLoggedIn(false);
        setDashboard(null);
        return;
      }

      const data = await response.json();
      setDashboard(data);
      setLoggedIn(true);
    } catch (error) {
      console.error("Dashboard loading failed:", error);
      setLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkLogin = async () => {
      await getCsrfToken();
      await loadDashboard();
    };

    checkLogin();
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError("");

    try {
      const csrfToken = await getCsrfToken();

      const response = await fetch(
        `${API_BASE_URL}/api/analytics/login/`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setLoginError(data.error || "Login failed. Check your credentials.");
        return;
      }

      setPassword("");
      await getCsrfToken();
      await loadDashboard();
    } catch (error) {
      console.error("Login failed:", error);
      setLoginError("Unable to connect to the server.");
    }
  };

  const handleLogout = async () => {
    try {
      const csrfToken = await getCsrfToken();

      await fetch(`${API_BASE_URL}/api/analytics/logout/`, {
        method: "POST",
        credentials: "include",
        headers: {
          "X-CSRFToken": csrfToken,
        },
      });

      setLoggedIn(false);
      setDashboard(null);
      setSelectedVisitor(null);
      setVisitorHistory(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const viewVisitorHistory = async (visitorId) => {
    try {
      setSelectedVisitor(visitorId);
      setVisitorHistory(null);

      const response = await fetch(
        `${API_BASE_URL}/api/analytics/history/?visitor_id=${encodeURIComponent(
          visitorId
        )}`,
        { credentials: "include" }
      );

      if (!response.ok) {
        throw new Error("Could not load visitor history.");
      }

      const data = await response.json();
      setVisitorHistory(data);
    } catch (error) {
      console.error("Visitor history error:", error);
      setVisitorHistory({ error: error.message });
    }
  };

  if (loading) {
    return (
      <Box className="analytics-loading">
        <CircularProgress />
      </Box>
    );
  }

  if (!loggedIn) {
    return (
      <Box className="analytics-login-page">
        <Card className="analytics-login-card">
          <CardContent>
            <Typography variant="h4" className="analytics-title">
              Visitor Analytics
            </Typography>

            <Typography className="analytics-subtitle">
              Sign in to view your portfolio visitors.
            </Typography>

            <form onSubmit={handleLogin}>
              <TextField
                label="Username"
                variant="outlined"
                fullWidth
                margin="normal"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {loginError && (
                <Typography className="analytics-error">
                  {loginError}
                </Typography>
              )}

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                className="analytics-login-button"
              >
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </Box>
    );
  }

  if (!dashboard) {
    return (
      <Box className="analytics-page">
        <Typography>Unable to load analytics.</Typography>
        <Button onClick={loadDashboard}>Try again</Button>
        <Button onClick={handleLogout}>Logout</Button>
      </Box>
    );
  }

  const stats = [
    {
      title: "Total Visits",
      value: dashboard.total_visits ?? 0,
    },
    {
      title: "Unique Visitors",
      value: dashboard.unique_visitors ?? 0,
    },
    {
      title: "Today's Visits",
      value: dashboard.today_visits ?? 0,
    },
  ];

  return (
    <Box className="analytics-page">
      <Box className="analytics-header">
        <Box>
          <Typography variant="h4" className="analytics-title">
            Visitor Analytics
          </Typography>
          <Typography className="analytics-subtitle">
            Monitor activity on your portfolio website.
          </Typography>
        </Box>

        <Button variant="outlined" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={4} key={stat.title}>
            <Card className="analytics-stat-card">
              <CardContent>
                <Typography className="analytics-stat-label">
                  {stat.title}
                </Typography>
                <Typography variant="h3" className="analytics-stat-value">
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box className="analytics-section">
        <Typography variant="h5" className="analytics-section-title">
          Page Visits
        </Typography>

        <Paper className="analytics-table-wrapper">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Page</TableCell>
                <TableCell>Visits</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {(dashboard.page_counts || []).map((item, index) => (
                <TableRow key={item.page || index}>
                  <TableCell>{item.page}</TableCell>
                  <TableCell>{item.count}</TableCell>
                </TableRow>
              ))}

              {(!dashboard.page_counts ||
                dashboard.page_counts.length === 0) && (
                <TableRow>
                  <TableCell colSpan={2}>No page visits yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      </Box>

      <Box className="analytics-section">
        <Typography variant="h5" className="analytics-section-title">
          Recent Visitors
        </Typography>

        <Paper className="analytics-table-wrapper">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Visitor ID</TableCell>
                <TableCell>Page</TableCell>
                <TableCell>Device</TableCell>
                <TableCell>Browser</TableCell>
                <TableCell>Visited At</TableCell>
                <TableCell>History</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {(dashboard.recent_visits || []).map((visit, index) => (
                <TableRow key={visit.id || index}>
                  <TableCell>
                    {visit.visitor_id
                      ? visit.visitor_id.slice(0, 8)
                      : "Unknown"}
                  </TableCell>
                  <TableCell>{visit.page}</TableCell>
                  <TableCell>{visit.device_type || "Unknown"}</TableCell>
                  <TableCell>{visit.browser || "Unknown"}</TableCell>
                  <TableCell>
                    {visit.visited_at
                      ? new Date(visit.visited_at).toLocaleString()
                      : "-"}
                  </TableCell>
                  <TableCell>
                    <Button
                      color="primary"
                      onClick={() =>
                        viewVisitorHistory(visit.visitor_id)
                      }
                      disabled={!visit.visitor_id}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {(!dashboard.recent_visits ||
                dashboard.recent_visits.length === 0) && (
                <TableRow>
                  <TableCell colSpan={6}>No visitors recorded yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      </Box>

      {selectedVisitor && (
        <Box className="analytics-section">
          <Typography variant="h5" className="analytics-section-title">
            Visitor History: {selectedVisitor.slice(0, 8)}
          </Typography>

          {!visitorHistory && <CircularProgress />}

          {visitorHistory?.error && (
            <Typography className="analytics-error">
              {visitorHistory.error}
            </Typography>
          )}

          {visitorHistory && !visitorHistory.error && (
            <Paper className="analytics-table-wrapper">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Page</TableCell>
                    <TableCell>Device</TableCell>
                    <TableCell>Browser</TableCell>
                    <TableCell>Visited At</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {(visitorHistory.visits || []).map((visit, index) => (
                    <TableRow key={visit.id || index}>
                      <TableCell>{visit.page}</TableCell>
                      <TableCell>{visit.device_type || "Unknown"}</TableCell>
                      <TableCell>{visit.browser || "Unknown"}</TableCell>
                      <TableCell>
                        {visit.visited_at
                          ? new Date(visit.visited_at).toLocaleString()
                          : "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          )}
        </Box>
      )}
    </Box>
  );
}

export default VisitorDashboard;
