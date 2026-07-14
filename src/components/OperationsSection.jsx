export function OperationsSection({ content }) {
  return (
    <section className="operations-section section-shell" id="operations">
      <span aria-hidden="true" className="section-index">03</span>
      <h2>{content.title}</h2>
      <span aria-hidden="true" className="accent-rule" />

      <ol className="process-rail">
        {content.steps.map((step, index) => (
          <li key={step.title}>
            <span className="process-rail__number">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="process-rail__dot" />
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
      <p className="section-note">{content.note}</p>
    </section>
  );
}
