import { Fragment, isValidElement, useId } from "react";
import { Link } from "react-router";
import { Reveal } from "./Motion";

function joinClassNames(...values) {
  return values.filter(Boolean).join(" ");
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 18">
      <path d="M1 9h24M18 2l7 7-7 7" />
    </svg>
  );
}

function HeroActionLink({ action }) {
  const {
    ariaLabel,
    external = false,
    href,
    label,
    to,
    variant = "primary",
  } = action;
  const destination = href ?? to;
  const isExternal = external || /^https?:\/\//i.test(destination ?? "") || String(destination ?? "").startsWith("//");

  if (!destination || !label) return null;

  const className = joinClassNames(
    "rd-editorial-hero__action",
    "rd-text-link",
    `rd-editorial-hero__action--${variant}`,
  );
  const content = (
    <>
      <span>{label}</span>
      <ArrowIcon />
    </>
  );

  if (isExternal) {
    return (
      <a
        aria-label={ariaLabel}
        className={className}
        href={destination}
        rel="noreferrer"
        target="_blank"
      >
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <a aria-label={ariaLabel} className={className} href={destination}>
        {content}
      </a>
    );
  }

  return (
    <Link aria-label={ariaLabel} className={className} to={destination}>
      {content}
    </Link>
  );
}

function HeroFacts({ facts }) {
  if (!facts.length) return null;

  return (
    <dl className="rd-editorial-hero__facts">
      {facts.map((fact, index) => (
        <div key={fact.id ?? `${fact.label}-${index}`}>
          <dt>{fact.label}</dt>
          <dd>
            <strong>{fact.value}</strong>
            {fact.note ? <span>{fact.note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Shared first viewport for editorial interior pages.
 *
 * `visual` is deliberately a React slot rather than an image URL. Each route
 * can therefore provide its own collage, map, news rail, or kitchen scene
 * while the title hierarchy, actions, facts, and motion remain consistent.
 */
export function EditorialPageHero({
  actions = [],
  background = null,
  body = null,
  children = null,
  className = "",
  eyebrow = null,
  facts = [],
  id,
  title,
  titleLines = [],
  titleId,
  tone = "yolk",
  variant = "default",
  visual = null,
  visualClassName = "",
  visualLabel,
}) {
  const generatedId = useId();
  const headingId = titleId ?? `editorial-hero-${generatedId.replaceAll(":", "")}`;
  const descriptionId = body ? `${headingId}-description` : undefined;
  const actionItems = (Array.isArray(actions) ? actions : actions ? [actions] : []).filter(Boolean);
  const factItems = Array.isArray(facts) ? facts : [];
  const headingLines = Array.isArray(titleLines) ? titleLines.filter(Boolean) : [];
  const hasBackground = Boolean(background?.src);
  const backgroundStyle = hasBackground
    ? {
        "--hero-background-position": background.position ?? "center",
        "--hero-background-position-mobile": background.mobilePosition ?? background.position ?? "center",
      }
    : undefined;

  return (
    <section
      aria-describedby={descriptionId}
      aria-labelledby={headingId}
      className={joinClassNames(
        "rd-editorial-hero",
        `rd-editorial-hero--${variant}`,
        `rd-editorial-hero--${tone}`,
        hasBackground ? "rd-editorial-hero--image-led" : null,
        visual ? "rd-editorial-hero--with-visual" : "rd-editorial-hero--without-visual",
        className,
      )}
      data-tone={tone}
      data-variant={variant}
      id={id}
      style={backgroundStyle}
    >
      {hasBackground ? (
        <div aria-hidden="true" className="rd-editorial-hero__background">
          <img
            alt=""
            decoding="async"
            fetchPriority="high"
            height={background.height}
            loading="eager"
            src={background.src}
            width={background.width}
          />
        </div>
      ) : (
        <div aria-hidden="true" className="rd-editorial-hero__geometry">
          <span />
          <span />
          <span />
        </div>
      )}

      <div className="rd-editorial-hero__inner">
        <Reveal className="rd-editorial-hero__copy" variant="left">
          {eyebrow ? <p className="rd-editorial-hero__eyebrow rd-eyebrow">{eyebrow}</p> : null}
          <h1 aria-label={headingLines.length ? title : undefined} id={headingId}>
            {headingLines.length
              ? headingLines.map((line, index) => (
                  <span aria-hidden="true" key={`${line}-${index}`}>{line}</span>
                ))
              : title}
          </h1>
          {body ? (
            <div className="rd-editorial-hero__body" id={descriptionId}>
              {typeof body === "string" ? <p>{body}</p> : body}
            </div>
          ) : null}
          <HeroFacts facts={factItems} />

          {actionItems.length ? (
            <div className="rd-editorial-hero__actions">
              {actionItems.map((action, index) => (
                isValidElement(action)
                  ? <Fragment key={action.key ?? `hero-action-${index}`}>{action}</Fragment>
                  : <HeroActionLink action={action} key={action.id ?? action.label ?? `hero-action-${index}`} />
              ))}
            </div>
          ) : null}

          {children}
        </Reveal>

        {visual ? (
          <Reveal
            aria-label={visualLabel}
            className={joinClassNames("rd-editorial-hero__visual", visualClassName)}
            delay={100}
            role={visualLabel ? "group" : undefined}
            variant="media"
          >
            {visual}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

export default EditorialPageHero;
