export function AboutSection({ content }) {
  return (
    <section className="about-section" id="about">
      <div className="about-section__heading">
        <span aria-hidden="true" className="section-index">01</span>
        <h2>{content.title}</h2>
      </div>

      <div className="about-section__body">
        <p className="lede">{content.lede}</p>
        <p>{content.body}</p>
        <dl className="about-section__facts">
          {content.facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
