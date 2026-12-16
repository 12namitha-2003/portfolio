
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  CircularProgress,
} from "@material-ui/core";
import { CloudUpload, Save } from "@material-ui/icons";

import { adminRequest } from "../../services/adminApi";

function HomeEditor() {
  const [formData, setFormData] = useState({
    welcome_text: "",
    name: "",
    profession: "",
    animation_text_1: "",
    animation_text_2: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadHomeContent();
  }, []);

  const loadHomeContent = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest("/api/home/manage/");

      setFormData({
        welcome_text: data.welcome_text || "",
        name: data.name || "",
        profession: data.profession || "",
        animation_text_1: data.animation_text_1 || "",
        animation_text_2: data.animation_text_2 || "",
      });

      setImagePreview(data.background_image || "");
    } catch (err) {
      setError(
        err.message || "Could not load Home content."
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

    setSuccess("");
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError("");
    setSuccess("");
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      if (imageFile) {
        payload.append("background_image", imageFile);
      }

      const response = await adminRequest(
        "/api/home/manage/",
        {
          method: "PATCH",
          body: payload,
        }
      );

      const savedData = response.data;

      setFormData({
        welcome_text: savedData.welcome_text || "",
        name: savedData.name || "",
        profession: savedData.profession || "",
        animation_text_1: savedData.animation_text_1 || "",
        animation_text_2: savedData.animation_text_2 || "",
      });

      setImagePreview(savedData.background_image || "");
      setImageFile(null);

      setSuccess("Home content saved successfully!");

    } catch (err) {
      setError(
        err.message || "Failed to save Home content."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box className="home-editor" p={3}>
      <Typography variant="h4" gutterBottom>
        Home Page Management
      </Typography>

      <Typography color="textSecondary" paragraph>
        Update the content displayed on your portfolio homepage.
      </Typography>

      <Paper elevation={2} style={{ padding: 24 }}>
        <Box display="flex" flexDirection="column" gridGap={18}>

          <TextField
            label="Welcome text"
            name="welcome_text"
            value={formData.welcome_text}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Profession"
            name="profession"
            value={formData.profession}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Animation text 1"
            name="animation_text_1"
            value={formData.animation_text_1}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Animation text 2"
            name="animation_text_2"
            value={formData.animation_text_2}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <Box>
            <Typography variant="subtitle1" gutterBottom>
              Background image
            </Typography>

            {imagePreview && (
              <Box mb={2}>
                <img
                  src={imagePreview}
                  alt="Home background preview"
                  style={{
                    width: "100%",
                    maxWidth: 450,
                    maxHeight: 220,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              </Box>
            )}

            <input
              accept="image/*"
              id="home-background-upload"
              type="file"
              hidden
              onChange={handleImageChange}
            />

            <label htmlFor="home-background-upload">
              <Button
                component="span"
                variant="outlined"
                color="primary"
                startIcon={<CloudUpload />}
              >
                Choose Background Image
              </Button>
            </label>
          </Box>

          {error && (
            <Typography color="error">
              {error}
            </Typography>
          )}

          {success && (
            <Typography style={{ color: "green" }}>
              {success}
            </Typography>
          )}

          <Box display="flex" justifyContent="flex-end">
            <Button
              variant="contained"
              color="primary"
              startIcon={<Save />}
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </Box>

        </Box>
      </Paper>
    </Box>
  );
}

export default HomeEditor;
