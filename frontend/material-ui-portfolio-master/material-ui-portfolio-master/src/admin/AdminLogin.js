
import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  CircularProgress,
} from "@material-ui/core";
import { useHistory } from "react-router-dom";
import { initializeCsrf, API_BASE_URL } from "../services/adminApi";
import "./Admin.css";

export default function AdminLogin() {
  const history = useHistory();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
const handleLogin = async (event) => {
  event.preventDefault();
  setLoading(true);
  setError("");

  try {
    const csrfToken = await initializeCsrf();

    const response = await fetch(
      `${API_BASE_URL}/api/analytics/login/`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify({ username, password }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Login failed.");
    }

    history.replace("/manage/dashboard");

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="admin-login-page">
      <Paper className="admin-login-card" elevation={3}>
        <Typography variant="h4" className="admin-login-title">
          Portfolio Admin
        </Typography>

        <Typography className="admin-login-subtitle">
          Sign in to manage your portfolio website.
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

          {error && (
            <Typography color="error" className="admin-login-error">
              {error}
            </Typography>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            className="admin-login-button"
          >
            {loading ? <CircularProgress size={22} /> : "Login"}
          </Button>
        </form>
      </Paper>
    </div>
  );
}
