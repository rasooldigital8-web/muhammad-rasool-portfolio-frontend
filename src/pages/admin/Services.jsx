import { useEffect, useState } from 'react';
import {
  createService,
  deleteService,
  getServices,
  updateService,
} from '../../services/serviceService.js';

export default function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');
  const [editingService, setEditingService] = useState(null);

  useEffect(() => {
    getServices().then(setServices).catch((loadError) => setError(loadError.message));
  }, []);

  const saveService = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const serviceData = {
        number: data.number,
        icon: data.icon,
        title: data.title,
        text: data.text,
        order: Number(data.order || 0),
      };
      if (editingService) {
        const updated = await updateService(editingService.id, serviceData);
        setServices((items) =>
          items.map((item) => (item.id === updated.id ? updated : item))
            .sort((a, b) => (a.order || 0) - (b.order || 0)),
        );
        setEditingService(null);
      } else {
        const created = await createService(serviceData);
        setServices((items) => [...items, created].sort((a, b) => (a.order || 0) - (b.order || 0)));
      }
      form.reset();
    } catch (saveError) {
      setError(saveError.message);
    }
  };

  const cancelEditing = () => setEditingService(null);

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
      <form className="project-form" key={editingService?.id || 'new-service'} onSubmit={saveService}>
        <label>Number<input name="number" placeholder="01" defaultValue={editingService?.number || ''} /></label>
        <label>Icon<input name="icon" placeholder="</>" defaultValue={editingService?.icon || ''} /></label>
        <label>Order<input name="order" type="number" defaultValue={editingService?.order ?? 0} /></label>
        <label>Title<input name="title" required placeholder="Web Development" defaultValue={editingService?.title || ''} /></label>
        <label className="project-description">Description<textarea name="text" required rows="3" defaultValue={editingService?.text || ''} /></label>
        <div className="project-form-actions">
          <button className="admin-button" type="submit">{editingService ? 'Update service' : 'Add service'}</button>
          {editingService && <button className="admin-button admin-button-secondary" type="button" onClick={cancelEditing}>Cancel</button>}
        </div>
        {error && <p className="project-form-error" role="alert">{error}</p>}
      </form>
      <section className="project-table">
        <header><span>Service</span><span>Icon</span><span>Order</span><span>Actions</span></header>
        {services.map((service) => (
          <div className="project-row" key={service.id}>
            <strong>{service.title}</strong><span>{service.icon}</span><span>{service.order}</span>
            <div className="project-row-actions">
              <button type="button" onClick={() => setEditingService(service)}>Edit</button>
              <button type="button" onClick={() => removeService(service.id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
