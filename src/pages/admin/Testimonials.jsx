import { useEffect, useState } from 'react';
import { createTestimonial, deleteTestimonial, getTestimonials } from '../../services/testimonialService.js';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getTestimonials().then(setTestimonials).catch((loadError) => setError(loadError.message));
  }, []);

  const addTestimonial = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const created = await createTestimonial(data);
      setTestimonials((items) => [created, ...items]);
      form.reset();
    } catch (saveError) {
      setError(saveError.message);
    }
  };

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
      <form className="project-form" onSubmit={addTestimonial}>
        <label>Name<input name="name" required placeholder="Client name" /></label>
        <label>Role<input name="role" placeholder="Project owner" /></label>
        <label className="project-description">Quote<textarea name="quote" required rows="3" /></label>
        <button className="admin-button" type="submit">Add testimonial</button>
        {error && <p className="project-form-error" role="alert">{error}</p>}
      </form>
      <section className="project-table">
        <header><span>Name</span><span>Role</span><span>Quote</span><span>Actions</span></header>
        {testimonials.map((item) => (
          <div className="project-row" key={item.id}>
            <strong>{item.name}</strong><span>{item.role}</span><span>{item.quote}</span>
            <button type="button" onClick={() => removeTestimonial(item.id)}>Delete</button>
          </div>
        ))}
      </section>
    </div>
  );
}
