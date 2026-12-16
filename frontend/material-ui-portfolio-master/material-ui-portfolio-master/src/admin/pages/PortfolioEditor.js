
import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Switch,
  FormControlLabel,
  CircularProgress,
  Snackbar,
  makeStyles,
} from "@material-ui/core";

import AddIcon from "@material-ui/icons/Add";
import EditIcon from "@material-ui/icons/Edit";
import DeleteIcon from "@material-ui/icons/Delete";
import SaveIcon from "@material-ui/icons/Save";
import CloseIcon from "@material-ui/icons/Close";
import StarIcon from "@material-ui/icons/Star";

import { adminRequest, API_BASE_URL } from "../../services/adminApi";

const API = "/api/projects/manage/";

const emptyProject = {
  title: "",
  description: "",
  technologies: "",
  github_url: "",
  live_demo_url: "",
  is_featured: false,
  display_order: 0,
  is_active: true,
};

const useStyles = makeStyles((theme) => ({
  page: {
    padding: theme.spacing(3),
    background: "#F7F6EF",
    minHeight: "100vh",
  },
  heading: {
    color: "#354438",
    fontWeight: 700,
  },
  subtitle: {
    color: "#687466",
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(3),
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(3),
  },
  addButton: {
    background: "#78866B",
    color: "#fff",
    textTransform: "none",
    padding: "9px 18px",
    "&:hover": {
      background: "#647457",
    },
  },
  projectCard: {
    height: "100%",
    borderRadius: 14,
    border: "1px solid #DCE2D4",
    boxShadow: "0 3px 12px rgba(53,68,56,0.06)",
    overflow: "hidden",
  },
  projectImage: {
    width: "100%",
    height: 190,
    objectFit: "cover",
    background: "#E5ECD9",
  },
  imagePlaceholder: {
    height: 190,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#E5ECD9",
    color: "#78866B",
  },
  projectTitle: {
    color: "#354438",
    fontWeight: 700,
  },
  description: {
    color: "#687466",
    marginTop: theme.spacing(1),
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
  },
  technologies: {
    marginTop: theme.spacing(2),
    display: "flex",
    flexWrap: "wrap",
    gap: 5,
  },
  technologyChip: {
    background: "#E5ECD9",
    color: "#354438",
  },
  actions: {
    display: "flex",
    gap: theme.spacing(1),
    marginTop: theme.spacing(2),
    flexWrap: "wrap",
  },
  editButton: {
    color: "#526C50",
    borderColor: "#78866B",
    textTransform: "none",
  },
  deleteButton: {
    color: "#B45353",
    borderColor: "#D9A3A3",
    textTransform: "none",
  },
  dialogTitle: {
    background: "#DDE8C8",
    color: "#354438",
    fontWeight: 700,
  },
  saveButton: {
    background: "#78866B",
    color: "#fff",
    "&:hover": {
      background: "#647457",
    },
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    padding: theme.spacing(6),
  },
  status: {
    marginTop: theme.spacing(1),
  },
}));

export default function PortfolioEditor() {
  const classes = useStyles();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyProject);
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load projects
  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest(API);

      // Supports both normal arrays and paginated DRF responses.
      setProjects(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Project loading error:", err);
      setError(
        err.message || "Unable to load projects."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Open Add Project dialog
  const openAddDialog = () => {
    setEditingId(null);
    setForm({ ...emptyProject });
    setImageFile(null);
    setCurrentImage("");
    setDialogOpen(true);
  };

  // Open Edit Project dialog
  const openEditDialog = (project) => {
    setEditingId(project.id);

    setForm({
      title: project.title || "",
      description: project.description || "",
      technologies: project.technologies || "",
      github_url: project.github_url || "",
      live_demo_url: project.live_demo_url || "",
      is_featured: project.is_featured ?? false,
      display_order: project.display_order ?? 0,
      is_active: project.is_active ?? true,
    });

    setCurrentImage(project.image || "");
    setImageFile(null);
    setDialogOpen(true);
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Save project
  const saveProject = async () => {
    if (!form.title.trim()) {
      setError("Please enter the project title.");
      return;
    }

    if (!form.description.trim()) {
      setError("Please enter the project description.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description);
      formData.append("technologies", form.technologies);
      formData.append("github_url", form.github_url);
      formData.append("live_demo_url", form.live_demo_url);
      formData.append("is_featured", String(form.is_featured));
      formData.append("display_order", String(form.display_order));
      formData.append("is_active", String(form.is_active));

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const endpoint = editingId
        ? `${API}${editingId}/`
        : API;

      await adminRequest(endpoint, {
        method: editingId ? "PATCH" : "POST",
        body: formData,
      });

      setDialogOpen(false);
      setMessage(
        editingId
          ? "Project updated successfully."
          : "Project added successfully."
      );

      await loadProjects();
    } catch (err) {
      console.error("Project save error:", err);
      setError(
        err.message || "Unable to save project. Check the backend."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete project
  const deleteProject = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"?`
    );

    if (!confirmed) return;

    try {
      await adminRequest(`${API}${project.id}/`, {
        method: "DELETE",
      });

      setMessage("Project deleted successfully.");
      await loadProjects();
    } catch (err) {
      console.error("Project deletion error:", err);
      setError(err.message || "Unable to delete project.");
    }
  };

  // Build image URL
  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${API_BASE_URL}${image.startsWith("/") ? "" : "/"}${image}`;
  };

  if (loading) {
    return (
      <Box className={classes.loading}>
        <CircularProgress style={{ color: "#78866B" }} />
      </Box>
    );
  }

  return (
    <Box className={classes.page}>
      {/* Header */}
      <Box className={classes.header}>
        <Box>
          <Typography variant="h4" className={classes.heading}>
            Portfolio Management
          </Typography>

          <Typography className={classes.subtitle}>
            Add, edit and organize the projects displayed on your portfolio.
          </Typography>
        </Box>

        <Button
          variant="contained"
          className={classes.addButton}
          startIcon={<AddIcon />}
          onClick={openAddDialog}
        >
          Add New Project
        </Button>
      </Box>

      {/* Project cards */}
      <Grid container spacing={3}>
        {projects.length === 0 ? (
          <Grid item xs={12}>
            <Card className={classes.projectCard}>
              <CardContent>
                <Typography color="textSecondary">
                  No projects have been added yet. Click Add New Project
                  to create your first project.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : (
          projects.map((project) => (
            <Grid item xs={12} sm={6} lg={4} key={project.id}>
              <Card className={classes.projectCard}>
                {project.image ? (
                  <img
                    src={getImageUrl(project.image)}
                    alt={project.title}
                    className={classes.projectImage}
                  />
                ) : (
                  <Box className={classes.imagePlaceholder}>
                    <Typography>No project image</Typography>
                  </Box>
                )}

                <CardContent>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Typography
                      variant="h6"
                      className={classes.projectTitle}
                    >
                      {project.title}
                    </Typography>

                    {project.is_featured && (
                      <StarIcon style={{ color: "#C49A35" }} />
                    )}
                  </Box>

                  <Box className={classes.status}>
                    <Chip
                      size="small"
                      label={project.is_active ? "Active" : "Inactive"}
                      color={project.is_active ? "primary" : "default"}
                    />
                    {project.is_featured && (
                      <Chip
                        size="small"
                        label="Featured"
                        style={{ marginLeft: 6 }}
                      />
                    )}
                  </Box>

                  <Typography
                    variant="body2"
                    className={classes.description}
                  >
                    {project.description}
                  </Typography>

                  <Box className={classes.technologies}>
                    {(project.technologies || "")
                      .split(",")
                      .map((technology) => technology.trim())
                      .filter(Boolean)
                      .map((technology, index) => (
                        <Chip
                          key={`${technology}-${index}`}
                          size="small"
                          label={technology}
                          className={classes.technologyChip}
                        />
                      ))}
                  </Box>

                  <Typography variant="caption" color="textSecondary">
                    Display order: {project.display_order}
                  </Typography>

                  <Box className={classes.actions}>
                    <Button
                      size="small"
                      variant="outlined"
                      className={classes.editButton}
                      startIcon={<EditIcon />}
                      onClick={() => openEditDialog(project)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="small"
                      variant="outlined"
                      className={classes.deleteButton}
                      startIcon={<DeleteIcon />}
                      onClick={() => deleteProject(project)}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Add/Edit dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => !saving && setDialogOpen(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle className={classes.dialogTitle}>
          {editingId ? "Edit Project" : "Add New Project"}

          <IconButton
            onClick={() => setDialogOpen(false)}
            disabled={saving}
            style={{ float: "right" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Project Title"
                variant="outlined"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                multiline
                rows={4}
                label="Project Description"
                variant="outlined"
                value={form.description}
                onChange={(e) =>
                  updateField("description", e.target.value)
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Technologies"
                placeholder="Python, Django, React, MySQL"
                helperText="Separate technologies with commas."
                variant="outlined"
                value={form.technologies}
                onChange={(e) =>
                  updateField("technologies", e.target.value)
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="GitHub URL"
                placeholder="https://github.com/username/project"
                variant="outlined"
                value={form.github_url}
                onChange={(e) =>
                  updateField("github_url", e.target.value)
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Live Demo URL"
                placeholder="https://example.com"
                variant="outlined"
                value={form.live_demo_url}
                onChange={(e) =>
                  updateField("live_demo_url", e.target.value)
                }
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle2">
                Project Image
              </Typography>

              {currentImage && !imageFile && (
                <Box mb={2}>
                  <img
                    src={getImageUrl(currentImage)}
                    alt="Current project"
                    style={{
                      width: "100%",
                      maxWidth: 250,
                      height: 140,
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                  />
                </Box>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImageFile(e.target.files[0] || null)
                }
              />

              <Typography variant="caption" color="textSecondary">
                Choose an image to upload or replace the current image.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Display Order"
                variant="outlined"
                value={form.display_order}
                onChange={(e) =>
                  updateField("display_order", Number(e.target.value))
                }
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.is_featured}
                    onChange={(e) =>
                      updateField("is_featured", e.target.checked)
                    }
                    color="primary"
                  />
                }
                label="Featured Project"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.is_active}
                    onChange={(e) =>
                      updateField("is_active", e.target.checked)
                    }
                    color="primary"
                  />
                }
                label="Active Project"
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions style={{ padding: 16 }}>
          <Button
            onClick={() => setDialogOpen(false)}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            className={classes.saveButton}
            startIcon={<SaveIcon />}
            onClick={saveProject}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingId
              ? "Update Project"
              : "Save Project"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={3500}
        onClose={() => setMessage("")}
        message={message}
      />

      <Snackbar
        open={Boolean(error)}
        autoHideDuration={5000}
        onClose={() => setError("")}
        message={error}
      />
    </Box>
  );
}
