import { ArrowIcon, BowlIcon } from "./Icons";

function BrandLink({ brand, newWindowLabel }) {
  if (!brand.url) {
    return <span className="brand-link brand-link--muted">{brand.linkLabel}</span>;
  }

  return (
    <a className="brand-link" href={brand.url} rel="noreferrer" target="_blank">
      <span>{brand.linkLabel}</span>
      <span className="sr-only">（{newWindowLabel}）</span>
      <ArrowIcon />
    </a>
  );
}

export function BrandPortfolio({ content, media, newWindowLabel }) {
  const [yoozi, zhi, future] = content.brands;

  return (
    <section className="brands-section" id="brands">
      <div className="brands-intro section-shell">
        <div>
          <span aria-hidden="true" className="section-index">02</span>
          <h2>{content.title}</h2>
          <span aria-hidden="true" className="accent-rule" />
          <p>{content.intro}</p>
        </div>
        <BowlIcon className="brands-intro__icon" />
      </div>

      <article className="brand-feature brand-feature--yoozi">
        <div className="brand-feature__copy">
          <img alt={yoozi.logoAlt} className="brand-feature__logo brand-feature__logo--yoozi" loading="lazy" src={media.yooziLogo} />
          <h3>{yoozi.name}</h3>
          <span aria-hidden="true" className="accent-rule" />
          <p>{yoozi.description}</p>
          <BrandLink brand={yoozi} newWindowLabel={newWindowLabel} />
        </div>
        <figure className="brand-feature__media">
          <img alt={yoozi.imageAlt} loading="lazy" src={media.yooziDish} />
        </figure>
      </article>

      <article className="brand-feature brand-feature--zhi">
        <figure className="brand-feature__media">
          <img alt={zhi.imageAlt} loading="lazy" src={media.zhiDish} />
        </figure>
        <div className="brand-feature__copy">
          <img alt={zhi.logoAlt} className="brand-feature__logo brand-feature__logo--zhi" loading="lazy" src={media.zhiLogo} />
          <h3>{zhi.name}</h3>
          <span aria-hidden="true" className="accent-rule" />
          <p>{zhi.description}</p>
          <BrandLink brand={zhi} newWindowLabel={newWindowLabel} />
        </div>
      </article>

      <article className="future-brand">
        <div>
          <span className="future-brand__status">{future.status}</span>
          <h3>{future.name}</h3>
          <span aria-hidden="true" className="accent-rule" />
          <p>{future.description}</p>
          <BrandLink brand={future} newWindowLabel={newWindowLabel} />
        </div>
        <div aria-hidden="true" className="future-brand__mark">
          籽
        </div>
      </article>
    </section>
  );
}
