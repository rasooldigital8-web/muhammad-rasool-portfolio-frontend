export default function Footer({
  name = 'Muhammad Rasool',
  tagline = 'Building useful digital experiences.',
  email = 'rasooljani768@gmail.com',
  linkedIn = 'https://www.linkedin.com/in/muhammad-rasool1/',
  github = 'https://github.com/rasooldigital8-web',
}) {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container footer-grid">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">R</span>
          <span>{name}</span>
        </a>
        <p>{tagline}</p>
        <div className="social-links">
          <a href={linkedIn} aria-label="LinkedIn" target={linkedIn === '#' ? undefined : '_blank'} rel="noreferrer">in</a>
          <a href={github} aria-label="GitHub" target={github === '#' ? undefined : '_blank'} rel="noreferrer">GH</a>
          <a href={`mailto:${email}`} aria-label="Email">@</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {name}. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}