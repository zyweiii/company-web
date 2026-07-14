import { ArrowIcon } from "./Icons";

export function HeroSection({ content, media }) {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <h1>{content.title}</h1>
        <span aria-hidden="true" className="accent-rule" />
        <p>{content.description}</p>

        <div className="hero__actions">
          <a className="button button--primary" href="/brands">
            <span>{content.primaryCta}</span>
            <ArrowIcon />
          </a>
          <a className="text-link" href="/about">
            <span>{content.secondaryCta}</span>
            <ArrowIcon />
          </a>
        </div>

        <dl className="hero__stats">
          {content.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div aria-label={content.mediaLabel} className="hero-collage" role="group">
        <figure className="hero-collage__item hero-collage__item--person">
          <img alt={content.imageAlts.person} fetchPriority="high" src={media.person} />
        </figure>
        <figure className="hero-collage__item hero-collage__item--pasta">
          <img alt={content.imageAlts.pasta} src={media.pasta} />
        </figure>
        <figure className="hero-collage__item hero-collage__item--tonkatsu">
          <img alt={content.imageAlts.tonkatsu} src={media.tonkatsu} />
        </figure>
        <figure className="hero-collage__item hero-collage__item--brand">
          <img alt={content.imageAlts.brand} src={media.zhiLogo} />
        </figure>
      </div>
    </section>
  );
}
