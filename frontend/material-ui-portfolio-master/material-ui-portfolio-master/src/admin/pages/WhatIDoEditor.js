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
  Switch,
  FormControlLabel,
  Divider,
} from "@material-ui/core";

import { adminRequest } from "../../services/adminApi";

const EMPTY_SERVICE = {
  title: "",
  description: "",
  icon: "",
  display_order: 1,
  is_active: true,
};

const WhatIDoEditor = () => {
  const [content, setContent] = useState({
    heading: "",
    background_heading: "",
    github_url: "",
    linkedin_url: "",
    hackerrank_url: "",
    leetcode_url: "",
  });

  const [services, setServices] = useState([]);
  const [serviceForm, setServiceForm] = useState(EMPTY_SERVICE);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest("/api/what-i-do/manage/");

      setContent({
        heading: data.heading || "",
        background_heading: data.background_heading || "",
        github_url: data.github_url || "",
        linkedin_url: data.linkedin_url || "",
        hackerrank_url: data.hackerrank_url || "",
        leetcode_url: data.leetcode_url || "",
      });

      setServices(data.services || []);
    } catch (err) {
      console.error("What I Do loading error:", err);
      setError("Unable to load What I Do content.");
    } finally {
      setLoading(false);
    }
  };

  const handleContentChange = (event) => {
    const { name, value } = event.target;

    setContent((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const saveContent = async () => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      await adminRequest("/api/what-i-do/manage/", {
        method: "PATCH",
        body: JSON.stringify(content),
      });

      setMessage("What I Do section updated successfully.");
      await loadContent();
    } catch (err) {
      console.error("What I Do save error:", err);
      setError("Unable to save section content.");
    } finally {
      setSaving(false);
    }
  };

  const handleServiceChange = (event) => {
    const { name, value } = event.target;

    setServiceForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const saveService = async () => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const payload = {
        ...serviceForm,
        display_order: Number(serviceForm.display_order),
      };

      if (editingId) {
        await adminRequest(
          `/api/what-i-do/manage/services/${editingId}/`,
          {
            method: "PATCH",
            body: JSON.stringify(payload),
          }
        );
      } else {
        await adminRequest("/api/what-i-do/manage/services/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      setServiceForm(EMPTY_SERVICE);
      setEditingId(null);
      setMessage("Service saved successfully.");

      await loadContent();
    } catch (err) {
      console.error("Service save error:", err);
      setError("Unable to save service.");
    } finally {
      setSaving(false);
    }
  };

  const editService = (service) => {
    setEditingId(service.id);

    setServiceForm({
      title: service.title || "",
      description: service.description || "",
      icon: service.icon || "",
      display_order: service.display_order || 1,
      is_active: service.is_active,
    });

    window.scrollTo(0, 0);
  };

  const deleteService = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await adminRequest(
        `/api/what-i-do/manage/services/${id}/`,
        { method: "DELETE" }
      );

      setMessage("Service deleted successfully.");
      await loadContent();
    } catch (err) {
      console.error("Service delete error:", err);
      setError("Unable to delete service.");
    }
  };

  const cancelEditing = () => {
    setEditingId(null);
    setServiceForm(EMPTY_SERVICE);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        What I Do
      </Typography>

      <Typography color="textSecondary" paragraph>
        Manage your services, section content and social profile links.
      </Typography>

      {error && (
        <Typography color="error" paragraph>
          {error}
        </Typography>
      )}

      {message && (
        <Typography style={{ color: "green" }} paragraph>
          {message}
        </Typography>
      )}

      {/* SECTION CONTENT */}

      <Card style={{ marginBottom: 25 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Section Information
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Heading"
                name="heading"
                value={content.heading}
                onChange={handleContentChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Background Heading"
                name="background_heading"
                value={content.background_heading}
                onChange={handleContentChange}
                variant="outlined"
              />
            </Grid>

            {[
              ["GitHub URL", "github_url"],
              ["LinkedIn URL", "linkedin_url"],
              ["HackerRank URL", "hackerrank_url"],
              ["LeetCode URL", "leetcode_url"],
            ].map(([label, name]) => (
              <Grid item xs={12} md={6} key={name}>
                <TextField
                  fullWidth
                  label={label}
                  name={name}
                  value={content[name]}
                  onChange={handleContentChange}
                  variant="outlined"
                />
              </Grid>
            ))}

            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                onClick={saveContent}
                disabled={saving}
              >
                Save Section Information
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* SERVICE FORM */}

      <Card style={{ marginBottom: 25 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {editingId ? "Edit Service" : "Add New Service"}
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Service Title"
                name="title"
                value={serviceForm.title}
                onChange={handleServiceChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Service Description"
                name="description"
                value={serviceForm.description}
                onChange={handleServiceChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Icon"
                name="icon"
                value={serviceForm.icon}
                onChange={handleServiceChange}
                variant="outlined"
                helperText="Enter the icon name used by your public frontend."
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Display Order"
                name="display_order"
                value={serviceForm.display_order}
                onChange={handleServiceChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={serviceForm.is_active}
                    onChange={(event) =>
                      setServiceForm((previous) => ({
                        ...previous,
                        is_active: event.target.checked,
                      }))
                    }
                    color="primary"
                  />
                }
                label="Active"
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                onClick={saveService}
                disabled={saving || !serviceForm.title.trim()}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Service"
                  : "Add Service"}
              </Button>

              {editingId && (
                <Button
                  onClick={cancelEditing}
                  style={{ marginLeft: 10 }}
                >
                  Cancel
                </Button>
              )}
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* EXISTING SERVICES */}

      <Typography variant="h6" gutterBottom>
        Existing Services ({services.length})
      </Typography>

      {services.map((service) => (
        <Card key={service.id} style={{ marginBottom: 15 }}>
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
              flexWrap="wrap"
            >
              <Box flex={1}>
                <Typography variant="h6">
                  {service.title}
                </Typography>

                <Typography color="textSecondary" paragraph>
                  {service.description}
                </Typography>

                <Typography variant="caption">
                  Icon: {service.icon || "Not specified"} | Order:{" "}
                  {service.display_order}
                </Typography>

                <Typography
                  variant="body2"
                  style={{
                    color: service.is_active ? "green" : "gray",
                    marginTop: 5,
                  }}
                >
                  {service.is_active ? "Active" : "Inactive"}
                </Typography>
              </Box>

              <Box display="flex" alignItems="center">
                <Button
                  color="primary"
                  onClick={() => editService(service)}
                >
                  Edit
                </Button>

                <Button
                  color="secondary"
                  onClick={() => deleteService(service.id)}
                >
                  Delete
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}

      {services.length === 0 && (
        <Typography color="textSecondary">
          No services have been added yet.
        </Typography>
      )}
    </Box>
  );
};

export default WhatIDoEditor;