import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { RedesignFooter, RedesignHeader } from "./components/RedesignChrome";
import { RouteEffects } from "./components/Motion";
import {
  company,
  getCopy,
  getLocalizedBrands,
  getLocalizedLocations,
  getLocalizedNavigation,
  getLocalizedUpdates,
  locales,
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
} from "./pages/RedesignPages";

const localeStorageKey = "company-web-locale";

function readInitialLocale() {
  if (typeof window === "undefined") return "zh-TW";
  const storedLocale = window.localStorage.getItem(localeStorageKey);
  return locales.some((item) => item.code === storedLocale) ? storedLocale : "zh-TW";
}

function App() {
  const [locale, setLocale] = useState(readInitialLocale);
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
    const currentLocale = locales.find((item) => item.code === locale) ?? locales[0];
    document.documentElement.lang = currentLocale.htmlLang;
    window.localStorage.setItem(localeStorageKey, locale);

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
      <RouteEffects getTitle={getTitle} pathname={location.pathname} />
      <a className="rd-skip-link" href="#main-content">{copy.ui.skipToContent}</a>
      <RedesignHeader
        companyName={company.displayName}
        locale={locale}
        localeOptions={locales}
        nav={nav}
        onLocaleChange={setLocale}
        overlay={location.pathname === "/"}
        ui={copy.ui}
      />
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
      <RedesignFooter brands={brands} companyName={company.displayName} copy={copy} nav={nav} />
    </>
  );
}

export default App;
