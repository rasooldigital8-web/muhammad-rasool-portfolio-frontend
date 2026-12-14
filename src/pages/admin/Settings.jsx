import { useEffect, useState } from 'react';
import { getSettings, updateSettings } from '../../services/settingsService.js';

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [initial, setInitial] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    getSettings()
      .then(setInitial)
      .catch((loadError) => setError(loadError.message));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setSaved(false);
    setError('');
    const settings = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await updateSettings(settings);
      setInitial(settings);
      setSaved(true);
    } catch (saveError) {
      setError(saveError.message || 'Settings could not be saved.');
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header"><div><p>Configuration</p><h1>Profile settings</h1></div></header>
      <form className="settings-form" onSubmit={submit}>
        <section className="admin-panel">
          <h2>Personal information</h2>
          <div className="settings-grid">
            <label>Full name<input name="name" defaultValue={initial.name || 'Muhammad Rasool'} /></label>
            <label>Professional title<input name="title" defaultValue={initial.title || 'Full-Stack Developer'} /></label>
            <label>Email address<input name="email" type="email" defaultValue={initial.email || 'rasooljani@example.com'} /></label>
            <label>WhatsApp URL<input name="whatsapp" defaultValue={initial.whatsapp || ''} placeholder="https://wa.me/..." /></label>
          </div>
        </section>
        <section className="admin-panel">
          <h2>Social links</h2>
          <div className="settings-grid">
            <label>LinkedIn<input name="linkedin" defaultValue={initial.linkedin || ''} placeholder="https://linkedin.com/in/..." /></label>
            <label>GitHub<input name="github" defaultValue={initial.github || ''} placeholder="https://github.com/..." /></label>
          </div>
        </section>
        <div className="settings-actions"><button className="admin-button" type="submit">Save changes</button>{saved && <p role="status">Settings saved.</p>}</div>
        {error && <p className="project-form-error" role="alert">{error}</p>}
      </form>
    </div>
  );
}