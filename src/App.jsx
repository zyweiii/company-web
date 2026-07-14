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
  heroSecondary: `${assetBase}/zhi-tonkatsu-2-1800.jpg`,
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
  branchWenxinFull: `${assetBase}/youzi-branch-wenxin-full.jpg`,
  branchYangmeiFull: `${assetBase}/youzi-branch-yangmei-full.jpg`,
});

const editorialCopy = Object.freeze({
  "zh-TW": {
    hero: {
      title: "三個餐飲品牌，六處營運門市。",
      description:
        "有籽義麵、芝麻有籽與有好多籽目前在新竹與桃園營運；本網站彙整品牌官網、官方 Facebook 與已公開的門市聯絡資料。",
      primaryCta: "認識旗下品牌",
      secondaryCta: "查看公司資訊",
      mediaLabel: "旗下品牌實景與餐點",
      stats: [
        { value: "3", label: "個營運品牌" },
        { value: "6", label: "處營運門市" },
        { value: "2", label: "個品牌官網" },
      ],
      imageAlts: {
        person: "有籽義麵門市空間",
        pasta: "有籽義麵餐點與配菜",
        tonkatsu: "芝麻有籽日式豬排定食",
        brand: "芝麻有籽品牌識別",
      },
    },
    about: {
      title: "三個品牌，六處營運門市。",
      lede: "有籽義麵以義式湯麵為主，芝麻有籽提供日式豬排料理，有好多籽則於新豐營運。",
      body:
        "有籽義麵共有竹北文信、新竹長春與楊梅三店；芝麻有籽共有竹北與桃園兩店；有好多籽－新豐店官方 Facebook 顯示該店正在營運。據點頁列出其中五處已公開完整地址與電話的門市。",
      facts: [
        { term: "營運品牌", description: "有籽義麵、芝麻有籽、有好多籽" },
        { term: "營運門市", description: "共六處；五處已公開完整聯絡資料" },
        { term: "所在區域", description: "新竹縣、新竹市、桃園市" },
      ],
    },
    brands: {
      title: "義式湯麵、日式豬排與有好多籽。",
      intro:
        "有籽義麵與芝麻有籽設有品牌官網；有好多籽目前以官方 Facebook 發布品牌資訊。",
      brands: [
        {
          name: "有籽義麵 Yoozi Pasta",
          description: "以義式湯麵為主，結合義式風味與台灣湯食文化，另提供甜點、飲品與咖哩。",
          url: "https://yoozipasta.com",
          linkLabel: "前往品牌官網",
          logoAlt: "有籽義麵 Yoozi Pasta",
          imageAlt: "有籽義麵義式湯麵",
        },
        {
          name: "芝麻有籽",
          description: "提供現點現做的日式豬排料理，菜單包含季節限定、精選與基本套餐，也有單點與外帶便當。",
          url: "https://zhimayouzi.com",
          linkLabel: "前往品牌官網",
          logoAlt: "芝麻有籽品牌識別",
          imageAlt: "芝麻有籽日式豬排",
        },
        {
          name: "有好多籽",
          status: "營運中・官方 Facebook",
          description: "新豐店提供咖哩豬排、烏龍麵、韓式炸雞、沐吉麻糬燒與冰淇淋；官方 Facebook 標示為親子友善餐廳。",
          url: null,
          linkLabel: "查看官方 Facebook",
        },
      ],
    },
    locationUi: {
      title: "新竹與桃園的門市",
      intro: "此處列出五處已公開完整地址與電話的門市；有好多籽－新豐店請由官方 Facebook 查詢品牌公告。",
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
        source: "地圖資料來源與授權",
        sourceAgency: "內政部國土測繪中心",
        sourceDataset: "直轄市、縣市界線（TWD97經緯度）",
        sourceLicense: "政府資料開放授權條款第1版",
      },
    },
    careers: {
      title: "人才招募",
      description: "各品牌的實際職缺、工作地點與應徵方式，請由品牌官網或官方 Facebook 查詢最新公告。",
      cta: "查看官方管道",
      note: "本網站不刊登尚未由品牌公開的職缺內容。",
      imageAlts: {
        person: "有籽義麵門市空間",
        kitchen: "餐飲門市廚房工作環境",
        store: "芝麻有籽門市外觀",
      },
    },
    updates: {
      title: "品牌近況",
      items: [
        { brand: "有籽義麵", title: "品牌官網與分店資訊", status: "持續更新", url: "https://yoozipasta.com" },
        { brand: "芝麻有籽", title: "菜單、分店與最新消息", status: "持續更新", url: "https://zhimayouzi.com" },
        { brand: "有好多籽", title: "有好多籽－新豐店官方 Facebook", status: "營運中", url: "https://www.facebook.com/profile.php?id=61589190224345" },
      ],
    },
    contact: {
      title: "品牌與門市聯絡方式",
      description:
        "品牌菜單與公告請查看官方網站或 Facebook；門市問題可直接致電據點頁所列電話。",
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
      title: "Three restaurant brands and six operating locations.",
      description:
        "Yoozi Pasta, Zhimayouzi, and 有好多籽 operate across Hsinchu and Taoyuan. This site brings together their official websites, Facebook pages, and published store details.",
      primaryCta: "Explore our brands",
      secondaryCta: "Company information",
      mediaLabel: "Restaurant and food photography from our brands",
      stats: [
        { value: "3", label: "Operating brands" },
        { value: "6", label: "Operating locations" },
        { value: "2", label: "Brand websites" },
      ],
      imageAlts: {
        person: "A Yoozi Pasta restaurant interior",
        pasta: "A Yoozi Pasta meal with side dishes",
        tonkatsu: "A Zhimayouzi Japanese pork cutlet set",
        brand: "Zhimayouzi brand identity",
      },
    },
    about: {
      title: "Three brands and six operating locations.",
      lede: "Yoozi Pasta serves Italian-style soup pasta, Zhimayouzi serves Japanese tonkatsu, and 有好多籽－新豐店 operates in Xinfeng.",
      body:
        "Yoozi Pasta has three locations in Zhubei, Hsinchu City, and Yangmei. Zhimayouzi has locations in Zhubei and Taoyuan. The official 有好多籽－新豐店 Facebook page confirms that the Xinfeng restaurant is operating. The location directory lists the five stores with complete published addresses and phone numbers.",
      facts: [
        { term: "Brands", description: "Yoozi Pasta, Zhimayouzi, and 有好多籽" },
        { term: "Locations", description: "Six operating; five with complete published contact details" },
        { term: "Areas", description: "Hsinchu County, Hsinchu City, and Taoyuan" },
      ],
    },
    brands: {
      title: "Soup pasta, Japanese tonkatsu, and 有好多籽.",
      intro:
        "Yoozi Pasta and Zhimayouzi each have an official website. 有好多籽 currently publishes brand information through its official Facebook page.",
      brands: [
        {
          name: "有籽義麵 Yoozi Pasta",
          description: "Italian-style soup pasta combining Italian flavours with Taiwan's soup culture, alongside desserts, drinks, and curry.",
          url: "https://yoozipasta.com",
          linkLabel: "Visit brand website",
          logoAlt: "Yoozi Pasta logo",
          imageAlt: "Yoozi Pasta soup pasta",
        },
        {
          name: "芝麻有籽 Zhimayouzi",
          description: "Made-to-order Japanese tonkatsu with seasonal, selected, and standard sets, plus à la carte dishes and takeaway bentos.",
          url: "https://zhimayouzi.com",
          linkLabel: "Visit brand website",
          logoAlt: "Zhimayouzi brand identity",
          imageAlt: "Zhimayouzi Japanese tonkatsu",
        },
        {
          name: "有好多籽",
          status: "Operating · official Facebook",
          description: "The Xinfeng restaurant serves curry pork cutlet, udon, Korean fried chicken, 沐吉麻糬燒, and ice cream. Its official Facebook page identifies it as family-friendly.",
          url: null,
          linkLabel: "View official Facebook",
        },
      ],
    },
    locationUi: {
      title: "Locations in Hsinchu and Taoyuan",
      intro: "This directory lists five stores with complete published addresses and phone numbers. Check the official 有好多籽－新豐店 Facebook page for Xinfeng updates.",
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
        source: "Map data source and licence",
        sourceAgency: "National Land Surveying and Mapping Center, Ministry of the Interior",
        sourceDataset: "County and city boundaries (TWD97 geographic coordinates)",
        sourceLicense: "Open Government Data License, version 1.0",
      },
    },
    careers: {
      title: "Careers",
      description: "Check each brand's official website or Facebook page for published vacancies, work locations, and application instructions.",
      cta: "View official channels",
      note: "This website does not list roles that have not been officially published by a brand.",
      imageAlts: {
        person: "A Yoozi Pasta restaurant interior",
        kitchen: "A restaurant kitchen work area",
        store: "A Zhimayouzi storefront",
      },
    },
    updates: {
      title: "Brand updates",
      items: [
        { brand: "Yoozi Pasta", title: "Brand website and store information", status: "Ongoing", url: "https://yoozipasta.com" },
        { brand: "Zhimayouzi", title: "Menu, stores, and current notices", status: "Ongoing", url: "https://zhimayouzi.com" },
        { brand: "有好多籽", title: "Official Facebook for 有好多籽－新豐店", status: "Operating", url: "https://www.facebook.com/profile.php?id=61589190224345" },
      ],
    },
    contact: {
      title: "Brand and restaurant contacts",
      description:
        "Use the official brand websites or Facebook pages for menus and announcements. For restaurant questions, call the telephone number shown in the location directory.",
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
  "zh-TW": "官方 Facebook",
  en: "Official Facebook",
  ja: "公式Facebook",
  ko: "공식 Facebook",
  vi: "Facebook chính thức",
  id: "Facebook resmi",
});

const locationHoursByLocale = Object.freeze({
  "zh-TW": {
    "youzi-pasta": "每日 11:00–20:00",
    zhimayouzi: "平日 11:10–14:00、17:00–20:40；假日 11:10–15:00、17:00–20:30",
  },
  en: {
    "youzi-pasta": "Daily 11:00–20:00",
    zhimayouzi: "Weekdays 11:10–14:00, 17:00–20:40; weekends 11:10–15:00, 17:00–20:30",
  },
  ja: {
    "youzi-pasta": "毎日 11:00–20:00",
    zhimayouzi: "平日 11:10–14:00、17:00–20:40／休日 11:10–15:00、17:00–20:30",
  },
  ko: {
    "youzi-pasta": "매일 11:00–20:00",
    zhimayouzi: "평일 11:10–14:00, 17:00–20:40 / 주말·공휴일 11:10–15:00, 17:00–20:30",
  },
  vi: {
    "youzi-pasta": "Hằng ngày 11:00–20:00",
    zhimayouzi: "Ngày thường 11:10–14:00, 17:00–20:40; cuối tuần/ngày lễ 11:10–15:00, 17:00–20:30",
  },
  id: {
    "youzi-pasta": "Setiap hari 11.00–20.00",
    zhimayouzi: "Hari kerja 11.10–14.00, 17.00–20.40; akhir pekan/libur 11.10–15.00, 17.00–20.30",
  },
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

  const locations = t.locations.items.map((location) => ({
    ...location,
    city: getCity(location.address, copy.locationUi.mapLabels),
    hours: locationHoursByLocale[locale][location.brandId],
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
      imageAlt: `${youhaoduozhiCopy.name} ${mediaPendingLabelByLocale[locale]}`,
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
    branchWenxinAlt: `${locations[0]?.name ?? ""}`,
    branchYangmeiAlt: `${locations[2]?.name ?? ""}`,
    yooziDishAlt: copy.hero.imageAlts.pasta,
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
          <Route element={<AboutPage copy={copy} media={pageMedia} route={route} />} path="/about" />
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
          <Route element={<CareersPage media={pageMedia} newWindowLabel={t.accessibility.opensNewWindow} route={route} />} path="/careers" />
          <Route element={<ContactPage newWindowLabel={t.accessibility.opensNewWindow} route={route} />} path="/contact" />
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
