import { useEffect, useState } from 'react';
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from '../../services/projectService.js';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [imageLoading, setImageLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSaved, setFormSaved] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    getProjects().then(setProjects).catch((error) => setFormError(error.message));
  }, []);

  const saveProject = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormError('');
    setFormSaved(false);
    if (imageLoading) {
      setFormError('Please wait until the image preview finishes loading.');
      return;
    }

    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const type = String(data.get('type') || '').trim();
    const description = String(data.get('description') || '').trim();
    if (!name || !type || !description) {
      setFormError('Project name, project type, and description are required.');
      return;
    }

    const imageUrl = String(data.get('imageUrl') || '').trim();
    try {
      const projectData = {
        name,
        type,
        status: data.get('status'),
        description,
        image: imageUrl || imagePreview,
        accent: 'purple',
        detail: String(data.get('detail') || '').trim() || 'Custom portfolio project',
        label: String(data.get('label') || '').trim() || 'View project ↗',
        link: String(data.get('link') || '').trim(),
      };

      if (editingProject) {
        const updated = await updateProject(editingProject.id, projectData);
        setProjects((items) => items.map((item) => (item.id === updated.id ? updated : item)));
        setEditingProject(null);
      } else {
        const created = await createProject(projectData);
        setProjects((items) => [created, ...items]);
      }
      form.reset();
      setImagePreview('');
      setShowForm(false);
      setFormSaved(true);
    } catch (error) {
      setFormError(error.message || 'The project could not be saved.');
    }
  };

  const startEditing = (project) => {
    setEditingProject(project);
    setImagePreview(project.image || '');
    setFormError('');
    setFormSaved(false);
    setShowForm(true);
  };

  const cancelEditing = () => {
    setEditingProject(null);
    setImagePreview('');
    setFormError('');
    setShowForm(false);
  };

  const handleImageFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setImagePreview('');
      setImageLoading(false);
      return;
    }

    if (!file.type.startsWith('image/')) {
      event.target.value = '';
      setImagePreview('');
      setImageLoading(false);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      event.target.value = '';
      setImagePreview('');
      setImageLoading(false);
      window.alert('Choose an image smaller than 2 MB.');
      return;
    }

    setImageLoading(true);
    setFormError('');
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(String(reader.result || ''));
      setImageLoading(false);
    };
    reader.onerror = () => {
      setImagePreview('');
      setImageLoading(false);
      setFormError('The selected image could not be read.');
    };
    reader.readAsDataURL(file);
  };

  const removeProject = async (id) => {
    try {
      await deleteProject(id);
      setProjects((items) => items.filter((project) => project.id !== id));
    } catch (error) {
      setFormError(error.message || 'The project could not be deleted.');
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div><p>Portfolio</p><h1>Projects</h1></div>
        <button
          className="admin-button"
          type="button"
          onClick={() => {
            if (showForm) {
              cancelEditing();
            } else {
              setEditingProject(null);
              setImagePreview('');
              setShowForm(true);
            }
          }}
        >
          {showForm ? 'Close form' : '+ Add project'}
        </button>
      </header>
      {showForm && (
        <form className="project-form" onSubmit={saveProject}>
          <label>Project name<input name="name" required placeholder="Project name" defaultValue={editingProject?.name || ''} /></label>
          <label>Project type<input name="type" required placeholder="Website or application" defaultValue={editingProject?.type || ''} /></label>
          <label>Status<select name="status" defaultValue={editingProject?.status || 'Published'}><option>Published</option><option>Draft</option></select></label>
          <label>Project detail<input name="detail" placeholder="React · API · UI/UX" defaultValue={editingProject?.detail || ''} /></label>
          <label>Project link<input name="link" type="url" placeholder="https://example.com" defaultValue={editingProject?.link || ''} /></label>
          <label>Button text<input name="label" placeholder="View project" defaultValue={editingProject?.label || ''} /></label>
          <label className="project-description">
            Description
            <textarea name="description" rows="3" required placeholder="Describe the project..." defaultValue={editingProject?.description || ''} />
          </label>
          <label>Image URL<input name="imageUrl" type="url" placeholder="https://example.com/project.jpg" defaultValue={editingProject?.image?.startsWith('data:image/') ? '' : editingProject?.image || ''} /></label>
          <label>
            Or upload image
            <input name="imageFile" type="file" accept="image/*" onChange={handleImageFile} />
          </label>
          {imagePreview && (
            <div className="project-image-preview">
              <img src={imagePreview} alt="Project preview" />
            </div>
          )}
          <div className="project-form-actions">
            <button className="admin-button" type="submit" disabled={imageLoading}>
              {imageLoading ? 'Loading image...' : editingProject ? 'Update project' : 'Save project'}
            </button>
            {editingProject && <button className="admin-button admin-button-secondary" type="button" onClick={cancelEditing}>Cancel</button>}
          </div>
          {formError && <p className="project-form-error" role="alert">{formError}</p>}
        </form>
      )}
      {formError && !showForm && <p className="project-form-error admin-form-status" role="alert">{formError}</p>}
      {formSaved && !showForm && <p className="project-form-success admin-form-status" role="status">Project saved successfully.</p>}
      <section className="project-table">
        <header><span>Project</span><span>Type</span><span>Status</span><span>Actions</span></header>
        {projects.map((project) => (
          <div className="project-row" key={project.id}>
            <strong>{project.name}</strong><span>{project.type}</span>
            <span className={project.status === 'Published' ? 'status published' : 'status draft'}>{project.status}</span>
            <div className="project-row-actions">
              <button type="button" onClick={() => startEditing(project)}>Edit</button>
              <button type="button" onClick={() => removeProject(project.id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}