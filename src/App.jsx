import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { LuxuryFooter, LuxuryHeader, UtilityRail } from "./components/LuxuryChrome";
import { RouteEffects } from "./components/Motion";
import {
  company,
  getCopy,
  getLocalizedBrands,
  getLocalizedLocations,
  getLocalizedNavigation,
  getLocalizedUpdates,
  recruitmentSources,
  siteMetrics,
} from "./data/redesignContent";
import {
  AboutPage,
  BrandDetailPage,
  BrandsPage,
  CareersPage,
  ContactPage,
  HomePage,
  LocationsPage,
  NewsPage,
  NotFoundPage,
  PrivacyPage,
} from "./pages/LuxuryPages";

const LOCALE_STORAGE_KEY = "guochen-locale-v1";

function getInitialLocale() {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY) === "en" ? "en" : "zh-TW";
  } catch {
    return "zh-TW";
  }
}

function App() {
  const [locale, setLocale] = useState(getInitialLocale);
  const location = useLocation();
  const copy = getCopy(locale);
  const nav = getLocalizedNavigation(locale);
  const brands = getLocalizedBrands(locale);
  const locations = getLocalizedLocations(locale);
  const updates = getLocalizedUpdates(locale);
  const content = useMemo(
    () => ({
      brands,
      company,
      copy,
      locale,
      locations,
      metrics: siteMetrics,
      recruitmentSources,
      updates,
    }),
    [brands, copy, locale, locations, updates],
  );

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "zh-Hant-TW";

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // The selected locale still applies for this visit when storage is unavailable.
    }

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", copy.meta.description);
  }, [copy.meta.description, locale]);

  useEffect(() => {
    if (!location.hash) return undefined;
    const animationFrame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(animationFrame);
  }, [location.hash, location.pathname]);

  const getTitle = (pathname) => {
    if (pathname.startsWith("/brands/")) {
      const brandId = pathname.split("/")[2];
      const brand = brands.find((item) => item.id === brandId);
      return `${brand?.name ?? copy.nav.brands}｜${company.displayName}`;
    }

    const pageId = pathname === "/"
      ? "home"
      : pathname.slice(1).split("/")[0];
    const pageLabel = copy.nav[pageId];
    if (!pageLabel) return `404｜${company.displayName}`;
    return pathname === "/" ? copy.meta.title : `${pageLabel}｜${company.displayName}`;
  };

  return (
    <>
      <RouteEffects focusOnNavigate getTitle={getTitle} pathname={location.pathname} />
      <a className="rd-skip-link" href="#main-content">{copy.ui.skipToContent}</a>
      <LuxuryHeader
        companyName={company.displayName}
        locale={locale}
        nav={nav}
        onLocaleChange={setLocale}
        ui={copy.ui}
      />
      <UtilityRail locale={locale} />
      <Routes>
        <Route element={<HomePage content={content} />} path="/" />
        <Route element={<AboutPage content={content} />} path="/about" />
        <Route element={<BrandsPage content={content} />} path="/brands" />
        <Route element={<Navigate replace to="/brands/zhimayouzi" />} path="/brands/zhima-youzi" />
        <Route element={<BrandDetailPage content={content} />} path="/brands/:brandId" />
        <Route element={<LocationsPage content={content} />} path="/locations" />
        <Route element={<NewsPage content={content} />} path="/news" />
        <Route element={<CareersPage content={content} />} path="/careers" />
        <Route element={<ContactPage content={content} />} path="/contact" />
        <Route element={<PrivacyPage content={content} />} path="/privacy" />
        <Route element={<NotFoundPage content={content} />} path="*" />
      </Routes>
      <LuxuryFooter brands={brands} companyName={company.displayName} copy={copy} locale={locale} nav={nav} />
    </>
  );
}

export default App;
