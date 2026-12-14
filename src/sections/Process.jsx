const processSteps = [
  ['01', 'Discover', 'We clarify your goals, audience, and the best path forward.'],
  ['02', 'Design', 'I turn the strategy into a clear, engaging visual direction.'],
  ['03', 'Develop', 'The experience is built, tested, and optimized across devices.'],
  ['04', 'Deliver', 'You receive a polished product ready to launch and grow.'],
];

export default function Process({ steps = processSteps }) {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-heading">
          <div><p className="section-kicker">04 / How it works</p><h2>A simple process,<br /><span>exceptional results.</span></h2></div>
        </div>
        <div className="process-grid">
          {steps.map(([number, title, text]) => (
            <article key={title}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}