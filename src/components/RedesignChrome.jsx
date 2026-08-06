import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { BrandMark } from "./BrandMark";
import { MenuIcon } from "./Icons";

function GlobeIcon() {
  return (
    <svg aria-hidden="true" className="globe-icon" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3c2.3 2.4 3.5 5.4 3.5 9S14.3 18.6 12 21M12 3C9.7 5.4 8.5 8.4 8.5 12s1.2 6.6 3.5 9" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" className="chevron-icon" viewBox="0 0 12 8">
      <path d="m1 1 5 5 5-5" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg aria-hidden="true" className="location-icon" viewBox="0 0 24 24">
      <path d="M12 21s7-5.7 7-12A7 7 0 0 0 5 9c0 6.3 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

const overlayNavigationOrder = Object.freeze(["about", "brands", "locations", "news", "careers"]);
const overlayNavigationLabels = Object.freeze({
  about: "品牌故事",
  brands: "菜單介紹",
  careers: "加入我們",
});

export function RedesignHeader({ companyName, locale, localeOptions, nav, onLocaleChange, overlay = false, ui }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [compactNav, setCompactNav] = useState(false);
  const menuId = useId();
  const languageId = useId();
  const languageRef = useRef(null);
  const languageTriggerRef = useRef(null);
  const menuToggleRef = useRef(null);
  const currentLocale = localeOptions.find((item) => item.code === locale) ?? localeOptions[0];
  const visibleNavigation = overlay
    ? overlayNavigationOrder
        .map((id) => nav.find((item) => item.id === id))
        .filter(Boolean)
    : nav.filter((item) => item.id !== "home");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1200px)");
    const sync = () => setCompactNav(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!menuOpen && !languageOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      const shouldReturnToMenu = menuOpen;
      setMenuOpen(false);
      setLanguageOpen(false);
      window.requestAnimationFrame(() => {
        if (shouldReturnToMenu) menuToggleRef.current?.focus();
        else languageTriggerRef.current?.focus();
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [languageOpen, menuOpen]);

  useEffect(() => {
    if (!languageOpen) return undefined;

    const onPointerDown = (event) => {
      if (!languageRef.current?.contains(event.target)) setLanguageOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [languageOpen]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  return (
    <header className={`rd-header${overlay ? " rd-header--overlay" : ""}`}>
      <div className="rd-header__inner">
        <Link aria-label={`${companyName} ${nav[0]?.label ?? "首頁"}`} className="rd-wordmark" onClick={closeAll} to="/">
          <BrandMark className="rd-wordmark__mark" />
          <span>{companyName}</span>
        </Link>

        <nav
          aria-hidden={compactNav && !menuOpen ? true : undefined}
          aria-label={ui.primaryNavigation ?? "主要導覽"}
          className={`rd-nav${menuOpen ? " is-open" : ""}`}
          id={menuId}
          inert={compactNav && !menuOpen ? true : undefined}
        >
          <div className="rd-nav__links">
            {visibleNavigation.map((item) => (
              <NavLink
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                key={item.id}
                onClick={closeAll}
                to={item.href}
              >
                {overlay && locale === "zh-TW" ? overlayNavigationLabels[item.id] ?? item.label : item.label}
              </NavLink>
            ))}
          </div>

          <div className="rd-language" ref={languageRef}>
            <button
              aria-controls={languageId}
              aria-expanded={languageOpen}
              aria-label={`${ui.changeLanguage}：${currentLocale.label}`}
              className="rd-language__trigger"
              onClick={() => {
                setLanguageOpen((value) => !value);
                if (!compactNav) setMenuOpen(false);
              }}
              ref={languageTriggerRef}
              type="button"
            >
              <GlobeIcon />
              <span>{currentLocale.shortLabel}</span>
              <ChevronIcon />
            </button>

            {languageOpen ? (
              <div aria-label={ui.changeLanguage} className="rd-language__panel" id={languageId} role="group">
                {localeOptions.map((option) => (
                  <button
                    aria-pressed={locale === option.code}
                    className={locale === option.code ? "is-active" : undefined}
                    key={option.code}
                    lang={option.htmlLang}
                    onClick={() => {
                      onLocaleChange(option.code);
                      setLanguageOpen(false);
                      languageTriggerRef.current?.focus();
                    }}
                    type="button"
                  >
                    <span>{option.label}</span>
                    <span aria-hidden="true">{locale === option.code ? "●" : ""}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <Link className="rd-header__cta" onClick={closeAll} to="/locations">
            {overlay ? <LocationIcon /> : null}
            <span>{locale === "zh-TW" ? (overlay ? "找最近的店" : "找門市") : ui.openMap}</span>
          </Link>
        </nav>

        <button
          aria-controls={menuId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
          className="rd-menu-toggle"
          onClick={() => {
            setMenuOpen((value) => !value);
            setLanguageOpen(false);
          }}
          ref={menuToggleRef}
          type="button"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>
    </header>
  );
}

export function RedesignFooter({ brands, companyName, copy, nav }) {
  return (
    <footer className="rd-footer">
      <div className="rd-shell rd-footer__top">
        <Link aria-label={companyName} className="rd-footer__identity" to="/">
          <BrandMark />
          <span>{companyName}</span>
        </Link>

        <nav aria-label={copy.ui.footerNavigation ?? "頁尾導覽"} className="rd-footer__nav">
          {nav.filter((item) => ["about", "news", "careers", "contact"].includes(item.id)).map((item) => (
            <Link key={item.id} to={item.href}>{item.label}</Link>
          ))}
          <Link to="/privacy">{copy.nav.privacy}</Link>
        </nav>
      </div>

      <p className="rd-shell rd-footer__statement">吃頓好的，日子就有滋有味。</p>

      <div className="rd-shell rd-footer__brands" aria-label={copy.nav.brands}>
        {brands.map((brand) => (
          <Link key={brand.id} to={`/brands/${brand.id}`}>{brand.name}</Link>
        ))}
      </div>

      <div className="rd-shell rd-footer__bottom">
        <p>© {new Date().getFullYear()} {companyName}</p>
        <p>{copy.pages.privacy.body}</p>
      </div>
    </footer>
  );
}
