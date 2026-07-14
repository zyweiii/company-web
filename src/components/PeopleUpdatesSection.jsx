import { ArrowIcon } from "./Icons";

export function PeopleUpdatesSection({ careers, updates, media, newWindowLabel }) {
  return (
    <section className="people-section" id="careers">
      <div className="people-section__copy">
        <span aria-hidden="true" className="section-index">05</span>
        <h2>{careers.title}</h2>
        <span aria-hidden="true" className="accent-rule" />
        <p>{careers.description}</p>

        <ul className="role-list">
          {careers.roles.map((role) => (
            <li key={role}>
              <span>{role}</span>
              <ArrowIcon />
            </li>
          ))}
        </ul>
        <a className="button button--primary" href="#contact">
          <span>{careers.cta}</span>
          <ArrowIcon />
        </a>
        <p className="section-note">{careers.note}</p>
      </div>

      <div className="people-collage">
        <figure className="people-collage__person">
          <img alt={careers.imageAlts.person} loading="lazy" src={media.person} />
        </figure>
        <figure className="people-collage__kitchen">
          <img alt={careers.imageAlts.kitchen} loading="lazy" src={media.kitchen} />
        </figure>
        <figure className="people-collage__store">
          <img alt={careers.imageAlts.store} loading="lazy" src={media.store} />
        </figure>
      </div>

      <div className="updates-list" id="updates">
        <h2>{updates.title}</h2>
        <ul>
          {updates.items.map((item) => (
            <li key={item.title}>
              <div>
                <span>{item.brand}</span>
                {item.url ? (
                  <a href={item.url} rel="noreferrer" target="_blank">
                    {item.title}
                    <span className="sr-only">（{newWindowLabel}）</span>
                  </a>
                ) : (
                  <p>{item.title}</p>
                )}
              </div>
              <span className="updates-list__status">{item.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
