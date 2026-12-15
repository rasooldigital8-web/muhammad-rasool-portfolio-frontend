import { useEffect, useState } from 'react';
import {
  createTestimonial,
  deleteTestimonial,
  getTestimonials,
  updateTestimonial,
} from '../../services/testimonialService.js';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [error, setError] = useState('');
  const [editingTestimonial, setEditingTestimonial] = useState(null);

  useEffect(() => {
    getTestimonials().then(setTestimonials).catch((loadError) => setError(loadError.message));
  }, []);

  const saveTestimonial = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      if (editingTestimonial) {
        const updated = await updateTestimonial(editingTestimonial.id, data);
        setTestimonials((items) => items.map((item) => (item.id === updated.id ? updated : item)));
        setEditingTestimonial(null);
      } else {
        const created = await createTestimonial(data);
        setTestimonials((items) => [created, ...items]);
      }
      form.reset();
    } catch (saveError) {
      setError(saveError.message);
    }
  };

  const cancelEditing = () => setEditingTestimonial(null);

  const removeTestimonial = async (id) => {
    try {
      await deleteTestimonial(id);
      setTestimonials((items) => items.filter((item) => item.id !== id));
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header"><div><p>Portfolio</p><h1>Testimonials</h1></div></header>
      <form className="project-form" key={editingTestimonial?.id || 'new-testimonial'} onSubmit={saveTestimonial}>
        <label>Name<input name="name" required placeholder="Client name" defaultValue={editingTestimonial?.name || ''} /></label>
        <label>Role<input name="role" placeholder="Project owner" defaultValue={editingTestimonial?.role || ''} /></label>
        <label className="project-description">Quote<textarea name="quote" required rows="3" defaultValue={editingTestimonial?.quote || ''} /></label>
        <div className="project-form-actions">
          <button className="admin-button" type="submit">{editingTestimonial ? 'Update testimonial' : 'Add testimonial'}</button>
          {editingTestimonial && <button className="admin-button admin-button-secondary" type="button" onClick={cancelEditing}>Cancel</button>}
        </div>
        {error && <p className="project-form-error" role="alert">{error}</p>}
      </form>
      <section className="project-table">
        <header><span>Name</span><span>Role</span><span>Quote</span><span>Actions</span></header>
        {testimonials.map((item) => (
          <div className="project-row" key={item.id}>
            <strong>{item.name}</strong><span>{item.role}</span><span>{item.quote}</span>
            <div className="project-row-actions">
              <button type="button" onClick={() => setEditingTestimonial(item)}>Edit</button>
              <button type="button" onClick={() => removeTestimonial(item.id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
