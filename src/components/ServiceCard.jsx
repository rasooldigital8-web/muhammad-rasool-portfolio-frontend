export default function ServiceCard({ number, icon, title, text, href = '#contact' }) {
  return (
    <article className="service-card">
      <div className="service-top">
        <span className="service-number">{number}</span>
        <span className="service-icon">{icon}</span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href={href} aria-label={`Discuss ${title}`}>
        Discuss a project <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}