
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
  Divider,
  CircularProgress,
  Snackbar,
  makeStyles,
} from "@material-ui/core";

import AddIcon from "@material-ui/icons/Add";
import EditIcon from "@material-ui/icons/Edit";
import DeleteIcon from "@material-ui/icons/Delete";
import CodeIcon from "@material-ui/icons/Code";
import CloseIcon from "@material-ui/icons/Close";
import SaveIcon from "@material-ui/icons/Save";

import { adminRequest } from "../../services/adminApi";

const API = "/api/resume/manage/";

const useStyles = makeStyles((theme) => ({
  page: {
    padding: theme.spacing(3),
    background: "#F7F6EF",
    minHeight: "100vh",
  },
  header: {
    marginBottom: theme.spacing(3),
  },
  heading: {
    color: "#354438",
    fontWeight: 700,
  },
  subtitle: {
    color: "#687466",
    marginTop: theme.spacing(1),
  },
  sectionCard: {
    borderRadius: 14,
    border: "1px solid #DCE2D4",
    boxShadow: "0 3px 12px rgba(53,68,56,0.06)",
    marginBottom: theme.spacing(3),
  },
  sectionHeader: {
    padding: theme.spacing(2, 3),
    background: "#DDE8C8",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: theme.spacing(1),
  },
  sectionTitle: {
    color: "#354438",
    fontWeight: 700,
  },
  categoryCard: {
    border: "1px solid #E1E6DA",
    borderRadius: 12,
    marginBottom: theme.spacing(2),
    overflow: "hidden",
  },
  categoryHeader: {
    background: "#F0F3E9",
    padding: theme.spacing(2),
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: theme.spacing(1),
  },
  categoryName: {
    fontWeight: 700,
    color: "#354438",
  },
  categoryActions: {
    display: "flex",
    gap: theme.spacing(1),
    flexWrap: "wrap",
  },
  editButton: {
    color: "#526C50",
    borderColor: "#78866B",
    textTransform: "none",
  },
  addButton: {
    background: "#78866B",
    color: "#FFFFFF",
    textTransform: "none",
    "&:hover": {
      background: "#647457",
    },
  },
  deleteButton: {
    color: "#B45353",
    borderColor: "#D9A3A3",
    textTransform: "none",
  },
  skillArea: {
    padding: theme.spacing(2),
  },
  skillChip: {
    margin: theme.spacing(0.5),
    background: "#E5ECD9",
    color: "#354438",
    border: "1px solid #CBD7BD",
  },
  skillActions: {
    marginLeft: theme.spacing(1),
    display: "inline-flex",
    gap: 2,
  },
  emptyText: {
    color: "#8A9385",
    fontStyle: "italic",
  },
  dialogTitle: {
    background: "#DDE8C8",
    color: "#354438",
    fontWeight: 700,
  },
  dialogActions: {
    padding: theme.spacing(2, 3),
  },
  saveButton: {
    background: "#78866B",
    color: "#FFFFFF",
    "&:hover": {
      background: "#647457",
    },
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    padding: theme.spacing(6),
  },
}));

export default function ResumeEditor() {
  const classes = useStyles();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [skillDialogOpen, setSkillDialogOpen] = useState(false);

  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    display_order: 0,
    is_active: true,
  });

  const [skillForm, setSkillForm] = useState({
    name: "",
    icon: "code",
    display_order: 0,
    is_active: true,
  });

  const [resumeForm, setResumeForm] = useState({
    heading: "",
    background_heading: "",
  });

  const [cvFile, setCvFile] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load resume and nested skill categories
  const loadResume = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest(API);

      setResume(data);

      setResumeForm({
        heading: data.heading || "",
        background_heading: data.background_heading || "",
      });
    } catch (err) {
      console.error("Resume loading failed:", err);
      setError("Unable to load resume data. Check the backend API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResume();
  }, []);

  // Save resume heading and CV
  const saveResumeInfo = async () => {
    try {
      setSaving(true);

      const formData = new FormData();
      formData.append("heading", resumeForm.heading);
      formData.append(
        "background_heading",
        resumeForm.background_heading
      );

      if (cvFile) {
        formData.append("cv_file", cvFile);
      }

      await adminRequest(API, {
        method: "PATCH",
        body: formData,
      });

      setCvFile(null);
      setMessage("Resume information updated successfully.");
      await loadResume();
    } catch (err) {
      console.error("Resume update failed:", err);
      setError("Unable to update resume information.");
    } finally {
      setSaving(false);
    }
  };

  // Open category creation dialog
  const openAddCategory = () => {
    setEditingCategory(null);

    setCategoryForm({
      name: "",
      display_order: 0,
      is_active: true,
    });

    setCategoryDialogOpen(true);
  };

  // Open category editing dialog
  const openEditCategory = (category) => {
    setEditingCategory(category.id);

    setCategoryForm({
      name: category.name || "",
      display_order: category.display_order ?? 0,
      is_active: category.is_active ?? true,
    });

    setCategoryDialogOpen(true);
  };

  // Save category
  const saveCategory = async () => {
    if (!categoryForm.name.trim()) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setSaving(true);

      const url = editingCategory
        ? `${API}skill-categories/${editingCategory}/`
        : `${API}skill-categories/`;

      await adminRequest(url, {
        method: editingCategory ? "PATCH" : "POST",
        body: JSON.stringify(categoryForm),
      });

      setCategoryDialogOpen(false);
      setMessage(
        editingCategory
          ? "Category updated successfully."
          : "Category added successfully."
      );

      await loadResume();
    } catch (err) {
      console.error("Category save failed:", err);
      setError("Unable to save category. Check the backend API.");
    } finally {
      setSaving(false);
    }
  };

  // Delete category
  const deleteCategory = async (categoryId) => {
    if (
      !window.confirm(
        "Delete this category and all its skills?"
      )
    ) {
      return;
    }

    try {
      await adminRequest(
        `${API}skill-categories/${categoryId}/`,
        { method: "DELETE" }
      );

      setMessage("Category deleted successfully.");
      await loadResume();
    } catch (err) {
      console.error("Category deletion failed:", err);
      setError("Unable to delete category.");
    }
  };

  // Open Add Skill dialog
  const openAddSkill = (category) => {
    setSelectedCategory(category.id);
    setEditingSkill(null);

    setSkillForm({
      name: "",
      icon: "code",
      display_order: 0,
      is_active: true,
    });

    setSkillDialogOpen(true);
  };

  // Open Edit Skill dialog
  const openEditSkill = (category, skill) => {
    setSelectedCategory(category.id);
    setEditingSkill(skill.id);

    setSkillForm({
      name: skill.name || "",
      icon: skill.icon || "code",
      display_order: skill.display_order ?? 0,
      is_active: skill.is_active ?? true,
    });

    setSkillDialogOpen(true);
  };

  // Save skill under selected category
  const saveSkill = async () => {
    if (!selectedCategory) {
      setError("Please select a skill category.");
      return;
    }

    if (!skillForm.name.trim()) {
      setError("Please enter a skill name.");
      return;
    }

    try {
      setSaving(true);

      const url = editingSkill
        ? `${API}skill-categories/${selectedCategory}/skills/${editingSkill}/`
        : `${API}skill-categories/${selectedCategory}/skills/`;

      await adminRequest(url, {
        method: editingSkill ? "PATCH" : "POST",
        body: JSON.stringify(skillForm),
      });

      setSkillDialogOpen(false);
      setMessage(
        editingSkill
          ? "Skill updated successfully."
          : "Skill added successfully."
      );

      await loadResume();
    } catch (err) {
      console.error("Skill save failed:", err);
      setError("Unable to save skill. Check the backend API.");
    } finally {
      setSaving(false);
    }
  };

  // Delete skill
  const deleteSkill = async (category, skill) => {
    if (!window.confirm(`Delete ${skill.name}?`)) {
      return;
    }

    try {
      await adminRequest(
        `${API}skill-categories/${category.id}/skills/${skill.id}/`,
        { method: "DELETE" }
      );

      setMessage("Skill deleted successfully.");
      await loadResume();
    } catch (err) {
      console.error("Skill deletion failed:", err);
      setError("Unable to delete skill.");
    }
  };

  if (loading) {
    return (
      <Box className={classes.loading}>
        <CircularProgress style={{ color: "#78866B" }} />
      </Box>
    );
  }

  if (!resume) {
    return (
      <Box className={classes.page}>
        <Typography color="error">
          Resume data could not be loaded. Check your backend API.
        </Typography>
        <Button onClick={loadResume}>Try Again</Button>
      </Box>
    );
  }

  const categories = resume.skill_categories || [];

  return (
    <Box className={classes.page}>
      {/* Page heading */}
      <Box className={classes.header}>
        <Typography variant="h4" className={classes.heading}>
          Resume Management
        </Typography>
        <Typography className={classes.subtitle}>
          Manage your resume details, skill categories and individual skills.
        </Typography>
      </Box>

      {/* Resume information */}
      <Card className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Typography variant="h6" className={classes.sectionTitle}>
            Resume Information
          </Typography>
        </Box>

        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Resume Heading"
                variant="outlined"
                value={resumeForm.heading}
                onChange={(e) =>
                  setResumeForm({
                    ...resumeForm,
                    heading: e.target.value,
                  })
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Background Heading"
                variant="outlined"
                value={resumeForm.background_heading}
                onChange={(e) =>
                  setResumeForm({
                    ...resumeForm,
                    background_heading: e.target.value,
                  })
                }
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="body2">
                Upload or replace your CV
              </Typography>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) =>
                  setCvFile(e.target.files[0] || null)
                }
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                variant="contained"
                className={classes.saveButton}
                startIcon={<SaveIcon />}
                onClick={saveResumeInfo}
                disabled={saving}
              >
                Save Resume Information
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Skills management */}
      <Card className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box>
            <Typography variant="h6" className={classes.sectionTitle}>
              Skills
            </Typography>
            <Typography variant="body2">
              Organize your skills into categories.
            </Typography>
          </Box>

          <Button
            variant="contained"
            className={classes.addButton}
            startIcon={<AddIcon />}
            onClick={openAddCategory}
          >
            Add Category
          </Button>
        </Box>

        <CardContent>
          {categories.length === 0 ? (
            <Typography className={classes.emptyText}>
              No skill categories available. Click Add Category to begin.
            </Typography>
          ) : (
            categories.map((category) => (
              <Card
                key={category.id}
                className={classes.categoryCard}
                variant="outlined"
              >
                {/* Category heading and actions */}
                <Box className={classes.categoryHeader}>
                  <Box>
                    <Typography
                      variant="h6"
                      className={classes.categoryName}
                    >
                      {category.name}
                    </Typography>

                    <Typography variant="caption" color="textSecondary">
                      Display order: {category.display_order ?? 0}
                    </Typography>
                  </Box>

                  <Box className={classes.categoryActions}>
                    <Button
                      size="small"
                      variant="outlined"
                      className={classes.editButton}
                      startIcon={<EditIcon />}
                      onClick={() => openEditCategory(category)}
                    >
                      Edit Category
                    </Button>

                    <Button
                      size="small"
                      variant="outlined"
                      className={classes.deleteButton}
                      startIcon={<DeleteIcon />}
                      onClick={() => deleteCategory(category.id)}
                    >
                      Delete
                    </Button>

                    <Button
                      size="small"
                      variant="contained"
                      className={classes.addButton}
                      startIcon={<AddIcon />}
                      onClick={() => openAddSkill(category)}
                    >
                      Add Skill
                    </Button>
                  </Box>
                </Box>

                {/* Skills inside category */}
                <Box className={classes.skillArea}>
                  {!category.skills || category.skills.length === 0 ? (
                    <Typography className={classes.emptyText}>
                      No skills added to this category yet.
                    </Typography>
                  ) : (
                    category.skills.map((skill) => (
                      <Box
                        key={skill.id}
                        display="inline-flex"
                        alignItems="center"
                        style={{ margin: 4 }}
                      >
                        <Chip
                          icon={<CodeIcon />}
                          label={`${skill.name} · ${skill.icon || "code"}`}
                          className={classes.skillChip}
                        />

                        <Box className={classes.skillActions}>
                          <IconButton
                            size="small"
                            title="Edit skill"
                            onClick={() =>
                              openEditSkill(category, skill)
                            }
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>

                          <IconButton
                            size="small"
                            title="Delete skill"
                            onClick={() =>
                              deleteSkill(category, skill)
                            }
                          >
                            <DeleteIcon
                              fontSize="small"
                              style={{ color: "#B45353" }}
                            />
                          </IconButton>
                        </Box>
                      </Box>
                    ))
                  )}
                </Box>
              </Card>
            ))
          )}
        </CardContent>
      </Card>

      {/* Category dialog */}
      <Dialog
        open={categoryDialogOpen}
        onClose={() => setCategoryDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle className={classes.dialogTitle}>
          {editingCategory ? "Edit Skill Category" : "Add Skill Category"}

          <IconButton
            onClick={() => setCategoryDialogOpen(false)}
            style={{ float: "right" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <TextField
            fullWidth
            margin="normal"
            label="Category Name"
            variant="outlined"
            value={categoryForm.name}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                name: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            type="number"
            label="Display Order"
            variant="outlined"
            value={categoryForm.display_order}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                display_order: Number(e.target.value),
              })
            }
          />

          <FormControlLabel
            control={
              <Switch
                checked={categoryForm.is_active}
                onChange={(e) =>
                  setCategoryForm({
                    ...categoryForm,
                    is_active: e.target.checked,
                  })
                }
                color="primary"
              />
            }
            label="Active"
          />
        </DialogContent>

        <DialogActions className={classes.dialogActions}>
          <Button onClick={() => setCategoryDialogOpen(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            className={classes.saveButton}
            startIcon={<SaveIcon />}
            onClick={saveCategory}
            disabled={saving}
          >
            Save Category
          </Button>
        </DialogActions>
      </Dialog>

      {/* Skill dialog */}
      <Dialog
        open={skillDialogOpen}
        onClose={() => setSkillDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle className={classes.dialogTitle}>
          {editingSkill ? "Edit Skill" : "Add New Skill"}

          <IconButton
            onClick={() => setSkillDialogOpen(false)}
            style={{ float: "right" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <TextField
            fullWidth
            margin="normal"
            label="Skill Name"
            placeholder="Example: Python"
            variant="outlined"
            value={skillForm.name}
            onChange={(e) =>
              setSkillForm({
                ...skillForm,
                name: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            label="Icon"
            placeholder="Example: code"
            variant="outlined"
            helperText="Enter an icon identifier, such as code, storage or web."
            value={skillForm.icon}
            onChange={(e) =>
              setSkillForm({
                ...skillForm,
                icon: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            type="number"
            label="Display Order"
            variant="outlined"
            value={skillForm.display_order}
            onChange={(e) =>
              setSkillForm({
                ...skillForm,
                display_order: Number(e.target.value),
              })
            }
          />

          <FormControlLabel
            control={
              <Switch
                checked={skillForm.is_active}
                onChange={(e) =>
                  setSkillForm({
                    ...skillForm,
                    is_active: e.target.checked,
                  })
                }
                color="primary"
              />
            }
            label="Active"
          />
        </DialogContent>

        <DialogActions className={classes.dialogActions}>
          <Button onClick={() => setSkillDialogOpen(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            className={classes.saveButton}
            startIcon={<SaveIcon />}
            onClick={saveSkill}
            disabled={saving}
          >
            {editingSkill ? "Update Skill" : "Save Skill"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success and error messages */}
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
