import { useEffect, useId, useState } from "react";
import { BrandMark } from "./BrandMark";
import { MenuIcon } from "./Icons";

export function Header({ companyName, locale, nav, onLocaleChange, labels }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a aria-label={`${companyName} ${labels.home}`} className="wordmark" href="#top" onClick={closeMenu}>
          <BrandMark className="wordmark__mark" />
          <span>{companyName}</span>
        </a>

        <button
          aria-controls={menuId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
          className="menu-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          type="button"
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav aria-label={labels.primaryNav} className={`primary-nav${menuOpen ? " is-open" : ""}`} id={menuId}>
          <div className="primary-nav__links">
            {nav.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>

          <div aria-label={labels.language} className="language-switcher" role="group">
            <button
              aria-pressed={locale === "zh-TW"}
              className={locale === "zh-TW" ? "is-active" : ""}
              onClick={() => {
                onLocaleChange("zh-TW");
                closeMenu();
              }}
              type="button"
            >
              繁中
            </button>
            <span aria-hidden="true">/</span>
            <button
              aria-pressed={locale === "en"}
              className={locale === "en" ? "is-active" : ""}
              onClick={() => {
                onLocaleChange("en");
                closeMenu();
              }}
              type="button"
            >
              EN
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
