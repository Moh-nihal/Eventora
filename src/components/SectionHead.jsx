/** Section eyebrow and heading, with an optional paragraph beside it. */
export default function SectionHead({ eyebrow, title, aside, id }) {
  return (
    <div className="section-head">
      <div className="stack stack--sm">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2" id={id}>
          {title}
        </h2>
      </div>
      {aside && <p className="body">{aside}</p>}
    </div>
  );
}
