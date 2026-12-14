export default function SectionHeading({ kicker, title, accent, description, aside }) {
  return (
    <div className="section-heading">
      <div>
        {kicker && <p className="section-kicker">{kicker}</p>}
        <h2>
          {title}
          {accent && <> <span>{accent}</span></>}
        </h2>
      </div>
      {description ? <p>{description}</p> : aside}
    </div>
  );
}