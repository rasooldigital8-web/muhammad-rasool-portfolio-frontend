export default function ProjectCard({
  name,
  type,
  accent = 'purple',
  detail,
  label = 'View project ↗',
  href = '#contact',
  link,
  index = 0,
  image,
  description,
}) {
  const projectLink = link || href;
  return (
    <article className="project-card">
      <div className={`project-preview ${accent}`}>
        <div className="browser-dots" aria-hidden="true"><i /><i /><i /></div>
        {image ? (
          <img className="project-image" src={image} alt={`${name} preview`} />
        ) : index === 0 ? (
          <div className="shop-screen">
            <aside><b>N.</b><i /><i /><i /></aside>
            <main>
              <span>Featured collection</span>
              <strong>New essentials</strong>
              <div><i /><i /><i /></div>
            </main>
          </div>
        ) : index === 1 ? (
          <div className="finance-screen">
            <aside />
            <main>
              <strong>$24,680</strong>
              <div className="chart-bars">
                {[45, 70, 52, 88, 64, 78, 96].map((height, itemIndex) => (
                  <i key={itemIndex} style={{ height: `${height}%` }} />
                ))}
              </div>
            </main>
          </div>
        ) : index === 2 ? (
          <div className="phone-screen">
            <div className="phone">
              <span>Daily goal</span>
              <strong>8,420</strong>
              <i /><b>steps</b>
            </div>
          </div>
        ) : null}
      </div>
      <div className="project-info">
        <div><h3>{name}</h3><p>{type}</p></div>
        <a
          href={projectLink}
          aria-label={`Ask about ${name}`}
          target={projectLink?.startsWith('http') ? '_blank' : undefined}
          rel={projectLink?.startsWith('http') ? 'noreferrer' : undefined}
        >
          {label}
        </a>
      </div>
      {description && <p className="project-description-text">{description}</p>}
      {detail && <small>{detail}</small>}
    </article>
  );
}