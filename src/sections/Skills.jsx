const defaultSkills = ['React', 'JavaScript', 'HTML & CSS', 'Node.js', 'UI/UX Design', 'Figma'];

export default function Skills({ skills = defaultSkills }) {
  return (
    <section className="skills section" id="skills">
      <div className="container skills-grid">
        <div><p className="section-kicker">My toolkit</p><h2>Built with the tools<br />that get <span>results.</span></h2></div>
        <div className="skill-list">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </div>
    </section>
  );
}