export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div>
          <p className="section-kicker">01 / About me</p>
          <h2>Turning ideas into<br /><span>digital reality.</span></h2>
        </div>
        <div className="about-copy">
          <p>I&apos;m Muhammad Rasool, a full-stack developer who loves turning complex problems into simple, beautiful, and useful products.</p>
          <p>I combine thoughtful design with reliable engineering to build solutions that look great, work smoothly, and create value.</p>
          <a className="text-link dark" href="#contact">More about me <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}