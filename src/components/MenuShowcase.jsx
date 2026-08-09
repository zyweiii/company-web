import { useId } from "react";
import { Link } from "react-router";
import { Reveal } from "./Motion";

const DEFAULT_TEXT = Object.freeze({
  brandDetail: "認識品牌",
  categoriesHeading: "餐點方向",
  heading: "從今天想吃的開始",
  intro: "三個品牌、三種餐桌個性。完整品項與供應狀況，請以品牌官方菜單或最新公告為準。",
  navigationLabel: "依品牌瀏覽菜單介紹",
  officialFacebook: "查看官方 Facebook",
  officialMenu: "查看官方菜單",
  storeUnit: "間門市",
  visitWebsite: "前往品牌官網",
});

function joinClassNames(...values) {
  return values.filter(Boolean).join(" ");
}

function toSafeId(value) {
  return String(value ?? "brand")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 18">
      <path d="M1 9h24M18 2l7 7-7 7" />
    </svg>
  );
}

function MenuLink({ external = false, label, to, variant = "primary" }) {
  if (!to || !label) return null;

  const className = joinClassNames(
    "rd-menu-showcase__link",
    "rd-text-link",
    `rd-menu-showcase__link--${variant}`,
  );
  const content = (
    <>
      <span>{label}</span>
      <ArrowIcon />
    </>
  );

  if (external) {
    return (
      <a className={className} href={to} rel="noreferrer" target="_blank">
        {content}
      </a>
    );
  }

  return <Link className={className} to={to}>{content}</Link>;
}

function normalizeCategories(categories) {
  if (!Array.isArray(categories)) return [];

  return categories.flatMap((category, index) => {
    if (typeof category === "string") {
      return [{ id: `${toSafeId(category)}-${index}`, title: category }];
    }

    if (!category || typeof category !== "object") return [];
    const title = category.title ?? category.label ?? category.name;
    if (!title) return [];

    return [{
      description: category.description ?? category.body ?? null,
      id: category.id ?? `${toSafeId(title)}-${index}`,
      title,
    }];
  });
}

function getProfileOverride(profiles, brandId) {
  if (!profiles) return {};

  if (Array.isArray(profiles)) {
    return profiles.find((profile) => (profile.brandId ?? profile.id) === brandId) ?? {};
  }

  return profiles[brandId] ?? {};
}

function getOfficialAction(profile, text) {
  if (profile.menuUrl) {
    return { label: text.officialMenu, to: profile.menuUrl };
  }

  const facebook = profile.socialLinks?.find((link) => link.platform === "facebook");
  if (facebook?.url) {
    return { label: text.officialFacebook, to: facebook.url };
  }

  if (profile.website) {
    return { label: text.visitWebsite, to: profile.website };
  }

  return null;
}

function buildProfile(brand, profiles, locations) {
  const override = getProfileOverride(profiles, brand.id);
  const profile = { ...brand, ...override };
  const overrideImage = typeof override.image === "string"
    ? { src: override.image }
    : override.image ?? {};
  const media = profile.media ?? {};
  const image = {
    alt: overrideImage.alt ?? override.imageAlt ?? profile.mediaAlt ?? "",
    height: overrideImage.height ?? override.imageHeight,
    src: overrideImage.src ?? media.menu ?? media.feature ?? media.hero ?? media.card,
    width: overrideImage.width ?? override.imageWidth,
  };
  const categories = normalizeCategories(
    override.categories ?? override.menuGroups ?? profile.features ?? [],
  );

  return {
    ...profile,
    categories,
    image,
    locationCount: profile.locationCount
      ?? locations.filter((location) => location.brandId === brand.id).length,
  };
}

function getSourceBrands(brands, profiles) {
  if (brands.length) return brands;
  if (Array.isArray(profiles)) {
    return profiles.map((profile, index) => ({
      ...profile,
      id: profile.id ?? profile.brandId ?? `brand-${index + 1}`,
    }));
  }
  if (profiles && typeof profiles === "object") {
    return Object.entries(profiles).map(([id, profile]) => ({ id, ...profile }));
  }
  return [];
}

function MenuCategories({ categories, heading }) {
  if (!categories.length) return null;

  return (
    <div className="rd-menu-brand__categories">
      <h4>{heading}</h4>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <strong>{category.title}</strong>
            {category.description ? <p>{category.description}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * A continuous, indexable menu overview. Every brand remains present in the
 * document and can be reached through native anchors; no tab state hides menu
 * content from visitors, search engines, or assistive technology.
 */
export function MenuShowcase({
  brands = [],
  className = "",
  id = "menu-showcase",
  locations = [],
  profiles = null,
  text: suppliedText = {},
}) {
  const generatedId = useId();
  const headingId = `${id || "menu-showcase"}-${generatedId.replaceAll(":", "")}-heading`;
  const text = { ...DEFAULT_TEXT, ...suppliedText };
  const sourceBrands = getSourceBrands(brands, profiles);
  const menuProfiles = sourceBrands.map((brand) => buildProfile(brand, profiles, locations));

  if (!menuProfiles.length) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={joinClassNames("rd-menu-showcase", className)}
      id={id}
    >
      <div className="rd-menu-showcase__heading">
        <h2 id={headingId}>{text.heading}</h2>
        {text.intro ? <p>{text.intro}</p> : null}
      </div>

      <nav aria-label={text.navigationLabel} className="rd-menu-showcase__nav">
        <ul>
          {menuProfiles.map((profile) => (
            <li key={profile.id}>
              <a href={`#${id}-${toSafeId(profile.id)}`}>{profile.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="rd-menu-showcase__brands">
        {menuProfiles.map((profile, index) => {
          const officialAction = getOfficialAction(profile, text);
          const articleId = `${id}-${toSafeId(profile.id)}`;
          const articleHeadingId = `${articleId}-heading`;

          return (
            <Reveal
              aria-labelledby={articleHeadingId}
              as="article"
              className={joinClassNames(
                "rd-menu-brand",
                `rd-menu-brand--${toSafeId(profile.id)}`,
                index % 2 === 1 && "rd-menu-brand--reverse",
              )}
              id={articleId}
              key={profile.id}
              variant="media"
            >
              {profile.image.src ? (
                <figure className="rd-menu-brand__media">
                  <img
                    alt={profile.image.alt}
                    decoding="async"
                    height={profile.image.height}
                    loading="lazy"
                    sizes="(max-width: 760px) 100vw, (max-width: 1200px) 58vw, 52vw"
                    src={profile.image.src}
                    width={profile.image.width}
                  />
                </figure>
              ) : null}

              <div className="rd-menu-brand__content">
                {profile.media?.logo ? (
                  <img
                    alt=""
                    aria-hidden="true"
                    className="rd-menu-brand__logo"
                    loading="lazy"
                    src={profile.media.logo}
                  />
                ) : null}
                {profile.category ? <p className="rd-menu-brand__category">{profile.category}</p> : null}
                <h3 id={articleHeadingId}>{profile.name}</h3>
                {profile.menuLead ?? profile.summary ? (
                  <p className="rd-menu-brand__summary">{profile.menuLead ?? profile.summary}</p>
                ) : null}
                {profile.locationCount > 0 ? (
                  <p className="rd-menu-brand__locations">
                    {profile.locationCount} {text.storeUnit}
                  </p>
                ) : null}

                <MenuCategories categories={profile.categories} heading={text.categoriesHeading} />

                <div className="rd-menu-brand__actions">
                  {officialAction ? (
                    <MenuLink external label={officialAction.label} to={officialAction.to} />
                  ) : null}
                  <MenuLink
                    label={text.brandDetail}
                    to={`/brands/${profile.id}`}
                    variant={officialAction ? "secondary" : "primary"}
                  />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default MenuShowcase;
