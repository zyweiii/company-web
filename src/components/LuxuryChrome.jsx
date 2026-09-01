import { useEffect, useId, useState } from "react";
import { Link, NavLink } from "react-router";
import { BrandMark } from "./BrandMark";
import { MenuIcon } from "./Icons";

const primaryIds = ["about", "brands", "news", "locations", "careers"];
const headerLabels = {
  about: "關於國宸",
  brands: "旗下品牌",
  careers: "人才招募",
  locations: "門市據點",
  news: "最新消息",
};

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.7-.1-1.5-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4v2.5H8.2V13h2.6v8h2.9Z" fill="currentColor" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect fill="none" height="16" rx="4" stroke="currentColor" strokeWidth="1.8" width="16" x="4" y="4" />
      <circle cx="12" cy="12" fill="none" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.8" fill="currentColor" r="1" />
    </svg>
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

export function UtilityRail() {
  return (
    <nav aria-label="快速入口" className="lux-utility-rail">
      <Link to="/locations"><PinIcon /><span>找門市</span></Link>
      <Link to="/brands"><MenuBookIcon /><span>品牌菜單</span></Link>
      <Link to="/news"><NewsIcon /><span>最新消息</span></Link>
    </nav>
  );
}

export function LuxuryHeader({ brands, companyName, nav, ui }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const links = primaryIds.map((id) => nav.find((item) => item.id === id)).filter(Boolean);
  const facebookUrl = brands.flatMap((brand) => brand.socialLinks).find((item) => item.platform === "facebook")?.url;
  const instagramUrl = brands.flatMap((brand) => brand.socialLinks).find((item) => item.platform === "instagram")?.url;

  useEffect(() => {
    document.body.classList.toggle("lux-nav-open", open);
    return () => document.body.classList.remove("lux-nav-open");
  }, [open]);

  return (
    <header className="lux-header">
      <div className="lux-header__inner">
        <Link aria-label={`${companyName}首頁`} className="lux-wordmark" onClick={() => setOpen(false)} to="/">
          <BrandMark />
          <span>{companyName}</span>
        </Link>

        <nav aria-label="主要導覽" className={`lux-nav${open ? " is-open" : ""}`} id={menuId}>
          {links.map((item) => (
            <NavLink className={({ isActive }) => (isActive ? "is-active" : "")} key={item.id} onClick={() => setOpen(false)} to={item.href}>
              {headerLabels[item.id] ?? item.label}
            </NavLink>
          ))}
          <Link className="lux-nav__contact" onClick={() => setOpen(false)} to="/locations">聯絡我們</Link>
        </nav>

        <div className="lux-header__tools">
          <span className="lux-language">Language <i aria-hidden="true" /></span>
          {facebookUrl ? <a aria-label="Facebook" className="lux-social lux-social--facebook" href={facebookUrl} rel="noreferrer" target="_blank"><FacebookIcon /></a> : null}
          {instagramUrl ? <a aria-label="Instagram" className="lux-social lux-social--instagram" href={instagramUrl} rel="noreferrer" target="_blank"><InstagramIcon /></a> : null}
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

export function LuxuryFooter({ brands, companyName, copy, nav }) {
  const links = primaryIds.map((id) => nav.find((item) => item.id === id)).filter(Boolean);
  return (
    <footer className="lux-footer">
      <div className="lux-container lux-footer__main">
        <div>
          <Link className="lux-footer__brand" to="/">
            <BrandMark />
            <span>{companyName}</span>
          </Link>
          <p className="lux-footer__tagline">吃頓好的，日子就有滋有味。</p>
        </div>
        <nav aria-label="頁尾導覽" className="lux-footer__nav">
          {links.map((item) => <Link key={item.id} to={item.href}>{item.label}</Link>)}
          <Link to="/privacy">{copy.nav.privacy}</Link>
        </nav>
      </div>
      <div className="lux-container lux-footer__brands">
        {brands.map((brand) => <Link key={brand.id} to={`/brands/${brand.id}`}>{brand.name}</Link>)}
      </div>
      <div className="lux-container lux-footer__bottom">
        <span>© {new Date().getFullYear()} {companyName}</span>
        <span>品牌與門市資訊以各官方管道最新公告為準</span>
      </div>
    </footer>
  );
}
