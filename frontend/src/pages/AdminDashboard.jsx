
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { uploadImage } from "../utils/cloudinary";

const API_URL = "http://127.0.0.1:8000/api";

const authConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
    Accept: "application/json",
  },
});

const emptySkill = {
  name: "",
  category: "",
  proficiency: 80,
};

const emptyProject = {
  title: "",
  description: "",
  thumbnail: "",
  technologies: "",
  github_url: "",
  live_url: "",
  is_featured: false,
  is_published: true,
  sort_order: 0,
};

const emptyEducation = {
  degree: "",
  institution: "",
  department: "",
  result: "",
  start_year: "",
  end_year: "",
  description: "",
  sort_order: 0,
};

function AdminDashboard() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("admin_token");

  // Profile
  const [profile, setProfile] = useState({
    name: "",
    title: "",
    tagline: "",
    about: "",
    email: "",
    phone: "",
    location: "",
    github_url: "",
    profile_image: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Skills
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState(emptySkill);
  const [editingSkill, setEditingSkill] = useState(null);
  const [skillMessage, setSkillMessage] = useState("");
  const [skillLoading, setSkillLoading] = useState(false);

  // Projects
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState(emptyProject);
  const [editingProject, setEditingProject] = useState(null);
  const [projectMessage, setProjectMessage] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);

  // Education
  const [educationList, setEducationList] = useState([]);
  const [newEducation, setNewEducation] = useState(emptyEducation);
  const [editingEducation, setEditingEducation] = useState(null);
  const [educationMessage, setEducationMessage] = useState("");
  const [educationLoading, setEducationLoading] = useState(false);

  // Load Profile
  useEffect(() => {
    if (!token) {
      navigate("/admin");
      return;
    }

    axios
      .get(`${API_URL}/profile`)
      .then((response) => {
        if (response.data.data) {
          setProfile((previous) => ({
            ...previous,
            ...response.data.data,
          }));
        }
      })
      .catch(() => {
        setMessage("Could not load profile information.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token, navigate]);

  // Load Skills
  const loadSkills = async () => {
    try {
      const response = await axios.get(`${API_URL}/skills`);
      setSkills(response.data.data || []);
    } catch (error) {
      console.error("Skills loading failed:", error);
      setSkillMessage("Could not load skills.");
    }
  };

  // Load Projects
  const loadProjects = async () => {
    try {
      const response = await axios.get(`${API_URL}/projects`);
      setProjects(response.data.data || []);
    } catch (error) {
      console.error("Projects loading failed:", error);
      setProjectMessage("Could not load projects.");
    }
  };

  // Load Education
  const loadEducation = async () => {
    try {
      const response = await axios.get(`${API_URL}/education`);
      setEducationList(response.data.data || []);
    } catch (error) {
      console.error("Education loading failed:", error);
      setEducationMessage("Could not load education.");
    }
  };

  useEffect(() => {
    if (token) {
      loadSkills();
      loadProjects();
      loadEducation();
    }
  }, [token]);

  // Profile Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Image Upload
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setMessage("Uploading image to Cloudinary...");

      const result = await uploadImage(file);

      setProfile((previous) => ({
        ...previous,
        profile_image: result.imageUrl,
      }));

      setMessage("Image uploaded! Click Save Profile to save it.");
    } catch (error) {
      setMessage(error.message || "Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Save Profile
  const handleSave = async (e) => {
    e.preventDefault();

    setMessage("");
    setSaving(true);

    try {
      const response = await axios.put(
        `${API_URL}/admin/profile`,
        profile,
        authConfig(token)
      );

      if (response.data.data) {
        setProfile((previous) => ({
          ...previous,
          ...response.data.data,
        }));
      }

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Profile update failed."
      );
    } finally {
      setSaving(false);
    }
  };

  // Skill Change
  const handleSkillChange = (e) => {
    const { name, value } = e.target;

    setNewSkill((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Add Skill
  const handleAddSkill = async (e) => {
    e.preventDefault();
    setSkillMessage("");

    if (!newSkill.name.trim()) {
      setSkillMessage("Please enter a skill name.");
      return;
    }

    try {
      setSkillLoading(true);

      await axios.post(
        `${API_URL}/admin/skills`,
        {
          ...newSkill,
          proficiency: Number(newSkill.proficiency),
        },
        authConfig(token)
      );

      setNewSkill({ ...emptySkill });
      await loadSkills();
      setSkillMessage("Skill added successfully!");
    } catch (error) {
      setSkillMessage(
        error.response?.data?.message || "Failed to add skill."
      );
    } finally {
      setSkillLoading(false);
    }
  };

  // Edit Skill
  const handleEditSkill = (skill) => {
    setEditingSkill(skill);
    setNewSkill({
      name: skill.name,
      category: skill.category || "",
      proficiency: skill.proficiency ?? 80,
    });
    setSkillMessage("");
  };

  // Update Skill
  const handleUpdateSkill = async (e) => {
    e.preventDefault();
    setSkillMessage("");

    try {
      setSkillLoading(true);

      await axios.put(
        `${API_URL}/admin/skills/${editingSkill.id}`,
        {
          ...newSkill,
          proficiency: Number(newSkill.proficiency),
        },
        authConfig(token)
      );

      setEditingSkill(null);
      setNewSkill({ ...emptySkill });
      await loadSkills();
      setSkillMessage("Skill updated successfully!");
    } catch (error) {
      setSkillMessage(
        error.response?.data?.message || "Failed to update skill."
      );
    } finally {
      setSkillLoading(false);
    }
  };

  // Cancel Skill Edit
  const handleCancelEdit = () => {
    setEditingSkill(null);
    setNewSkill({ ...emptySkill });
    setSkillMessage("");
  };

  // Delete Skill
  const handleDeleteSkill = async (id) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return;
    }

    try {
      setSkillLoading(true);

      await axios.delete(
        `${API_URL}/admin/skills/${id}`,
        authConfig(token)
      );

      await loadSkills();
      setSkillMessage("Skill deleted successfully!");
    } catch (error) {
      setSkillMessage(
        error.response?.data?.message || "Failed to delete skill."
      );
    } finally {
      setSkillLoading(false);
    }
  };

  // Project Input Change
  const handleProjectChange = (e) => {
    const { name, value, type, checked } = e.target;

    setNewProject((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add Project
  const handleAddProject = async (e) => {
    e.preventDefault();
    setProjectMessage("");

    if (!newProject.title.trim()) {
      setProjectMessage("Please enter a project title.");
      return;
    }

    try {
      setProjectLoading(true);

      const projectData = {
        ...newProject,
        technologies: newProject.technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        sort_order: Number(newProject.sort_order),
      };

      await axios.post(
        `${API_URL}/admin/projects`,
        projectData,
        authConfig(token)
      );

      setNewProject({ ...emptyProject });
      await loadProjects();
      setProjectMessage("Project added successfully!");
    } catch (error) {
      setProjectMessage(
        error.response?.data?.message || "Failed to add project."
      );
    } finally {
      setProjectLoading(false);
    }
  };

  // Edit Project
  const handleEditProject = (project) => {
    setEditingProject(project);

    setNewProject({
      title: project.title || "",
      description: project.description || "",
      thumbnail: project.thumbnail || "",
      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(", ")
        : "",
      github_url: project.github_url || "",
      live_url: project.live_url || "",
      is_featured: Boolean(project.is_featured),
      is_published: Boolean(project.is_published),
      sort_order: project.sort_order ?? 0,
    });

    setProjectMessage("");
  };

  // Update Project
  const handleUpdateProject = async (e) => {
    e.preventDefault();
    setProjectMessage("");

    try {
      setProjectLoading(true);

      const projectData = {
        ...newProject,
        technologies: newProject.technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        sort_order: Number(newProject.sort_order),
      };

      await axios.put(
        `${API_URL}/admin/projects/${editingProject.id}`,
        projectData,
        authConfig(token)
      );

      setEditingProject(null);
      setNewProject({ ...emptyProject });
      await loadProjects();
      setProjectMessage("Project updated successfully!");
    } catch (error) {
      setProjectMessage(
        error.response?.data?.message || "Failed to update project."
      );
    } finally {
      setProjectLoading(false);
    }
  };

  // Cancel Project Edit
  const handleCancelProjectEdit = () => {
    setEditingProject(null);
    setNewProject({ ...emptyProject });
    setProjectMessage("");
  };

  // Delete Project
  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      setProjectLoading(true);

      await axios.delete(
        `${API_URL}/admin/projects/${id}`,
        authConfig(token)
      );

      await loadProjects();
      setProjectMessage("Project deleted successfully!");
    } catch (error) {
      setProjectMessage(
        error.response?.data?.message || "Failed to delete project."
      );
    } finally {
      setProjectLoading(false);
    }
  };

  // Education Input Change
  const handleEducationChange = (e) => {
    const { name, value } = e.target;

    setNewEducation((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Add Education
  const handleAddEducation = async (e) => {
    e.preventDefault();
    setEducationMessage("");

    try {
      setEducationLoading(true);

      const data = {
        ...newEducation,
        start_year: newEducation.start_year
          ? Number(newEducation.start_year)
          : null,
        end_year: newEducation.end_year
          ? Number(newEducation.end_year)
          : null,
        sort_order: Number(newEducation.sort_order),
      };

      await axios.post(
        `${API_URL}/admin/education`,
        data,
        authConfig(token)
      );

      setNewEducation({ ...emptyEducation });
      await loadEducation();
      setEducationMessage("Education added successfully!");
    } catch (error) {
      setEducationMessage(
        error.response?.data?.message || "Failed to add education."
      );
    } finally {
      setEducationLoading(false);
    }
  };

  // Edit Education
  const handleEditEducation = (education) => {
    setEditingEducation(education);

    setNewEducation({
      degree: education.degree || "",
      institution: education.institution || "",
      department: education.department || "",
      result: education.result || "",
      start_year: education.start_year || "",
      end_year: education.end_year || "",
      description: education.description || "",
      sort_order: education.sort_order ?? 0,
    });

    setEducationMessage("");
  };

  // Update Education
  const handleUpdateEducation = async (e) => {
    e.preventDefault();
    setEducationMessage("");

    try {
      setEducationLoading(true);

      const data = {
        ...newEducation,
        start_year: newEducation.start_year
          ? Number(newEducation.start_year)
          : null,
        end_year: newEducation.end_year
          ? Number(newEducation.end_year)
          : null,
        sort_order: Number(newEducation.sort_order),
      };

      await axios.put(
        `${API_URL}/admin/education/${editingEducation.id}`,
        data,
        authConfig(token)
      );

      setEditingEducation(null);
      setNewEducation({ ...emptyEducation });
      await loadEducation();
      setEducationMessage("Education updated successfully!");
    } catch (error) {
      setEducationMessage(
        error.response?.data?.message || "Failed to update education."
      );
    } finally {
      setEducationLoading(false);
    }
  };

  // Cancel Education Edit
  const handleCancelEducationEdit = () => {
    setEditingEducation(null);
    setNewEducation({ ...emptyEducation });
    setEducationMessage("");
  };

  // Delete Education
  const handleDeleteEducation = async (id) => {
    if (!window.confirm("Are you sure you want to delete this education?")) {
      return;
    }

    try {
      setEducationLoading(true);

      await axios.delete(
        `${API_URL}/admin/education/${id}`,
        authConfig(token)
      );

      await loadEducation();
      setEducationMessage("Education deleted successfully!");
    } catch (error) {
      setEducationMessage(
        error.response?.data?.message || "Failed to delete education."
      );
    } finally {
      setEducationLoading(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await axios.post(
        `${API_URL}/admin/logout`,
        {},
        authConfig(token)
      );
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      sessionStorage.removeItem("admin_token");
      navigate("/admin");
    }
  };

  if (loading) {
    return <div style={pageStyle}>Loading dashboard...</div>;
  }

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>

        {/* Dashboard Header */}
        <div style={headerStyle}>
          <div>
            <h1>Admin Dashboard</h1>
            <p style={{ color: "#94a3b8" }}>
              Manage your portfolio information
            </p>
          </div>

          <button onClick={handleLogout} style={logoutStyle}>
            Logout
          </button>
        </div>

        <hr style={dividerStyle} />

        {/* Profile */}
        <h2>Profile Information</h2>

        <form onSubmit={handleSave}>
          <div style={imageSectionStyle}>
            <h3>Profile Picture</h3>

            {profile.profile_image ? (
              <img
                src={profile.profile_image}
                alt="Profile Preview"
                style={imagePreviewStyle}
              />
            ) : (
              <div style={imagePlaceholderStyle}>
                No profile image uploaded
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploading}
              style={{ marginTop: "15px" }}
            />

            <p style={hintStyle}>
              JPG, PNG, WEBP. Maximum 5 MB.
            </p>

            {uploading && <p>Uploading image...</p>}
          </div>

          {[
            ["name", "Full Name"],
            ["title", "Professional Title"],
            ["tagline", "Tagline"],
            ["email", "Email Address"],
            ["phone", "Phone Number"],
            ["location", "Location"],
            ["github_url", "GitHub URL"],
          ].map(([name, label]) => (
            <div key={name} style={fieldStyle}>
              <label>{label}</label>
              <input
                type="text"
                name={name}
                value={profile[name] || ""}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          ))}

          <div style={fieldStyle}>
            <label>About Me</label>
            <textarea
              name="about"
              value={profile.about || ""}
              onChange={handleChange}
              rows="5"
              style={inputStyle}
            />
          </div>

          {message && <p style={messageStyle}>{message}</p>}

          <button
            type="submit"
            disabled={saving || uploading}
            style={saveStyle}
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>

        {/* Skills Management */}
        <hr style={dividerStyle} />

        <h2>Skills Management</h2>

        <form onSubmit={editingSkill ? handleUpdateSkill : handleAddSkill}>
          <div style={fieldStyle}>
            <label>Skill Name</label>
            <input
              type="text"
              name="name"
              value={newSkill.name}
              onChange={handleSkillChange}
              placeholder="Example: React"
              style={inputStyle}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={newSkill.category}
              onChange={handleSkillChange}
              placeholder="Example: Frontend"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Proficiency (0-100)</label>
            <input
              type="number"
              name="proficiency"
              min="0"
              max="100"
              value={newSkill.proficiency}
              onChange={handleSkillChange}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={skillLoading}
            style={saveStyle}
          >
            {skillLoading
              ? "Processing..."
              : editingSkill
                ? "Update Skill"
                : "Add Skill"}
          </button>

          {editingSkill && (
            <button
              type="button"
              onClick={handleCancelEdit}
              disabled={skillLoading}
              style={cancelStyle}
            >
              Cancel
            </button>
          )}
        </form>

        {skillMessage && <p style={messageStyle}>{skillMessage}</p>}

        <h3>Existing Skills ({skills.length})</h3>

        {skills.length === 0 && (
          <p style={hintStyle}>No skills added yet.</p>
        )}

        {skills.map((skill) => (
          <div key={skill.id} style={itemStyle}>
            <div>
              <strong>{skill.name}</strong>
              <p style={hintStyle}>
                {skill.category || "Uncategorized"} · {skill.proficiency ?? 0}%
              </p>
            </div>

            <div style={actionsStyle}>
              <button
                type="button"
                onClick={() => handleEditSkill(skill)}
                disabled={skillLoading}
                style={saveStyle}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDeleteSkill(skill.id)}
                disabled={skillLoading}
                style={logoutStyle}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* Projects Management */}
        <hr style={dividerStyle} />

        <h2>Projects Management</h2>

        <form onSubmit={editingProject ? handleUpdateProject : handleAddProject}>

          <div style={fieldStyle}>
            <label>Project Title *</label>
            <input
              type="text"
              name="title"
              value={newProject.title}
              onChange={handleProjectChange}
              placeholder="Example: TrustNet"
              style={inputStyle}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label>Description</label>
            <textarea
              name="description"
              value={newProject.description}
              onChange={handleProjectChange}
              rows="4"
              placeholder="Describe your project..."
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Thumbnail Image URL</label>
            <input
              type="url"
              name="thumbnail"
              value={newProject.thumbnail}
              onChange={handleProjectChange}
              placeholder="https://..."
              style={inputStyle}
            />

            {newProject.thumbnail && (
              <img
                src={newProject.thumbnail}
                alt="Project preview"
                style={projectImageStyle}
              />
            )}
          </div>

          <div style={fieldStyle}>
            <label>Technologies (comma separated)</label>
            <input
              type="text"
              name="technologies"
              value={newProject.technologies}
              onChange={handleProjectChange}
              placeholder="Laravel, MySQL, React"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>GitHub URL</label>
            <input
              type="url"
              name="github_url"
              value={newProject.github_url}
              onChange={handleProjectChange}
              placeholder="https://github.com/..."
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Live Demo URL</label>
            <input
              type="url"
              name="live_url"
              value={newProject.live_url}
              onChange={handleProjectChange}
              placeholder="https://..."
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Display Order</label>
            <input
              type="number"
              name="sort_order"
              min="0"
              value={newProject.sort_order}
              onChange={handleProjectChange}
              style={inputStyle}
            />
          </div>

          <label style={checkLabelStyle}>
            <input
              type="checkbox"
              name="is_featured"
              checked={newProject.is_featured}
              onChange={handleProjectChange}
            />
            Featured Project
          </label>

          <label style={checkLabelStyle}>
            <input
              type="checkbox"
              name="is_published"
              checked={newProject.is_published}
              onChange={handleProjectChange}
            />
            Published (visible on portfolio)
          </label>

          <div>
            <button
              type="submit"
              disabled={projectLoading}
              style={saveStyle}
            >
              {projectLoading
                ? "Processing..."
                : editingProject
                  ? "Update Project"
                  : "Add Project"}
            </button>

            {editingProject && (
              <button
                type="button"
                onClick={handleCancelProjectEdit}
                disabled={projectLoading}
                style={cancelStyle}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {projectMessage && <p style={messageStyle}>{projectMessage}</p>}

        {/* Existing Projects */}
        <h3>Existing Projects ({projects.length})</h3>

        {projects.length === 0 && (
          <p style={hintStyle}>No published projects found.</p>
        )}

        {projects.map((project) => (
          <div key={project.id} style={itemStyle}>
            <div style={{ flex: 1, minWidth: "200px" }}>
              <strong>{project.title}</strong>

              <p style={hintStyle}>
                {Array.isArray(project.technologies)
                  ? project.technologies.join(" · ")
                  : ""}
              </p>

              <p style={hintStyle}>
                {project.is_featured ? "Featured" : "Regular"} ·{" "}
                {project.is_published ? "Published" : "Unpublished"}
              </p>
            </div>

            <div style={actionsStyle}>
              <button
                type="button"
                onClick={() => handleEditProject(project)}
                disabled={projectLoading}
                style={saveStyle}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDeleteProject(project.id)}
                disabled={projectLoading}
                style={logoutStyle}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* Education Management */}
        <hr style={dividerStyle} />

        <h2>Education Management</h2>

        <form onSubmit={editingEducation ? handleUpdateEducation : handleAddEducation}>
          <div style={fieldStyle}>
            <label>Degree *</label>
            <input
              type="text"
              name="degree"
              value={newEducation.degree}
              onChange={handleEducationChange}
              placeholder="Example: B.Sc. in Computer Science & Engineering"
              style={inputStyle}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label>Institution *</label>
            <input
              type="text"
              name="institution"
              value={newEducation.institution}
              onChange={handleEducationChange}
              placeholder="Institution name"
              style={inputStyle}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label>Department</label>
            <input
              type="text"
              name="department"
              value={newEducation.department}
              onChange={handleEducationChange}
              placeholder="Example: Science"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Result</label>
            <input
              type="text"
              name="result"
              value={newEducation.result}
              onChange={handleEducationChange}
              placeholder="Example: CGPA 3.50 or GPA 4.58"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Start Year</label>
            <input
              type="number"
              name="start_year"
              value={newEducation.start_year}
              onChange={handleEducationChange}
              placeholder="2022"
              min="1900"
              max="2100"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>End Year</label>
            <input
              type="number"
              name="end_year"
              value={newEducation.end_year}
              onChange={handleEducationChange}
              placeholder="2027"
              min="1900"
              max="2100"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Description</label>
            <textarea
              name="description"
              value={newEducation.description}
              onChange={handleEducationChange}
              rows="3"
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Display Order</label>
            <input
              type="number"
              name="sort_order"
              value={newEducation.sort_order}
              onChange={handleEducationChange}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={educationLoading}
            style={saveStyle}
          >
            {educationLoading
              ? "Processing..."
              : editingEducation
                ? "Update Education"
                : "Add Education"}
          </button>

          {editingEducation && (
            <button
              type="button"
              onClick={handleCancelEducationEdit}
              disabled={educationLoading}
              style={cancelStyle}
            >
              Cancel
            </button>
          )}
        </form>

        {educationMessage && (
          <p style={messageStyle}>{educationMessage}</p>
        )}

        <h3>Existing Education ({educationList.length})</h3>

        {educationList.length === 0 && (
          <p style={hintStyle}>No education records added yet.</p>
        )}

        {educationList.map((education) => (
          <div key={education.id} style={itemStyle}>
            <div style={{ flex: 1, minWidth: "200px" }}>
              <strong>{education.degree}</strong>
              <p style={hintStyle}>{education.institution}</p>
              <p style={hintStyle}>
                {education.department || ""}
                {education.result ? ` · ${education.result}` : ""}
              </p>
              <p style={hintStyle}>
                {education.start_year || ""}
                {education.end_year ? ` - ${education.end_year}` : ""}
              </p>
            </div>

            <div style={actionsStyle}>
              <button
                type="button"
                onClick={() => handleEditEducation(education)}
                disabled={educationLoading}
                style={saveStyle}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDeleteEducation(education.id)}
                disabled={educationLoading}
                style={logoutStyle}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

// Styles

const pageStyle = {
  minHeight: "100vh",
  background: "#080f1e",
  color: "white",
  padding: "30px 15px",
  boxSizing: "border-box",
};

const containerStyle = {
  maxWidth: "850px",
  margin: "auto",
  background: "#111c30",
  padding: "30px",
  borderRadius: "15px",
  border: "1px solid #263650",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  flexWrap: "wrap",
  marginBottom: "25px",
};

const dividerStyle = {
  borderColor: "#263650",
  marginTop: "40px",
};

const imageSectionStyle = {
  background: "#0b1424",
  border: "1px solid #334155",
  padding: "20px",
  borderRadius: "10px",
  margin: "25px 0",
};

const imagePreviewStyle = {
  width: "150px",
  height: "150px",
  objectFit: "cover",
  borderRadius: "50%",
  border: "3px solid #14b8a6",
  display: "block",
  marginTop: "15px",
};

const imagePlaceholderStyle = {
  width: "150px",
  height: "150px",
  borderRadius: "50%",
  background: "#263650",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  fontSize: "12px",
  color: "#94a3b8",
  marginTop: "15px",
  padding: "10px",
  boxSizing: "border-box",
};

const projectImageStyle = {
  width: "180px",
  maxHeight: "120px",
  objectFit: "cover",
  borderRadius: "8px",
  display: "block",
  marginTop: "12px",
};

const hintStyle = {
  color: "#94a3b8",
  fontSize: "12px",
};

const fieldStyle = {
  marginBottom: "20px",
};

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "13px",
  marginTop: "8px",
  borderRadius: "7px",
  border: "1px solid #334155",
  background: "#0b1424",
  color: "white",
  outline: "none",
};

const messageStyle = {
  color: "#5eead4",
  marginTop: "20px",
};

const saveStyle = {
  padding: "13px 25px",
  background: "#14b8a6",
  border: "none",
  borderRadius: "7px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "20px",
  color: "#06121d",
};

const logoutStyle = {
  padding: "10px 18px",
  background: "#e11d48",
  color: "white",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
};

const cancelStyle = {
  ...logoutStyle,
  marginLeft: "10px",
  marginTop: "20px",
};

const itemStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  padding: "15px",
  marginTop: "12px",
  background: "#0b1424",
  border: "1px solid #334155",
  borderRadius: "8px",
  flexWrap: "wrap",
};

const actionsStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const checkLabelStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "15px",
  color: "#cbd5e1",
};

export default AdminDashboard;
