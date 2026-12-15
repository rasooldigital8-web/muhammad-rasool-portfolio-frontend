import { useState } from 'react';
import { submitContact } from '../services/contactService.js';

export default function Contact({
  email = 'rasooljani768@gmail.com',
  whatsappUrl = 'https://wa.me/923350720157',
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const normalizeWhatsAppUrl = (value) => {
    if (!value) return 'https://wa.me/923350720157';

    const trimmed = String(value).trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;

    let digits = trimmed.replace(/\D/g, '');
    if (digits.startsWith('0')) digits = `92${digits.slice(1)}`;
    if (!digits.startsWith('92') && digits.length === 10) digits = `92${digits}`;

    return digits ? `https://wa.me/${digits}` : 'https://wa.me/923350720157';
  };
  const whatsappHref = normalizeWhatsAppUrl(whatsappUrl);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    setSubmitted(false);
    setError('');

    const data = new FormData(form);
    const name = data.get('name');
    const emailAddress = data.get('email');
    const project = data.get('project');
    const message = data.get('message');

    try {
      await submitContact({ name, email: emailAddress, project, message });
      form.reset();
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError.message || 'Unable to send your inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="section-kicker">05 / Let&apos;s connect</p>
          <h2>Have a project?<br /><span>Let&apos;s make it real.</span></h2>
          <p>Tell me what you&apos;re building. I&apos;ll reply within 24 hours with ideas and the next steps.</p>
          <div className="contact-details">
            <a href={`mailto:${email}`}>
              <span>✉</span>
              <div><small>Email me</small><strong>{email}</strong></div>
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <span>◉</span>
              <div><small>WhatsApp</small><strong>Start a conversation</strong></div>
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Your name<input name="name" type="text" placeholder="John Smith" required /></label>
            <label>Email address<input name="email" type="email" placeholder="john@company.com" required /></label>
          </div>
          <label>What do you need?
            <select name="project" defaultValue="">
              <option value="" disabled>Select a service</option>
              <option>Website development</option>
              <option>Web application</option>
              <option>Mobile application</option>
              <option>UI/UX design</option>
              <option>Other</option>
            </select>
          </label>
          <label>Tell me about your project
            <textarea name="message" rows="5" placeholder="A few details about your goals, timeline, and budget..." required />
          </label>
          <button className="button button-primary" type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send inquiry'} <span aria-hidden="true">↗</span>
          </button>
          {submitted && (
            <p className="form-success" role="status">Thank you. Your inquiry has been sent successfully.</p>
          )}
          {error && <p className="login-error" role="alert">{error}</p>}
        </form>
      </div>
    </section>
  );
}