import { useEffect, useState } from 'react';
import { createService, deleteService, getServices } from '../../services/serviceService.js';

export default function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getServices().then(setServices).catch((loadError) => setError(loadError.message));
  }, []);

  const addService = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const created = await createService({
        number: data.number,
        icon: data.icon,
        title: data.title,
        text: data.text,
        order: Number(data.order || 0),
      });
      setServices((items) => [...items, created].sort((a, b) => (a.order || 0) - (b.order || 0)));
      form.reset();
    } catch (saveError) {
      setError(saveError.message);
    }
  };

  const removeService = async (id) => {
    try {
      await deleteService(id);
      setServices((items) => items.filter((service) => service.id !== id));
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header"><div><p>Portfolio</p><h1>Services</h1></div></header>
      <form className="project-form" onSubmit={addService}>
        <label>Number<input name="number" placeholder="01" /></label>
        <label>Icon<input name="icon" placeholder="</>" /></label>
        <label>Order<input name="order" type="number" defaultValue="0" /></label>
        <label>Title<input name="title" required placeholder="Web Development" /></label>
        <label className="project-description">Description<textarea name="text" required rows="3" /></label>
        <button className="admin-button" type="submit">Add service</button>
        {error && <p className="project-form-error" role="alert">{error}</p>}
      </form>
      <section className="project-table">
        <header><span>Service</span><span>Icon</span><span>Order</span><span>Actions</span></header>
        {services.map((service) => (
          <div className="project-row" key={service.id}>
            <strong>{service.title}</strong><span>{service.icon}</span><span>{service.order}</span>
            <button type="button" onClick={() => removeService(service.id)}>Delete</button>
          </div>
        ))}
      </section>
    </div>
  );
}
