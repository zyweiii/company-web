import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Header } from "./components/Header";
import { RouteEffects } from "./components/Motion";
import { SiteFooter } from "./components/SiteFooter";
import { idEditorial } from "./data/locales/id";
import { jaEditorial } from "./data/locales/ja";
import { koEditorial } from "./data/locales/ko";
import { viEditorial } from "./data/locales/vi";
import { routeContent } from "./data/routeContent";
import { siteContent } from "./data/siteContent";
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
} from "./pages/SitePages";

const assetBase = "/assets/brand-media";

const media = Object.freeze({
  heroPerson: `${assetBase}/youzi-hero-person-store.webp`,
  heroPasta: `${assetBase}/youzi-soup-pasta-2200.jpg`,
  kitchen: `${assetBase}/youzi-kitchen.webp`,
  yooziLogo: `${assetBase}/youzi-logo.webp`,
  yooziDish: `${assetBase}/youzi-soup-pasta-2200.jpg`,
  zhiLogo: `${assetBase}/zhi-logo-horizontal.png`,
  zhiLogoCircle: `${assetBase}/zhi-logo-circle.png`,
  zhiDish: `${assetBase}/zhi-tonkatsu-1-1800.jpg`,
  zhiDishClose: `${assetBase}/zhi-tonkatsu-2-1800.jpg`,
  zhiStore: `${assetBase}/zhi-store.jpeg`,
  branchChangchun: `${assetBase}/youzi-branch-changchun.webp`,
  branchWenxin: `${assetBase}/youzi-branch-wenxin.webp`,
  branchYangmei: `${assetBase}/youzi-branch-yangmei.webp`,
});

const editorialCopy = Object.freeze({
  "zh-TW": {
    hero: {
      title: "把每一餐，做成值得再來一次的日常。",
      description:
        "我們在新竹、竹北與桃園，經營有籽義麵、芝麻有籽與有好多籽。從門市現場出發，把餐點、服務與空間的每個細節做好。",
      primaryCta: "認識旗下品牌",
      secondaryCta: "查看公司資訊",
      mediaLabel: "旗下品牌實景與餐點",
      stats: [
        { value: "3", label: "個營運品牌" },
        { value: "5", label: "處品牌據點" },
        { value: "2", label: "個品牌官網" },
      ],
      imageAlts: {
        person: "有籽義麵門市與工作夥伴",
        pasta: "有籽義麵餐點與配菜",
        tonkatsu: "芝麻有籽日式豬排定食",
        brand: "芝麻有籽品牌識別",
      },
    },
    about: {
      title: "從門市開始，長成三個品牌。",
      lede: "這不是把三個名字排在一起，而是把每個品牌需要的資訊與現場經驗整理清楚。",
      body:
        "第一版網站先公開已確認的品牌、據點與聯絡方式；正式公司沿革、組織與營運數據，待資料確認後再補上，不用空泛口號取代事實。",
      facts: [
        { term: "營運中", description: "有籽義麵、芝麻有籽、有好多籽" },
        { term: "資料待補", description: "有好多籽官網、品牌影像與完整介紹" },
        { term: "服務區域", description: "新竹縣、新竹市、桃園市" },
      ],
    },
    brands: {
      title: "三個品牌，各自把一件事做好。",
      intro:
        "從義式湯麵、日式豬排，到已開始營運的有好多籽；每個品牌保留自己的味道，也共享對門市現場的重視。",
      brands: [
        {
          name: "有籽義麵 Yoozi Pasta",
          description: "把義大利麵放進一碗熱湯裡，從新竹出發的日常創意。",
          url: "https://yoozipasta.com",
          linkLabel: "前往品牌官網",
          logoAlt: "有籽義麵 Yoozi Pasta",
          imageAlt: "有籽義麵義式湯麵",
        },
        {
          name: "芝麻有籽",
          description: "以日式豬排為主角，從酥脆口感到定食配菜都不馬虎。",
          url: "https://zhimayouzi.com",
          linkLabel: "前往品牌官網",
          logoAlt: "芝麻有籽品牌識別",
          imageAlt: "芝麻有籽日式豬排",
        },
        {
          name: "有好多籽",
          status: "營運中・資料待補",
          description: "品牌已開始營運，最新發布內容可由官方 Facebook 查看；官網、品牌影像與完整介紹待取得確認資料後補上。",
          url: null,
          linkLabel: "品牌資料待補",
        },
      ],
    },
    locationUi: {
      title: "離日常更近一點",
      intro: "五處品牌據點分布於新竹與桃園；出發前請以品牌官網或門市電話確認最新營業資訊。",
      filterLabel: "依品牌篩選據點",
      filters: [
        { value: "all", label: "全部據點" },
        { value: "youzi-pasta", label: "有籽義麵" },
        { value: "zhimayouzi", label: "芝麻有籽" },
      ],
      resultsLabel: "顯示 {count} 處據點",
      mapLinkLabel: "在 Google 地圖開啟",
      kitchenImageAlt: "門市廚房備料環境",
      mapLabels: {
        aria: "以台灣真實縣市界線標示桃園市、新竹縣與新竹市據點區域",
        hsinchuCounty: "新竹縣",
        hsinchuCity: "新竹市",
        taoyuan: "桃園市",
        source: "縣市界線資料：內政部國土測繪中心（TWD97）",
      },
    },
    careers: {
      title: "一起把好吃，做得更久。",
      description: "我們需要願意把基本功做好，也願意在忙碌現場互相補位的夥伴。",
      cta: "了解招募資訊",
      note: "目前僅呈現職務方向；實際職缺、工作地點、薪資與應徵方式待正式公告。",
      imageAlts: {
        person: "有籽義麵門市工作夥伴",
        kitchen: "餐飲門市廚房工作環境",
        store: "芝麻有籽門市外觀",
      },
    },
    updates: {
      title: "品牌近況",
      items: [
        { brand: "有籽義麵", title: "品牌官網與分店資訊", status: "持續更新", url: "https://yoozipasta.com" },
        { brand: "芝麻有籽", title: "菜單、分店與最新消息", status: "持續更新", url: "https://zhimayouzi.com" },
        { brand: "有好多籽", title: "品牌已營運，完整資料待補", status: "營運中", url: null },
      ],
    },
    contact: {
      title: "合作、供應與場地提案",
      description:
        "總公司聯絡資訊將於公司資料確認後更新；品牌消費與門市問題，請先由各品牌官網或門市電話聯繫。",
    },
    labels: {
      home: "首頁",
      primaryNav: "主要導覽",
      language: "語言切換",
      legalNavLabel: "網站資料",
    },
  },
  en: {
    hero: {
      title: "Make every meal part of a day worth returning to.",
      description:
        "Across Hsinchu and Taoyuan, we operate Yoozi Pasta, Zhimayouzi, and Youhaoduozhi. We start with the practical details of food, service, and each restaurant space.",
      primaryCta: "Explore our brands",
      secondaryCta: "Company information",
      mediaLabel: "Restaurant and food photography from our brands",
      stats: [
        { value: "3", label: "Operating brands" },
        { value: "5", label: "Brand locations" },
        { value: "2", label: "Brand websites" },
      ],
      imageAlts: {
        person: "A Yoozi Pasta restaurant and team member",
        pasta: "A Yoozi Pasta meal with side dishes",
        tonkatsu: "A Zhimayouzi Japanese pork cutlet set",
        brand: "Zhimayouzi brand identity",
      },
    },
    about: {
      title: "From restaurant floors to three distinct brands.",
      lede: "This site is more than three names in one place. It makes each brand, location, and next point of contact easier to understand.",
      body:
        "The first release publishes only the brand, location, and contact facts currently available. Company history, organisation, and operating figures will be added when confirmed.",
      facts: [
        { term: "Operating", description: "Yoozi Pasta, Zhimayouzi, and Youhaoduozhi" },
        { term: "Details pending", description: "Youhaoduozhi website, imagery, and full profile" },
        { term: "Service area", description: "Hsinchu County, Hsinchu City, and Taoyuan" },
      ],
    },
    brands: {
      title: "Three brands, each focused on doing one thing well.",
      intro:
        "From soup pasta and Japanese tonkatsu to the operating Youhaoduozhi brand, each concept keeps its own flavour while staying close to the restaurant floor.",
      brands: [
        {
          name: "有籽義麵 Yoozi Pasta",
          description: "Pasta served in a warming bowl of soup—a practical idea that began in Hsinchu.",
          url: "https://yoozipasta.com",
          linkLabel: "Visit brand website",
          logoAlt: "Yoozi Pasta logo",
          imageAlt: "Yoozi Pasta soup pasta",
        },
        {
          name: "芝麻有籽 Zhimayouzi",
          description: "Japanese tonkatsu at the centre, with equal attention to crisp texture and every side dish.",
          url: "https://zhimayouzi.com",
          linkLabel: "Visit brand website",
          logoAlt: "Zhimayouzi brand identity",
          imageAlt: "Zhimayouzi Japanese tonkatsu",
        },
        {
          name: "有好多籽",
          status: "Operating · details pending",
          description: "The brand is operating, with current posts available on its official Facebook page. Its website, imagery, and full profile will be added after confirmation.",
          url: null,
          linkLabel: "Brand information pending",
        },
      ],
    },
    locationUi: {
      title: "A little closer to everyday life",
      intro: "Five supplied brand locations span Hsinchu and Taoyuan. Check the brand website or call before visiting.",
      filterLabel: "Filter locations by brand",
      filters: [
        { value: "all", label: "All locations" },
        { value: "youzi-pasta", label: "Yoozi Pasta" },
        { value: "zhimayouzi", label: "Zhimayouzi" },
      ],
      resultsLabel: "Showing {count} locations",
      mapLinkLabel: "Open in Google Maps",
      kitchenImageAlt: "Restaurant kitchen preparation area",
      mapLabels: {
        aria: "Taiwan county map marking the actual areas of Taoyuan, Hsinchu County, and Hsinchu City",
        hsinchuCounty: "Hsinchu County",
        hsinchuCity: "Hsinchu City",
        taoyuan: "Taoyuan",
        source: "County boundaries: NLSC, Ministry of the Interior (TWD97)",
      },
    },
    careers: {
      title: "Help us keep good food going.",
      description: "We value people who care about the basics and step in for one another during a busy service.",
      cta: "View career information",
      note: "These are role areas only. Confirmed openings, locations, pay, and application details are not yet available.",
      imageAlts: {
        person: "A Yoozi Pasta restaurant team member",
        kitchen: "A restaurant kitchen work area",
        store: "A Zhimayouzi storefront",
      },
    },
    updates: {
      title: "Brand updates",
      items: [
        { brand: "Yoozi Pasta", title: "Brand website and store information", status: "Ongoing", url: "https://yoozipasta.com" },
        { brand: "Zhimayouzi", title: "Menu, stores, and current notices", status: "Ongoing", url: "https://zhimayouzi.com" },
        { brand: "Youhaoduozhi", title: "Operating; full information pending", status: "Operating", url: null },
      ],
    },
    contact: {
      title: "Partnerships, suppliers, and property proposals",
      description:
        "Head-office contact details will be added when confirmed. For dining or store questions, use the relevant brand website or store telephone number.",
    },
    labels: {
      home: "Home",
      primaryNav: "Primary navigation",
      language: "Language selection",
      legalNavLabel: "Website information",
    },
  },
  ja: jaEditorial,
  ko: koEditorial,
  vi: viEditorial,
  id: idEditorial,
});

const htmlLangByLocale = Object.freeze({
  "zh-TW": "zh-Hant-TW",
  en: "en",
  ja: "ja",
  ko: "ko",
  vi: "vi",
  id: "id",
});

const operationTitleByLocale = Object.freeze({
  "zh-TW": "好吃不是一句口號，是每天照著做的流程。",
  en: "Good food is a daily process, not a slogan.",
  ja: "おいしさはスローガンではなく、毎日積み重ねるプロセスです。",
  ko: "맛은 구호가 아니라 매일 지켜 나가는 과정입니다.",
  vi: "Món ngon không chỉ là một khẩu hiệu, mà là quy trình được thực hiện mỗi ngày.",
  id: "Makanan lezat bukan sekadar slogan, melainkan hasil dari proses yang dijalankan setiap hari.",
});

function getCity(address, labels) {
  if (address.startsWith("新竹縣")) return labels.hsinchuCounty;
  if (address.startsWith("新竹市")) return labels.hsinchuCity;
  return labels.taoyuan;
}

const operatingLabelByLocale = Object.freeze({
  "zh-TW": "營運中",
  en: "Operating",
  ja: "営業中",
  ko: "운영 중",
  vi: "Đang hoạt động",
  id: "Beroperasi",
});

const mediaPendingLabelByLocale = Object.freeze({
  "zh-TW": "品牌影像待補",
  en: "Brand imagery pending",
  ja: "ブランド画像は追加予定です",
  ko: "브랜드 이미지 보완 예정",
  vi: "Hình ảnh thương hiệu đang chờ bổ sung",
  id: "Gambar merek menyusul",
});

const knownPageKeys = new Set(["about", "brands", "locations", "news", "careers", "contact", "privacy"]);

export default function App() {
  const [locale, setLocale] = useState(siteContent.defaultLocale);
  const location = useLocation();
  const t = siteContent.locales[locale];
  const copy = editorialCopy[locale];
  const route = routeContent[locale];
  const companyName = siteContent.company.displayName;

  const pageKey = location.pathname === "/"
    ? "home"
    : location.pathname.split("/").filter(Boolean)[0] || "home";
  const pageLabel = knownPageKeys.has(pageKey) ? route.nav[pageKey] : route.notFound.title;
  const documentTitle = location.pathname === "/"
    ? `${companyName}｜${route.home.heroTitle}`
    : `${pageLabel}｜${companyName}`;

  useEffect(() => {
    document.documentElement.lang = htmlLangByLocale[locale];
    const description = pageKey === "home"
      ? route.home.heroBody
      : route.pageIntro[pageKey]?.body ?? route.home.heroBody;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [locale, pageKey, route]);

  const operations = {
    title: operationTitleByLocale[locale],
    intro: t.operations.intro,
    steps: t.operations.steps,
    note: t.operations.note,
  };

  const locations = t.locations.items.map((location) => ({
    ...location,
    city: getCity(location.address, copy.locationUi.mapLabels),
    name: `${location.brandName}｜${location.name}`,
  }));

  const [yooziCopy, zhiCopy, youhaoduozhiCopy] = copy.brands.brands;
  const brands = [
    {
      ...yooziCopy,
      id: "youzi-pasta",
      status: operatingLabelByLocale[locale],
      image: media.yooziDish,
      logo: media.yooziLogo,
      website: yooziCopy.url,
      websiteLabel: yooziCopy.linkLabel,
      mediaLabel: copy.hero.mediaLabel,
      personAlt: copy.hero.imageAlts.person,
      socials: route.contact.socials.filter((social) => social.brandId === "youzi-pasta"),
    },
    {
      ...zhiCopy,
      id: "zhimayouzi",
      status: operatingLabelByLocale[locale],
      image: media.zhiDish,
      logo: media.zhiLogo,
      website: zhiCopy.url,
      websiteLabel: zhiCopy.linkLabel,
      socials: route.contact.socials.filter((social) => social.brandId === "zhimayouzi"),
    },
    {
      ...youhaoduozhiCopy,
      id: "youhaoduozhi",
      status: youhaoduozhiCopy.status || operatingLabelByLocale[locale],
      image: null,
      imageAlt: mediaPendingLabelByLocale[locale],
      logo: null,
      website: null,
      websiteLabel: youhaoduozhiCopy.linkLabel,
      mediaPendingLabel: mediaPendingLabelByLocale[locale],
      socials: route.contact.socials.filter((social) => social.brandId === "youhaoduozhi"),
    },
  ];

  const pageMedia = {
    ...media,
    kitchenAlt: copy.locationUi.kitchenImageAlt,
    zhiStoreAlt: copy.careers.imageAlts.store,
    branchYangmeiAlt: `${locations[2]?.name ?? ""}`,
    personAlt: copy.careers.imageAlts.person,
  };

  const nav = ["about", "brands", "locations", "news", "careers", "contact"].map((id) => ({
    id,
    label: route.nav[id],
    to: `/${id}`,
  }));

  return (
    <div className="site" data-locale={locale} id="top">
      <RouteEffects pathname={location.pathname} title={documentTitle} />
      <a className="skip-link" href="#main-content">{t.accessibility.skipToContent}</a>
      <Header
        companyName={companyName}
        labels={{
          ...copy.labels,
          home: route.nav.home,
          changeLanguage: t.accessibility.changeLanguage,
          openMenu: t.accessibility.openMenu,
          closeMenu: t.accessibility.closeMenu,
        }}
        locale={locale}
        localeOptions={siteContent.localeOptions}
        nav={nav}
        onLocaleChange={setLocale}
      />

      <main id="main-content">
        <Routes>
          <Route
            element={<HomePage brands={brands} locale={locale} media={pageMedia} newWindowLabel={t.accessibility.opensNewWindow} route={route} />}
            path="/"
          />
          <Route element={<AboutPage copy={copy} media={pageMedia} operations={operations} route={route} />} path="/about" />
          <Route element={<BrandsPage brands={brands} locale={locale} newWindowLabel={t.accessibility.opensNewWindow} route={route} />} path="/brands" />
          {brands.map((brand) => (
            <Route
              element={(
                <BrandDetailPage
                  brand={brand}
                  locationContent={copy.locationUi}
                  locations={locations.filter((item) => item.brandId === brand.id)}
                  newWindowLabel={t.accessibility.opensNewWindow}
                  route={route}
                />
              )}
              key={brand.id}
              path={`/brands/${brand.id}`}
            />
          ))}
          <Route
            element={<LocationsPage content={copy.locationUi} locations={locations} media={pageMedia} newWindowLabel={t.accessibility.opensNewWindow} route={route} />}
            path="/locations"
          />
          <Route element={<NewsPage media={pageMedia} newWindowLabel={t.accessibility.opensNewWindow} route={route} />} path="/news" />
          <Route element={<CareersPage careers={t.careers} media={pageMedia} route={route} />} path="/careers" />
          <Route element={<ContactPage companyName={companyName} newWindowLabel={t.accessibility.opensNewWindow} route={route} />} path="/contact" />
          <Route element={<PrivacyPage route={route} />} path="/privacy" />
          <Route element={<NotFoundPage route={route} />} path="*" />
        </Routes>
      </main>

      <SiteFooter
        companyName={companyName}
        locale={locale}
        newWindowLabel={t.accessibility.opensNewWindow}
        route={route}
      />
    </div>
  );
}
