
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Grid,
  Switch,
  FormControlLabel,
  TextField,
  Typography,
} from "@material-ui/core";

import { adminRequest, API_BASE_URL } from "../../services/adminApi";

const API = "/api/resume/manage/";

const emptyEducation = {
  degree: "",
  institution: "",
  start_year: "",
  end_year: "",
  description: "",
  display_order: 0,
  is_active: true,
};

const emptyExperience = {
  job_title: "",
  company: "",
  start_date: "",
  end_date: "",
  description: "",
  display_order: 0,
  is_active: true,
};

const emptyCategory = {
  name: "",
  display_order: 0,
  is_active: true,
};

const emptySkill = {
  name: "",
  icon: "code",
  display_order: 0,
  is_active: true,
};

const ResumeEditor = () => {
  const [resume, setResume] = useState(null);
  const [cvFile, setCvFile] = useState(null);

  const [educationForm, setEducationForm] = useState(emptyEducation);
  const [experienceForm, setExperienceForm] = useState(emptyExperience);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [skillForm, setSkillForm] = useState(emptySkill);

  const [editingEducation, setEditingEducation] = useState(null);
  const [editingExperience, setEditingExperience] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest(API);
      setResume(data);
    } catch (err) {
      console.error("Resume loading error:", err);
      setError("Unable to load Resume content. Check the management API.");
    } finally {
      setLoading(false);
    }
  };

  const showError = (err, fallback) => {
    console.error(fallback, err);
    setError(
      err?.message || fallback
    );
  };

  const saveResumeInfo = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const data = new FormData();
      data.append("heading", resume.heading || "");
      data.append("background_heading", resume.background_heading || "");

      if (cvFile) {
        data.append("cv_file", cvFile);
      }

      await adminRequest(API, {
        method: "PATCH",
        body: data,
      });

      setCvFile(null);
      setMessage("Resume information updated successfully.");
      await loadResume();
    } catch (err) {
      showError(err, "Unable to update Resume information.");
    } finally {
      setSaving(false);
    }
  };

  const saveEducation = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...educationForm,
        display_order: Number(educationForm.display_order),
      };

      const url = editingEducation
        ? `${API}education/${editingEducation}/`
        : `${API}education/`;

      await adminRequest(url, {
        method: editingEducation ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });

      setEducationForm(emptyEducation);
      setEditingEducation(null);
      setMessage("Education saved successfully.");
      await loadResume();
    } catch (err) {
      showError(err, "Unable to save education.");
    } finally {
      setSaving(false);
    }
  };

  const saveExperience = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...experienceForm,
        display_order: Number(experienceForm.display_order),
      };

      const url = editingExperience
        ? `${API}experience/${editingExperience}/`
        : `${API}experience/`;

      await adminRequest(url, {
        method: editingExperience ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });

      setExperienceForm(emptyExperience);
      setEditingExperience(null);
      setMessage("Experience saved successfully.");
      await loadResume();
    } catch (err) {
      showError(err, "Unable to save experience.");
    } finally {
      setSaving(false);
    }
  };

  const saveCategory = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...categoryForm,
        display_order: Number(categoryForm.display_order),
      };

      const url = editingCategory
        ? `${API}skill-categories/${editingCategory}/`
        : `${API}skill-categories/`;

      await adminRequest(url, {
        method: editingCategory ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });

      setCategoryForm(emptyCategory);
      setEditingCategory(null);
      setMessage("Skill category saved successfully.");
      await loadResume();
    } catch (err) {
      showError(err, "Unable to save skill category.");
    } finally {
      setSaving(false);
    }
  };

  const saveSkill = async (event) => {
    event.preventDefault();

    if (!selectedCategory) return;

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...skillForm,
        display_order: Number(skillForm.display_order),
      };

      const url = `${API}skill-categories/${selectedCategory}/skills/`;

      const editUrl = editingSkill
        ? `${url}${editingSkill}/`
        : url;

      await adminRequest(editUrl, {
        method: editingSkill ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });

      setSkillForm(emptySkill);
      setEditingSkill(null);
      setMessage("Skill saved successfully.");
      await loadResume();
    } catch (err) {
      showError(err, "Unable to save skill.");
    } finally {
      setSaving(false);
    }
  };

  const deleteRecord = async (url, label) => {
    if (!window.confirm(`Delete this ${label}?`)) return;

    try {
      setError("");
      await adminRequest(url, { method: "DELETE" });
      setMessage(`${label} deleted successfully.`);
      await loadResume();
    } catch (err) {
      showError(err, `Unable to delete ${label}.`);
    }
  };

  const editEducation = (item) => {
    setEducationForm({
      degree: item.degree,
      institution: item.institution,
      start_year: item.start_year,
      end_year: item.end_year,
      description: item.description || "",
      display_order: item.display_order,
      is_active: item.is_active,
    });
    setEditingEducation(item.id);
  };

  const editExperience = (item) => {
    setExperienceForm({
      job_title: item.job_title,
      company: item.company,
      start_date: item.start_date,
      end_date: item.end_date,
      description: item.description,
      display_order: item.display_order,
      is_active: item.is_active,
    });
    setEditingExperience(item.id);
  };

  const editCategory = (item) => {
    setCategoryForm({
      name: item.name,
      display_order: item.display_order,
      is_active: item.is_active,
    });
    setEditingCategory(item.id);
  };

  const editSkill = (categoryId, item) => {
    setSelectedCategory(categoryId);
    setSkillForm({
      name: item.name,
      icon: item.icon,
      display_order: item.display_order,
      is_active: item.is_active,
    });
    setEditingSkill(item.id);
  };

  const updateResumeField = (field, value) => {
    setResume((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!resume) {
    return (
      <Box p={3}>
        <Typography color="error">
          {error || "Resume record not found."}
        </Typography>
        <Typography variant="body2">
          Create or activate a ResumeContent record in Django Admin first.
        </Typography>
      </Box>
    );
  }

  const textField = (
    label,
    name,
    value,
    onChange,
    multiline = false
  ) => (
    <TextField
      fullWidth
      variant="outlined"
      label={label}
      name={name}
      value={value ?? ""}
      onChange={onChange}
      multiline={multiline}
      minRows={multiline ? 3 : undefined}
    />
  );

  const formSwitch = (value, onChange) => (
    <FormControlLabel
      control={
        <Switch
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
          color="primary"
        />
      }
      label="Active"
    />
  );

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Resume Management
      </Typography>

      <Typography color="textSecondary" paragraph>
        Manage your education, work experience, CV and technical skills.
      </Typography>

      {message && (
        <Typography style={{ color: "green" }} paragraph>
          {message}
        </Typography>
      )}

      {error && (
        <Typography color="error" paragraph>
          {error}
        </Typography>
      )}

      {/* RESUME INFORMATION */}

      <Card style={{ marginBottom: 25 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Resume Information
          </Typography>

          <form onSubmit={saveResumeInfo}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                {textField(
                  "Resume Heading",
                  "heading",
                  resume.heading,
                  (e) => updateResumeField("heading", e.target.value)
                )}
              </Grid>

              <Grid item xs={12}>
                {textField(
                  "Background Heading",
                  "background_heading",
                  resume.background_heading,
                  (e) => updateResumeField("background_heading", e.target.value)
                )}
              </Grid>

              <Grid item xs={12}>
                <Typography variant="subtitle1">
                  Current CV
                </Typography>

                {resume.cv_file ? (
                  <a
                    href={
                      resume.cv_file.startsWith("http")
                        ? resume.cv_file
                        : `${API_BASE_URL}${resume.cv_file}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View current CV
                  </a>
                ) : (
                  <Typography color="textSecondary">
                    No CV uploaded.
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12}>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setCvFile(e.target.files[0] || null)}
                />
                {cvFile && (
                  <Typography variant="body2">
                    Selected: {cvFile.name}
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12}>
                <Button
                  type="submit"
                  color="primary"
                  variant="contained"
                  disabled={saving}
                >
                  Save Resume Information
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* EDUCATION */}

      <Card style={{ marginBottom: 25 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {editingEducation ? "Edit Education" : "Add Education"}
          </Typography>

          <form onSubmit={saveEducation}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                {textField("Degree", "degree", educationForm.degree,
                  (e) => setEducationForm({ ...educationForm, degree: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Institution", "institution", educationForm.institution,
                  (e) => setEducationForm({ ...educationForm, institution: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Start Year", "start_year", educationForm.start_year,
                  (e) => setEducationForm({ ...educationForm, start_year: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("End Year", "end_year", educationForm.end_year,
                  (e) => setEducationForm({ ...educationForm, end_year: e.target.value }))}
              </Grid>
              <Grid item xs={12}>
                {textField("Description", "description", educationForm.description,
                  (e) => setEducationForm({ ...educationForm, description: e.target.value }), true)}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Display Order", "display_order", educationForm.display_order,
                  (e) => setEducationForm({ ...educationForm, display_order: e.target.value }))}
              </Grid>
              <Grid item xs={12}>
                {formSwitch(educationForm.is_active, (value) =>
                  setEducationForm({ ...educationForm, is_active: value }))}
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" disabled={saving}>
                  {editingEducation ? "Update Education" : "Add Education"}
                </Button>
                {editingEducation && (
                  <Button onClick={() => {
                    setEditingEducation(null);
                    setEducationForm(emptyEducation);
                  }}>
                    Cancel
                  </Button>
                )}
              </Grid>
            </Grid>
          </form>

          <Divider style={{ margin: "25px 0" }} />
          <Typography variant="subtitle1">Existing Education</Typography>

          {(resume.educations || []).map((item) => (
            <Box key={item.id} py={2}>
              <Typography variant="subtitle1">{item.degree}</Typography>
              <Typography color="textSecondary">
                {item.institution} · {item.start_year} - {item.end_year}
              </Typography>
              <Typography variant="body2">{item.description}</Typography>
              <Button color="primary" onClick={() => editEducation(item)}>Edit</Button>
              <Button color="secondary" onClick={() =>
                deleteRecord(`${API}education/${item.id}/`, "education record")}>
                Delete
              </Button>
              <Divider />
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* EXPERIENCE */}

      <Card style={{ marginBottom: 25 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {editingExperience ? "Edit Experience" : "Add Experience"}
          </Typography>

          <form onSubmit={saveExperience}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                {textField("Job Title", "job_title", experienceForm.job_title,
                  (e) => setExperienceForm({ ...experienceForm, job_title: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Company", "company", experienceForm.company,
                  (e) => setExperienceForm({ ...experienceForm, company: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Start Date", "start_date", experienceForm.start_date,
                  (e) => setExperienceForm({ ...experienceForm, start_date: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("End Date", "end_date", experienceForm.end_date,
                  (e) => setExperienceForm({ ...experienceForm, end_date: e.target.value }))}
              </Grid>
              <Grid item xs={12}>
                {textField("Description", "description", experienceForm.description,
                  (e) => setExperienceForm({ ...experienceForm, description: e.target.value }), true)}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Display Order", "display_order", experienceForm.display_order,
                  (e) => setExperienceForm({ ...experienceForm, display_order: e.target.value }))}
              </Grid>
              <Grid item xs={12}>
                {formSwitch(experienceForm.is_active, (value) =>
                  setExperienceForm({ ...experienceForm, is_active: value }))}
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" disabled={saving}>
                  {editingExperience ? "Update Experience" : "Add Experience"}
                </Button>
                {editingExperience && (
                  <Button onClick={() => {
                    setEditingExperience(null);
                    setExperienceForm(emptyExperience);
                  }}>
                    Cancel
                  </Button>
                )}
              </Grid>
            </Grid>
          </form>

          <Divider style={{ margin: "25px 0" }} />
          <Typography variant="subtitle1">Existing Experience</Typography>

          {(resume.experiences || []).map((item) => (
            <Box key={item.id} py={2}>
              <Typography variant="subtitle1">{item.job_title}</Typography>
              <Typography color="textSecondary">
                {item.company} · {item.start_date} - {item.end_date || "Present"}
              </Typography>
              <Typography variant="body2">{item.description}</Typography>
              <Button color="primary" onClick={() => editExperience(item)}>Edit</Button>
              <Button color="secondary" onClick={() =>
                deleteRecord(`${API}experience/${item.id}/`, "experience record")}>
                Delete
              </Button>
              <Divider />
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* SKILL CATEGORIES */}

      <Card style={{ marginBottom: 25 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {editingCategory ? "Edit Skill Category" : "Add Skill Category"}
          </Typography>

          <form onSubmit={saveCategory}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                {textField("Category Name", "name", categoryForm.name,
                  (e) => setCategoryForm({ ...categoryForm, name: e.target.value }))}
              </Grid>
              <Grid item xs={12} md={6}>
                {textField("Display Order", "display_order", categoryForm.display_order,
                  (e) => setCategoryForm({ ...categoryForm, display_order: e.target.value }))}
              </Grid>
              <Grid item xs={12}>
                {formSwitch(categoryForm.is_active, (value) =>
                  setCategoryForm({ ...categoryForm, is_active: value }))}
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" disabled={saving}>
                  {editingCategory ? "Update Category" : "Add Category"}
                </Button>
                {editingCategory && (
                  <Button onClick={() => {
                    setEditingCategory(null);
                    setCategoryForm(emptyCategory);
                  }}>
                    Cancel
                  </Button>
                )}
              </Grid>
            </Grid>
          </form>

          <Divider style={{ margin: "25px 0" }} />

          {(resume.skill_categories || []).map((category) => (
            <Box key={category.id} py={2}>
              <Typography variant="h6">{category.name}</Typography>
              <Button color="primary" onClick={() => editCategory(category)}>Edit Category</Button>
              <Button color="secondary" onClick={() =>
                deleteRecord(`${API}skill-categories/${category.id}/`, "skill category")}>
                Delete Category
              </Button>

              <Button
                color="primary"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setEditingSkill(null);
                  setSkillForm(emptySkill);
                }}
              >
                Add Skill
              </Button>

              {(category.skills || []).map((skill) => (
                <Box key={skill.id} ml={2} py={1}>
                  <Typography variant="body2">
                    {skill.name} · Icon: {skill.icon}
                    {!skill.is_active && " (Inactive)"}
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => editSkill(category.id, skill)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="secondary"
                    onClick={() => deleteRecord(
                      `${API}skill-categories/${category.id}/skills/${skill.id}/`,
                      "skill"
                    )}
                  >
                    Delete
                  </Button>
                </Box>
              ))}
              <Divider />
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* SKILL FORM */}

      {selectedCategory && (
        <Card style={{ marginBottom: 25 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {editingSkill ? "Edit Skill" : "Add Skill"}
            </Typography>

            <form onSubmit={saveSkill}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  {textField("Skill Name", "name", skillForm.name,
                    (e) => setSkillForm({ ...skillForm, name: e.target.value }))}
                </Grid>
                <Grid item xs={12} md={6}>
                  {textField("Icon Identifier", "icon", skillForm.icon,
                    (e) => setSkillForm({ ...skillForm, icon: e.target.value }))}
                </Grid>
                <Grid item xs={12} md={6}>
                  {textField("Display Order", "display_order", skillForm.display_order,
                    (e) => setSkillForm({ ...skillForm, display_order: e.target.value }))}
                </Grid>
                <Grid item xs={12}>
                  {formSwitch(skillForm.is_active, (value) =>
                    setSkillForm({ ...skillForm, is_active: value }))}
                </Grid>
                <Grid item xs={12}>
                  <Button type="submit" variant="contained" color="primary" disabled={saving}>
                    {editingSkill ? "Update Skill" : "Add Skill"}
                  </Button>
                  <Button onClick={() => {
                    setSelectedCategory(null);
                    setEditingSkill(null);
                    setSkillForm(emptySkill);
                  }}>
                    Close
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ResumeEditor;
