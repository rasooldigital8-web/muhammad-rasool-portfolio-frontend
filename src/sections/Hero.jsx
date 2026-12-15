export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span /> Available for freelance</p>
          <h1>I build digital<br /><em>experiences</em> that<br />make an impact.</h1>
          <p className="hero-description">
            Full-stack developer crafting high-performance websites and apps that help businesses grow.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
            <a
              className="text-link"
              href="/resume/Muhammad_Rasool_CV%20(1).pdf"
              download="Muhammad_Rasool_CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download resume <span>↓</span>
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars"><span>MR</span><span>DEV</span><span>UI</span></div>
            <div><strong>Let&apos;s work together</strong><small>Quality driven. Deadline focused.</small></div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer workspace illustration">
          <div className="code-window">
            <div className="window-bar"><i /><i /><i /><span>portfolio.jsx</span></div>
            <div className="code-area">
              <div className="code-row"><b>1</b><span className="code-purple">const</span> <span>developer</span> = {'{'}</div>
              <div className="code-row"><b>2</b>&nbsp;&nbsp;<span className="code-blue">name</span>: <span className="code-green">&apos;Muhammad Rasool&apos;</span>,</div>
              <div className="code-row"><b>3</b>&nbsp;&nbsp;<span className="code-blue">role</span>: <span className="code-green">&apos;Full-stack&apos;</span>,</div>
              <div className="code-row"><b>4</b>&nbsp;&nbsp;<span className="code-blue">passion</span>: <span className="code-green">&apos;Building&apos;</span></div>
              <div className="code-row"><b>5</b>{'}'};</div>
            </div>
            <div className="floating-chip chip-react"><b>⚛</b><span>React</span></div>
            <div className="floating-chip chip-code"><b>&lt;/&gt;</b><span>Clean code</span></div>
            <div className="status-chip"><i /> Available</div>
          </div>
          <div className="visual-dots" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}