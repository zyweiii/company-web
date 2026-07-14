import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { BrandMark } from "./BrandMark";
import { MenuIcon } from "./Icons";

export function Header({ companyName, locale, localeOptions, nav, onLocaleChange, labels }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const menuId = useId();
  const languageId = useId();
  const languageRef = useRef(null);
  const languageTriggerRef = useRef(null);
  const currentLocale = localeOptions.find((option) => option.code === locale) ?? localeOptions[0];

  useEffect(() => {
    if (!menuOpen && !languageOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      if (languageOpen) languageTriggerRef.current?.focus();
      setMenuOpen(false);
      setLanguageOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [languageOpen, menuOpen]);

  useEffect(() => {
    if (!languageOpen) return undefined;

    const closeOnOutsidePress = (event) => {
      if (!languageRef.current?.contains(event.target)) setLanguageOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [languageOpen]);

  const closeMenus = () => {
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  const selectLocale = (nextLocale) => {
    onLocaleChange(nextLocale);
    setLanguageOpen(false);
    languageTriggerRef.current?.focus();
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link aria-label={`${companyName} ${labels.home}`} className="wordmark" onClick={closeMenus} to="/">
          <BrandMark className="wordmark__mark" />
          <span>{companyName}</span>
        </Link>

        <button
          aria-controls={menuId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
          className="menu-toggle"
          onClick={() => {
            setMenuOpen((value) => !value);
            setLanguageOpen(false);
          }}
          type="button"
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav aria-label={labels.primaryNav} className={`primary-nav${menuOpen ? " is-open" : ""}`} id={menuId}>
          <div className="primary-nav__links">
            {nav.map((item) => (
              <NavLink
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                key={item.to}
                onClick={closeMenus}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div
            className="language-switcher"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setLanguageOpen(false);
            }}
            ref={languageRef}
          >
            <button
              aria-controls={languageId}
              aria-expanded={languageOpen}
              aria-label={`${labels.changeLanguage ?? labels.language}：${currentLocale.label}`}
              className={`language-switcher__trigger${languageOpen ? " is-open" : ""}`}
              onClick={() => {
                setLanguageOpen((value) => !value);
                setMenuOpen(false);
              }}
              ref={languageTriggerRef}
              type="button"
            >
              <span>{currentLocale.shortLabel}</span>
              <svg aria-hidden="true" viewBox="0 0 12 8">
                <path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>

            {languageOpen ? (
              <div aria-label={labels.language} className="language-switcher__panel" id={languageId} role="group">
                {localeOptions.map((option) => (
                  <button
                    aria-pressed={locale === option.code}
                    className={`language-switcher__option${locale === option.code ? " is-active" : ""}`}
                    key={option.code}
                    lang={option.htmlLang}
                    onClick={() => selectLocale(option.code)}
                    type="button"
                  >
                    <span>{option.label}</span>
                    <span aria-hidden="true" className="language-switcher__check">
                      {locale === option.code ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </nav>
      </div>
    </header>
  );
}
