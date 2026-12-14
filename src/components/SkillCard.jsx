export default function SkillCard({ name, icon }) {
  return (
    <div className="skill-card">
      {icon && <span className="skill-icon" aria-hidden="true">{icon}</span>}
      <strong>{name}</strong>
    </div>
  );
}