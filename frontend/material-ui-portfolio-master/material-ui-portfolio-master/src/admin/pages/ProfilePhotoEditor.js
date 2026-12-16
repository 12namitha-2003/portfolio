
import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Paper,
  Typography,
  CircularProgress,
} from "@material-ui/core";

import {
  CloudUpload,
  Save,
  Image as ImageIcon,
} from "@material-ui/icons";

import { adminRequest } from "../../services/adminApi";
import { API_BASE_URL } from "../../services/adminApi";

function ProfilePhotoEditor() {
  const [photo, setPhoto] = useState("");
  const [preview, setPreview] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadProfilePhoto();
  }, []);

  const getImageUrl = (url) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `${API_BASE_URL}${url}`;
  };

  const loadProfilePhoto = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest(
        "/api/profile-photo/manage/"
      );

      const imageUrl = getImageUrl(data.photo);

      setPhoto(imageUrl);
      setPreview(imageUrl);
      setUpdatedAt(data.updated_at || "");
    } catch (err) {
      setError(
        err.message || "Unable to load profile photo."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    const imagePreview = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreview(imagePreview);
    setError("");
    setSuccess("");
  };

  const handleSave = async () => {
    if (!selectedFile) {
      setError("Please select a new profile photo first.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = new FormData();
      payload.append("photo", selectedFile);

      const response = await adminRequest(
        "/api/profile-photo/manage/",
        {
          method: "PATCH",
          body: payload,
        }
      );

      const imageUrl = getImageUrl(response.photo);

      setPhoto(imageUrl);
      setPreview(imageUrl);
      setUpdatedAt(response.updated_at || "");
      setSelectedFile(null);

      setSuccess("Profile photo updated successfully!");

      // Reload the saved image from the backend.
      await loadProfilePhoto();
      setSuccess("Profile photo updated successfully!");

    } catch (err) {
      setError(
        err.message || "Failed to update profile photo."
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Profile Photo Management
      </Typography>

      <Typography color="textSecondary" paragraph>
        Upload and manage the profile photo displayed
        on your portfolio website.
      </Typography>

      <Paper elevation={2} style={{ padding: 24 }}>
        <Box display="flex" flexDirection="column" alignItems="center">

          <Typography variant="h6" gutterBottom>
            Current Profile Photo
          </Typography>

          {preview ? (
            <img
              src={preview}
              alt="Profile preview"
              style={{
                width: 180,
                height: 180,
                objectFit: "cover",
                borderRadius: "50%",
                border: "4px solid #C5CDBB",
                marginBottom: 20,
              }}
            />
          ) : (
            <Box
              width={180}
              height={180}
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius="50%"
              bgcolor="#F0F0F0"
              mb={2}
            >
              <ImageIcon fontSize="large" />
            </Box>
          )}

          <input
            accept="image/*"
            id="profile-photo-upload"
            type="file"
            hidden
            onChange={handlePhotoChange}
          />

          <label htmlFor="profile-photo-upload">
            <Button
              component="span"
              variant="outlined"
              color="primary"
              startIcon={<CloudUpload />}
            >
              Choose Profile Photo
            </Button>
          </label>

          {selectedFile && (
            <Typography
              variant="body2"
              style={{ marginTop: 12 }}
            >
              Selected: {selectedFile.name}
            </Typography>
          )}

          <Box width="100%" mt={4}>
            <Typography variant="subtitle1">
              Updated at
            </Typography>

            <Typography color="textSecondary">
              {updatedAt
                ? new Date(updatedAt).toLocaleString()
                : "Not available"}
            </Typography>
          </Box>

          {error && (
            <Typography color="error" style={{ marginTop: 20 }}>
              {error}
            </Typography>
          )}

          {success && (
            <Typography
              style={{ color: "green", marginTop: 20 }}
            >
              {success}
            </Typography>
          )}

          <Box
            display="flex"
            justifyContent="flex-end"
            width="100%"
            mt={3}
          >
            <Button
              variant="contained"
              color="primary"
              startIcon={<Save />}
              onClick={handleSave}
              disabled={saving || !selectedFile}
            >
              {saving ? "Saving..." : "Save Profile Photo"}
            </Button>
          </Box>

        </Box>
      </Paper>
    </Box>
  );
}

export default ProfilePhotoEditor;
