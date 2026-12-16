
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  TextField,
  Typography,
} from "@material-ui/core";

import { adminRequest, API_BASE_URL } from "../../services/adminApi";

const AboutEditor = () => {
  const [formData, setFormData] = useState({
    heading: "",
    intro_title: "",
    short_intro: "",
    full_name: "",
    email: "",
    location: "",
  });

  const [cvFile, setCvFile] = useState(null);
  const [currentCv, setCurrentCv] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadAboutContent();
  }, []);

  const loadAboutContent = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest("/api/about/manage/");

      setFormData({
        heading: data.heading || "",
        intro_title: data.intro_title || "",
        short_intro: data.short_intro || "",
        full_name: data.full_name || "",
        email: data.email || "",
        location: data.location || "",
      });

      setCurrentCv(data.cv_file || "");
    } catch (err) {
      console.error("About content loading error:", err);
      setError(
        "Unable to load About Me content. Check the backend management API."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (cvFile) {
        data.append("cv_file", cvFile);
      }

      await adminRequest("/api/about/manage/", {
        method: "PATCH",
        body: data,
      });

      setMessage("About Me content updated successfully!");

      setCvFile(null);
      await loadAboutContent();
    } catch (err) {
      console.error("About content save error:", err);
      setError("Unable to save About Me content. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box className="about-editor">
      <Typography variant="h4" gutterBottom>
        About Me
      </Typography>

      <Typography color="textSecondary" paragraph>
        Manage the information displayed in your public About Me section.
      </Typography>

      <Card>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Section Heading"
                name="heading"
                value={formData.heading}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Introduction Title"
                name="intro_title"
                value={formData.intro_title}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={6}
                label="Short Introduction"
                name="short_intro"
                value={formData.short_intro}
                onChange={handleChange}
                variant="outlined"
                helperText="Write your About Me introduction. Multiple paragraphs are supported."
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Full Name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                CV Document
              </Typography>

              {currentCv && (
                <Typography variant="body2" paragraph>
                  Current CV:{" "}
                  <a
                    href={
                      currentCv.startsWith("http")
                        ? currentCv
                        : `${API_BASE_URL}${currentCv}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View current CV
                  </a>
                </Typography>
              )}

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(event) =>
                  setCvFile(event.target.files[0] || null)
                }
              />

              {cvFile && (
                <Typography variant="body2">
                  Selected: {cvFile.name}
                </Typography>
              )}
            </Grid>

            {error && (
              <Grid item xs={12}>
                <Typography color="error">{error}</Typography>
              </Grid>
            )}

            {message && (
              <Grid item xs={12}>
                <Typography style={{ color: "green" }}>
                  {message}
                </Typography>
              </Grid>
            )}

            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AboutEditor;