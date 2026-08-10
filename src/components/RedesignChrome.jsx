import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BrandMark } from "./BrandMark";
import { MenuIcon } from "./Icons";

function LocationIcon() {
  return (
    <svg aria-hidden="true" className="location-icon" viewBox="0 0 24 24">
      <path d="M12 21s7-5.7 7-12A7 7 0 0 0 5 9c0 6.3 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

const primaryNavigationOrder = Object.freeze(["about", "brands", "locations", "news", "careers"]);
const primaryNavigationLabels = Object.freeze({
  about: "品牌故事",
  brands: "菜單介紹",
  careers: "加入我們",
});
const menuFocusableSelector = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function RedesignHeader({ companyName, locale, nav, ui }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compactNav, setCompactNav] = useState(false);
  const { pathname } = useLocation();
  const menuId = useId();
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const menuToggleRef = useRef(null);
  const navigationContextRef = useRef({ compactNav, pathname });
  const isHome = pathname === "/";
  const visibleNavigation = primaryNavigationOrder
    .map((id) => nav.find((item) => item.id === id))
    .filter(Boolean);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    let animationFrame = null;
    let lastFillProgress = -1;
    let lastLogoSize = -1;

    const syncFillProgress = () => {
      animationFrame = null;
      const nextFillProgress = isHome
        ? Math.min(Math.max(window.scrollY / 140, 0), 1)
        : 1;
      const nextLogoProgress = isHome
        ? Math.min(Math.max(window.scrollY / 70, 0), 1)
        : 1;
      const nextLogoSize = 132 - (46 * nextLogoProgress);

      if (nextFillProgress !== lastFillProgress) {
        header.style.setProperty("--header-fill-progress", String(nextFillProgress));
        lastFillProgress = nextFillProgress;
      }

      if (nextLogoSize !== lastLogoSize) {
        header.style.setProperty("--header-logo-size", `${nextLogoSize}px`);
        lastLogoSize = nextLogoSize;
      }
    };

    const scheduleFillProgress = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(syncFillProgress);
    };

    syncFillProgress();

    if (!isHome) return undefined;

    window.addEventListener("scroll", scheduleFillProgress, { passive: true });
    window.addEventListener("pageshow", scheduleFillProgress);

    return () => {
      window.removeEventListener("scroll", scheduleFillProgress);
      window.removeEventListener("pageshow", scheduleFillProgress);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1200px)");
    const sync = () => setCompactNav(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const previousContext = navigationContextRef.current;
    navigationContextRef.current = { compactNav, pathname };

    if (
      previousContext.compactNav === compactNav
      && previousContext.pathname === pathname
    ) {
      return undefined;
    }

    const animationFrame = window.requestAnimationFrame(() => {
      setMenuOpen(false);

      if (compactNav && menuRef.current?.contains(document.activeElement)) {
        menuToggleRef.current?.focus({ preventScroll: true });
      }
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [compactNav, pathname]);

  useEffect(() => {
    if (!compactNav || !menuOpen) return undefined;

    const menu = menuRef.current;
    const toggle = menuToggleRef.current;
    if (!menu || !toggle) return undefined;

    const getMenuFocusables = () => Array.from(menu.querySelectorAll(menuFocusableSelector));
    const focusFrame = window.requestAnimationFrame(() => {
      getMenuFocusables()[0]?.focus({ preventScroll: true });
    });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        toggle.focus({ preventScroll: true });
        return;
      }

      if (event.key !== "Tab") return;

      const menuFocusables = getMenuFocusables();
      const firstMenuItem = menuFocusables[0];
      const focusCycle = [...menuFocusables, toggle];
      const activeElement = document.activeElement;

      if (!firstMenuItem) {
        event.preventDefault();
        toggle.focus({ preventScroll: true });
        return;
      }

      if (event.shiftKey && (activeElement === firstMenuItem || !focusCycle.includes(activeElement))) {
        event.preventDefault();
        toggle.focus({ preventScroll: true });
      } else if (!event.shiftKey && (activeElement === toggle || !focusCycle.includes(activeElement))) {
        event.preventDefault();
        firstMenuItem.focus({ preventScroll: true });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [compactNav, menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  const closeAll = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`rd-header rd-header--unified${isHome ? " is-home" : ""}`}
      ref={headerRef}
    >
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
          ref={menuRef}
        >
          <div className="rd-nav__links">
            {visibleNavigation.map((item) => (
              <NavLink
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                key={item.id}
                onClick={closeAll}
                to={item.href}
              >
                {locale === "zh-TW" ? primaryNavigationLabels[item.id] ?? item.label : item.label}
              </NavLink>
            ))}
          </div>

          <Link className="rd-header__cta" onClick={closeAll} to="/locations">
            <LocationIcon />
            <span>{locale === "zh-TW" ? "找最近的店" : ui.openMap}</span>
          </Link>
        </nav>

        <button
          aria-controls={menuId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
          className="rd-menu-toggle"
          onClick={() => {
            setMenuOpen((value) => !value);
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
  const footerNavigation = primaryNavigationOrder
    .map((id) => nav.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <footer className="rd-footer">
      <div className="rd-shell rd-footer__top">
        <Link aria-label={companyName} className="rd-footer__identity" to="/">
          <BrandMark />
          <span>{companyName}</span>
        </Link>

        <nav aria-label={copy.ui.footerNavigation ?? "頁尾導覽"} className="rd-footer__nav">
          {footerNavigation.map((item) => (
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
