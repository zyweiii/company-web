import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { BrandMark } from "./BrandMark";
import { MenuIcon } from "./Icons";

const primaryIds = ["about", "brands", "news", "locations", "careers", "contact"];
const chromeCopy = {
  "zh-TW": {
    brandHome: "國宸餐飲首頁",
    footerNav: "頁尾導覽",
    footerNote: "品牌與門市資訊以各官方管道最新公告為準",
    nav: "主要導覽",
    navLabels: {
      about: "關於國宸",
      brands: "旗下品牌",
      careers: "人才招募",
      contact: "聯絡我們",
      locations: "門市據點",
      news: "最新消息",
    },
    quickLinks: "快速入口",
    quickMenu: "品牌菜單",
    quickNews: "最新消息",
    quickStores: "找門市",
    tagline: "吃頓好的，日子就有滋有味。",
  },
  en: {
    brandHome: "國宸餐飲 home",
    footerNav: "Footer navigation",
    footerNote: "Check each brand’s official channel for the latest information.",
    nav: "Main navigation",
    navLabels: {
      about: "About",
      brands: "Our Brands",
      careers: "Careers",
      contact: "Contact",
      locations: "Locations",
      news: "Updates",
    },
    quickLinks: "Quick links",
    quickMenu: "Brand menus",
    quickNews: "Updates",
    quickStores: "Find a location",
    tagline: "Good food makes every day more satisfying.",
  },
};

function GlobeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="12" fill="none" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 12h17M12 3c2.3 2.5 3.5 5.5 3.5 9S14.3 18.5 12 21M12 3C9.7 5.5 8.5 8.5 8.5 12s1.2 6.5 3.5 9" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

function LanguageSwitcher({ locale, onLocaleChange, ui }) {
  const detailsRef = useRef(null);
  const options = [
    { code: "zh-TW", label: "繁體中文", shortLabel: "繁中" },
    { code: "en", label: "English", shortLabel: "EN" },
  ];
  const active = options.find((option) => option.code === locale) ?? options[0];

  useEffect(() => {
    const closeOnOutsidePress = (event) => {
      if (!detailsRef.current?.contains(event.target)) detailsRef.current?.removeAttribute("open");
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  const selectLocale = (nextLocale) => {
    detailsRef.current?.removeAttribute("open");
    onLocaleChange(nextLocale);
  };

  return (
    <details className="lux-language-switcher" ref={detailsRef}>
      <summary aria-label={ui.changeLanguage}>
        <GlobeIcon />
        <span>{active.shortLabel}</span>
        <i aria-hidden="true" />
      </summary>
      <div className="lux-language-switcher__menu">
        {options.map((option) => (
          <button
            aria-pressed={locale === option.code}
            key={option.code}
            lang={option.code === "zh-TW" ? "zh-Hant-TW" : "en"}
            onClick={() => selectLocale(option.code)}
            type="button"
          >
            <span>{option.label}</span>
            <small>{option.shortLabel}</small>
          </button>
        ))}
      </div>
    </details>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="9" fill="none" r="2.3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function MenuBookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H11v17H7.5A3.5 3.5 0 0 0 4 22V5.5ZM20 5.5A3.5 3.5 0 0 0 16.5 2H13v17h3.5A3.5 3.5 0 0 1 20 22V5.5Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function NewsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 13h3l8 5V6l-8 5H4v2Zm11-3a4 4 0 0 1 0 4" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  );
}

export function UtilityRail({ locale }) {
  const labels = chromeCopy[locale] ?? chromeCopy["zh-TW"];
  return (
    <nav aria-label={labels.quickLinks} className="lux-utility-rail">
      <Link to="/locations"><PinIcon /><span>{labels.quickStores}</span></Link>
      <Link to="/brands"><MenuBookIcon /><span>{labels.quickMenu}</span></Link>
      <Link to="/news"><NewsIcon /><span>{labels.quickNews}</span></Link>
    </nav>
  );
}

export function LuxuryHeader({ companyName, locale, nav, onLocaleChange, ui }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const links = primaryIds.map((id) => nav.find((item) => item.id === id)).filter(Boolean);
  const labels = chromeCopy[locale] ?? chromeCopy["zh-TW"];

  useEffect(() => {
    document.body.classList.toggle("lux-nav-open", open);
    return () => document.body.classList.remove("lux-nav-open");
  }, [open]);

  return (
    <header className="lux-header">
      <div className="lux-header__inner">
        <Link aria-label={labels.brandHome} className="lux-wordmark" onClick={() => setOpen(false)} to="/">
          <BrandMark />
          <span>{companyName}</span>
        </Link>

        <nav aria-label={labels.nav} className={`lux-nav${open ? " is-open" : ""}`} id={menuId}>
          {links.map((item) => (
            <NavLink className={({ isActive }) => (isActive ? "is-active" : "")} key={item.id} onClick={() => setOpen(false)} to={item.href}>
              {labels.navLabels[item.id] ?? item.label}
            </NavLink>
          ))}
          <div className="lux-nav__language">
            <LanguageSwitcher locale={locale} onLocaleChange={(nextLocale) => { onLocaleChange(nextLocale); setOpen(false); }} ui={ui} />
          </div>
        </nav>

        <div className="lux-header__tools">
          <LanguageSwitcher locale={locale} onLocaleChange={onLocaleChange} ui={ui} />
        </div>

        <button
          aria-controls={menuId}
          aria-expanded={open}
          aria-label={open ? ui.closeMenu : ui.openMenu}
          className="lux-menu-toggle"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <MenuIcon open={open} />
        </button>
      </div>
    </header>
  );
}

export function LuxuryFooter({ brands, companyName, copy, locale, nav }) {
  const links = primaryIds.map((id) => nav.find((item) => item.id === id)).filter(Boolean);
  const labels = chromeCopy[locale] ?? chromeCopy["zh-TW"];
  return (
    <footer className="lux-footer">
      <div className="lux-container lux-footer__main">
        <div>
          <Link className="lux-footer__brand" to="/">
            <BrandMark />
            <span>{companyName}</span>
          </Link>
          <p className="lux-footer__tagline">{labels.tagline}</p>
        </div>
        <nav aria-label={labels.footerNav} className="lux-footer__nav">
          {links.map((item) => <Link key={item.id} to={item.href}>{labels.navLabels[item.id] ?? item.label}</Link>)}
          <Link to="/privacy">{copy.nav.privacy}</Link>
        </nav>
      </div>
      <div className="lux-container lux-footer__brands">
        {brands.map((brand) => <Link key={brand.id} to={`/brands/${brand.id}`}>{brand.name}</Link>)}
      </div>
      <div className="lux-container lux-footer__bottom">
        <span>© {new Date().getFullYear()} {companyName}</span>
        <span>{labels.footerNote}</span>
      </div>
    </footer>
  );
}
