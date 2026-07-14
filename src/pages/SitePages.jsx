import { useState } from "react";
import { Link } from "react-router";
import { ArrowIcon, BowlIcon } from "../components/Icons";
import { BrandMark } from "../components/BrandMark";
import { CountUp, Reveal } from "../components/Motion";
import { StableLocationDirectory } from "../components/StableLocationDirectory";
import { TaiwanLocationMap } from "../components/TaiwanLocationMap";

const detailLabels = {
  "zh-TW": "查看品牌介紹",
  en: "View brand profile",
  ja: "ブランド紹介を見る",
  ko: "브랜드 소개 보기",
  vi: "Xem giới thiệu thương hiệu",
  id: "Lihat profil merek",
};

const operatingLabels = {
  "zh-TW": "營運中",
  en: "Operating",
  ja: "営業中",
  ko: "운영 중",
  vi: "Đang hoạt động",
  id: "Beroperasi",
};

function InlineArrow() {
  return <ArrowIcon className="inline-arrow" />;
}

function ExternalLink({ children, className = "text-link", href, newWindowLabel }) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      <span>{children}</span>
      {newWindowLabel ? <span className="sr-only">（{newWindowLabel}）</span> : null}
      <InlineArrow />
    </a>
  );
}

function InternalLink({ children, className = "text-link", to }) {
  return (
    <Link className={className} to={to}>
      <span>{children}</span>
      <InlineArrow />
    </Link>
  );
}

export function PageIntro({ alt, children, image, intro, index }) {
  return (
    <section className="page-intro section-shell">
      <Reveal className="page-intro__copy">
        <span className="page-kicker">{index} / {intro.kicker}</span>
        <h1>{intro.title}</h1>
        <p>{intro.body}</p>
        {children}
      </Reveal>
      {image ? (
        <Reveal as="figure" className="page-intro__media" variant="media">
          <img alt={alt} src={image} />
        </Reveal>
      ) : (
        <div aria-hidden="true" className="page-intro__pattern">
          <BrandMark />
        </div>
      )}
    </section>
  );
}

function HomeBrandStage({ brands, heading, intro, locale, newWindowLabel }) {
  const [activeId, setActiveId] = useState(brands[0].id);
  const activeBrand = brands.find((brand) => brand.id === activeId) ?? brands[0];
  const panelId = `home-brand-panel-${activeBrand.id}`;

  return (
    <section className="home-brands section-shell">
      <Reveal className="home-brands__heading">
        <span className="page-kicker">02 / BRANDS</span>
        <h2>{heading}</h2>
        <p>{intro}</p>
      </Reveal>

      <div className="brand-stage">
        <div aria-label={heading} className="brand-stage__tabs" role="tablist">
          {brands.map((brand, index) => (
            <button
              aria-controls={panelId}
              aria-selected={activeBrand.id === brand.id}
              className={activeBrand.id === brand.id ? "is-active" : ""}
              key={brand.id}
              onClick={() => setActiveId(brand.id)}
              role="tab"
              type="button"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{brand.name}</strong>
            </button>
          ))}
        </div>

        <div className="brand-stage__panel" id={panelId} key={activeBrand.id} role="tabpanel">
          <div className="brand-stage__copy">
            {activeBrand.logo ? (
              <img alt={activeBrand.logoAlt} className="brand-stage__logo" src={activeBrand.logo} />
            ) : (
              <span className="brand-stage__name-mark" aria-hidden="true">籽</span>
            )}
            <span className="status-label">{activeBrand.status || operatingLabels[locale]}</span>
            <h3>{activeBrand.name}</h3>
            <p>{activeBrand.description}</p>
            <div className="inline-actions">
              <InternalLink to={`/brands/${activeBrand.id}`}>{detailLabels[locale]}</InternalLink>
              {activeBrand.website ? (
                <ExternalLink href={activeBrand.website} newWindowLabel={newWindowLabel}>
                  {activeBrand.websiteLabel}
                </ExternalLink>
              ) : null}
            </div>
          </div>

          {activeBrand.image ? (
            <figure className="brand-stage__media">
              <img alt={activeBrand.imageAlt} src={activeBrand.image} />
            </figure>
          ) : (
            <div aria-label={activeBrand.imageAlt} className="brand-stage__media brand-stage__media--pending" role="img">
              <BrandMark />
              <span>{activeBrand.mediaPendingLabel}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function FactsBand({ facts, locale }) {
  return (
    <section className="facts-band" aria-label={facts.map((fact) => `${fact.value} ${fact.label}`).join("、")}>
      <div className="facts-band__inner section-shell">
        {facts.map((fact, index) => (
          <Reveal className="fact" delay={index * 110} key={fact.label} variant="fade">
            <CountUp className="fact__value" locale={locale} value={fact.value} />
            <span className="fact__label">{fact.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeNews({ media, news, newWindowLabel, title, viewAllLabel }) {
  const [lead, ...rest] = news;

  return (
    <section className="home-news section-shell">
      <Reveal className="section-heading-row">
        <div>
          <span className="page-kicker">04 / NEWS</span>
          <h2>{title}</h2>
        </div>
        <InternalLink to="/news">{viewAllLabel}</InternalLink>
      </Reveal>

      <div className="home-news__layout">
        <Reveal as="article" className="home-news__lead" variant="media">
          <figure>
            <img alt="" src={media.branchWenxin} />
          </figure>
          <div>
            <span className="news-status">{lead.status}</span>
            <p className="news-brand">{lead.brand}</p>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            {lead.links[0] ? (
              <ExternalLink href={lead.links[0].href} newWindowLabel={newWindowLabel}>
                {lead.links[0].label}
              </ExternalLink>
            ) : null}
          </div>
        </Reveal>

        <div className="home-news__rows">
          {rest.map((item, index) => (
            <Reveal as="article" delay={index * 90} key={item.id}>
              <div>
                <span className="news-status">{item.status}</span>
                <p className="news-brand">{item.brand}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              {item.links[0] ? (
                <ExternalLink className="icon-only-link" href={item.links[0].href} newWindowLabel={newWindowLabel}>
                  {item.links[0].label}
                </ExternalLink>
              ) : (
                <InternalLink className="icon-only-link" to="/brands/youhaoduozhi">
                  {viewAllLabel}
                </InternalLink>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage({ brands, locale, media, newWindowLabel, route }) {
  return (
    <>
      <section className="home-hero section-shell">
        <Reveal className="home-hero__copy">
          <span className="page-kicker">餐飲有限公司 / TAIWAN</span>
          <h1>{route.home.heroTitle}</h1>
          <p>{route.home.heroBody}</p>
          <div className="hero-actions">
            <Link className="button button--solid" to={route.home.primaryCta.to}>{route.home.primaryCta.label}<InlineArrow /></Link>
            <Link className="button button--text" to={route.home.secondaryCta.to}>{route.home.secondaryCta.label}<InlineArrow /></Link>
          </div>
          <BrandMark className="home-hero__seed" />
        </Reveal>

        <div className="home-hero__media" aria-label={brands[0].mediaLabel}>
          <Reveal as="figure" className="home-hero__main-photo" variant="media">
            <img alt={brands[0].imageAlt} fetchPriority="high" src={media.heroPasta} />
          </Reveal>
          <Reveal as="figure" className="home-hero__side-photo" delay={140} variant="media">
            <img alt={brands[0].personAlt} src={media.heroPerson} />
          </Reveal>
        </div>
      </section>

      <div className="home-ticker">
        <div className="section-shell">
          <span>{route.nav.news}</span>
          <ul>{route.home.ticker.map((item) => <li key={item}>{item}</li>)}</ul>
          <InternalLink to="/news">{route.nav.news}</InternalLink>
        </div>
      </div>

      <HomeBrandStage
        brands={brands}
        heading={route.home.brandsTitle}
        intro={route.home.brandsBody}
        locale={locale}
        newWindowLabel={newWindowLabel}
      />
      <FactsBand facts={route.home.facts} locale={locale} />
      <HomeNews
        media={media}
        news={route.news}
        newWindowLabel={newWindowLabel}
        title={route.home.newsTitle}
        viewAllLabel={route.nav.news}
      />

      <section className="home-closing">
        <Reveal as="figure" className="home-closing__media" variant="media">
          <img alt="" loading="lazy" src={media.zhiStore} />
        </Reveal>
        <Reveal className="home-closing__copy">
          <BowlIcon />
          <h2>{route.home.closingTitle}</h2>
          <p>{route.home.closingBody}</p>
          <div className="inline-actions">
            <InternalLink to="/locations">{route.nav.locations}</InternalLink>
            <InternalLink to="/careers">{route.nav.careers}</InternalLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export function AboutPage({ copy, media, operations, route }) {
  return (
    <>
      <PageIntro alt={media.kitchenAlt} image={media.kitchen} index="01" intro={route.pageIntro.about} />
      <section className="about-story section-shell">
        <Reveal>
          <span className="page-kicker">OUR STARTING POINT</span>
          <h2>{copy.about.title}</h2>
          <p className="lede">{copy.about.lede}</p>
        </Reveal>
        <Reveal className="about-story__details" delay={100}>
          <p>{copy.about.body}</p>
          <dl>
            {copy.about.facts.map((fact) => (
              <div key={fact.term}><dt>{fact.term}</dt><dd>{fact.description}</dd></div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="operations-editorial">
        <div className="section-shell">
          <Reveal className="operations-editorial__heading">
            <span className="page-kicker">DAILY OPERATIONS</span>
            <h2>{operations.title}</h2>
            <p>{operations.intro}</p>
          </Reveal>
          <ol className="operations-editorial__steps">
            {operations.steps.map((step, index) => (
              <Reveal as="li" delay={index * 90} key={step.id}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            ))}
          </ol>
          <p className="section-note">{operations.note}</p>
        </div>
      </section>

      <section className="story-images section-shell">
        <Reveal as="figure" variant="media"><img alt={media.kitchenAlt} loading="lazy" src={media.kitchen} /></Reveal>
        <Reveal as="figure" delay={120} variant="media"><img alt={media.zhiStoreAlt} loading="lazy" src={media.zhiStore} /></Reveal>
      </section>
    </>
  );
}

function BrandMedia({ brand }) {
  if (brand.image) return <img alt={brand.imageAlt} loading="lazy" src={brand.image} />;
  return (
    <div aria-label={brand.imageAlt} className="brand-media-placeholder" role="img">
      <BrandMark />
      <strong>{brand.name}</strong>
      <span>{brand.mediaPendingLabel}</span>
    </div>
  );
}

export function BrandsPage({ brands, locale, newWindowLabel, route }) {
  return (
    <>
      <PageIntro alt={brands[1].imageAlt} image={brands[1].image} index="02" intro={route.pageIntro.brands} />
      <section className="brand-index section-shell">
        {brands.map((brand, index) => (
          <Reveal as="article" className={`brand-index__item${index % 2 ? " is-reversed" : ""}`} key={brand.id}>
            <figure><BrandMedia brand={brand} /></figure>
            <div>
              <span className="status-label">{brand.status || operatingLabels[locale]}</span>
              {brand.logo ? <img alt={brand.logoAlt} className="brand-index__logo" src={brand.logo} /> : null}
              <h2>{brand.name}</h2>
              <p>{brand.description}</p>
              <div className="inline-actions">
                <InternalLink to={`/brands/${brand.id}`}>{detailLabels[locale]}</InternalLink>
                {brand.website ? (
                  <ExternalLink href={brand.website} newWindowLabel={newWindowLabel}>{brand.websiteLabel}</ExternalLink>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}

function BrandLocations({ locationContent, locations, newWindowLabel }) {
  if (!locations.length) return null;
  return (
    <section className="brand-detail-locations section-shell">
      <div className="section-heading-row">
        <h2>{locationContent.title}</h2>
        <InternalLink to="/locations">{locationContent.filters[0].label}</InternalLink>
      </div>
      <ul className="brand-detail-locations__list">
        {locations.map((location) => (
          <li key={location.id}>
            <span>{location.city}</span>
            <h3>{location.name}</h3>
            <address>{location.address}<a href={location.phoneHref}>{location.phone}</a></address>
            <ExternalLink
              className="icon-only-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`}
              newWindowLabel={newWindowLabel}
            >
              {locationContent.mapLinkLabel}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BrandDetailPage({ brand, locationContent, locations, newWindowLabel, route }) {
  return (
    <>
      <section className="brand-detail-hero section-shell">
        <Reveal className="brand-detail-hero__copy">
          <Link className="back-link" to="/brands">← {route.nav.brands}</Link>
          <span className="status-label">{brand.status}</span>
          {brand.logo ? <img alt={brand.logoAlt} className="brand-detail-hero__logo" src={brand.logo} /> : null}
          <h1>{brand.name}</h1>
          <p>{brand.description}</p>
          <div className="inline-actions">
            {brand.website ? <ExternalLink href={brand.website} newWindowLabel={newWindowLabel}>{brand.websiteLabel}</ExternalLink> : null}
            {brand.socials.map((social) => <ExternalLink href={social.href} key={social.href} newWindowLabel={newWindowLabel}>{social.label}</ExternalLink>)}
          </div>
        </Reveal>
        <Reveal as="figure" className="brand-detail-hero__media" variant="media"><BrandMedia brand={brand} /></Reveal>
      </section>
      <BrandLocations locationContent={locationContent} locations={locations} newWindowLabel={newWindowLabel} />
    </>
  );
}

export function LocationsPage({ content, locations, media, newWindowLabel, route }) {
  return (
    <>
      <PageIntro alt={media.zhiStoreAlt} image={media.zhiStore} index="03" intro={route.pageIntro.locations} />
      <section className="locations-workspace section-shell">
        <div className="locations-workspace__directory">
          <StableLocationDirectory content={content} locations={locations} newWindowLabel={newWindowLabel} />
        </div>
        <Reveal className="locations-workspace__visual" variant="fade">
          <TaiwanLocationMap labels={content.mapLabels} />
          <figure><img alt={media.branchYangmeiAlt} loading="lazy" src={media.branchYangmei} /></figure>
        </Reveal>
      </section>
      <section className="before-visit section-shell">
        <BowlIcon />
        <div><h2>{route.home.closingTitle}</h2><p>{route.home.closingBody}</p></div>
        <div className="before-visit__links">
          <InternalLink to="/brands">{route.contact.brandWebsitesLabel}</InternalLink>
          <InternalLink to="/contact">{route.contact.socialTitle}</InternalLink>
        </div>
      </section>
    </>
  );
}

export function NewsPage({ media, newWindowLabel, route }) {
  const newsMedia = [media.branchWenxin, media.zhiStore, null];
  return (
    <>
      <PageIntro alt="" image={media.heroPasta} index="04" intro={route.pageIntro.news} />
      <section className="news-index section-shell">
        {route.news.map((item, index) => (
          <Reveal as="article" className="news-index__item" key={item.id}>
            <div className="news-index__number">{String(index + 1).padStart(2, "0")}</div>
            <div className="news-index__copy">
              <span className="news-status">{item.status}</span>
              <p className="news-brand">{item.brand}</p>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <div className="inline-actions">
                {item.links.map((link) => (
                  <ExternalLink href={link.href} key={link.href} newWindowLabel={newWindowLabel}>{link.label}</ExternalLink>
                ))}
              </div>
            </div>
            <figure className={newsMedia[index] ? "" : "is-placeholder"}>
              {newsMedia[index] ? <img alt="" loading="lazy" src={newsMedia[index]} /> : <BrandMark />}
            </figure>
          </Reveal>
        ))}
      </section>
    </>
  );
}

export function CareersPage({ careers, media, route }) {
  return (
    <>
      <PageIntro alt={media.personAlt} image={media.heroPerson} index="05" intro={route.pageIntro.careers} />
      <section className="careers-layout section-shell">
        <Reveal className="careers-layout__heading">
          <span className="page-kicker">WORK WITH US</span>
          <h2>{careers.title}</h2>
          <p>{careers.intro}</p>
          <p className="section-note">{careers.statusLabel}</p>
        </Reveal>
        <ol className="career-roles">
          {careers.roles.map((role, index) => (
            <Reveal as="li" delay={index * 80} key={role.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{role.title}</h3><p>{role.description}</p><small>{role.locations}</small></div>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="career-photo-band">
        <Reveal as="figure" variant="media"><img alt={media.kitchenAlt} loading="lazy" src={media.kitchen} /></Reveal>
        <Reveal as="figure" delay={100} variant="media"><img alt={media.zhiStoreAlt} loading="lazy" src={media.zhiStore} /></Reveal>
      </section>
    </>
  );
}

export function ContactPage({ companyName, newWindowLabel, route }) {
  return (
    <>
      <PageIntro index="06" intro={route.pageIntro.contact} />
      <section className="contact-layout section-shell">
        <Reveal className="contact-layout__company">
          <span className="page-kicker">COMPANY CONTACT</span>
          <dl>
            {Object.entries(route.contact.fields).map(([key, label]) => (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{key === "companyName" ? `${companyName} · ${route.contact.pendingLabel}` : route.contact.pendingLabel}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="contact-layout__links">
          <Reveal>
            <h2>{route.contact.brandWebsitesLabel}</h2>
            {route.contact.brandWebsites.map((link) => <ExternalLink href={link.href} key={link.href} newWindowLabel={newWindowLabel}>{link.label}</ExternalLink>)}
          </Reveal>
          <Reveal delay={100}>
            <h2>{route.contact.socialTitle}</h2>
            <p>{route.contact.socialIntro}</p>
            {route.contact.socials.map((link) => <ExternalLink href={link.href} key={link.href} newWindowLabel={newWindowLabel}>{link.label}</ExternalLink>)}
          </Reveal>
          <p className="section-note">{route.contact.externalLinkNote}</p>
        </div>
      </section>
    </>
  );
}

export function PrivacyPage({ route }) {
  return (
    <>
      <PageIntro index="07" intro={route.pageIntro.privacy} />
      <article className="privacy-page section-shell">
        <Reveal className="privacy-page__intro">
          <span>{route.privacy.scopeLabel}</span>
          <p>{route.privacy.intro}</p>
        </Reveal>
        <div className="privacy-page__sections">
          {route.privacy.sections.map((section, index) => (
            <Reveal as="section" delay={index * 70} key={section.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </Reveal>
          ))}
        </div>
        <p className="privacy-page__note">{route.privacy.contactNote}</p>
      </article>
    </>
  );
}

export function NotFoundPage({ route }) {
  return (
    <section className="not-found section-shell">
      <span>404</span>
      <h1>{route.notFound.title}</h1>
      <p>{route.notFound.body}</p>
      <Link className="button button--solid" to="/">{route.notFound.backHome}<InlineArrow /></Link>
    </section>
  );
}
