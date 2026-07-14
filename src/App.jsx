import { useEffect, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { BrandPortfolio } from "./components/BrandPortfolio";
import { ContactFooter } from "./components/ContactFooter";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { LocationsSection } from "./components/LocationsSection";
import { OperationsSection } from "./components/OperationsSection";
import { PeopleUpdatesSection } from "./components/PeopleUpdatesSection";
import { idEditorial } from "./data/locales/id";
import { jaEditorial } from "./data/locales/ja";
import { koEditorial } from "./data/locales/ko";
import { viEditorial } from "./data/locales/vi";
import { siteContent } from "./data/siteContent";

const assetBase = "/assets/brand-media";

const media = Object.freeze({
  hero: {
    person: `${assetBase}/youzi-hero-person-store.webp`,
    pasta: `${assetBase}/youzi-dish.webp`,
    tonkatsu: `${assetBase}/zhi-tonkatsu-1-1800.jpg`,
    zhiLogo: `${assetBase}/zhi-logo-horizontal.png`,
  },
  brands: {
    yooziLogo: `${assetBase}/youzi-logo.webp`,
    yooziDish: `${assetBase}/youzi-soup-pasta-2200.jpg`,
    zhiLogo: `${assetBase}/zhi-logo-horizontal.png`,
    zhiDish: `${assetBase}/zhi-tonkatsu-2-1800.jpg`,
  },
  locations: {
    kitchen: `${assetBase}/youzi-kitchen.webp`,
  },
  careers: {
    person: `${assetBase}/youzi-hero-person-store.webp`,
    kitchen: `${assetBase}/youzi-kitchen.webp`,
    store: `${assetBase}/zhi-store.jpeg`,
  },
});

const editorialCopy = Object.freeze({
  "zh-TW": {
    hero: {
      title: "把每一餐，做成值得再來一次的日常。",
      description:
        "我們在新竹、竹北與桃園，經營有籽義麵、芝麻有籽，並持續籌備有好多籽。從門市現場出發，把餐點、服務與空間的每個細節做好。",
      primaryCta: "認識旗下品牌",
      secondaryCta: "查看公司資訊",
      mediaLabel: "旗下品牌實景與餐點",
      stats: [
        { value: "2", label: "個營運品牌" },
        { value: "5", label: "處品牌據點" },
        { value: "1", label: "個籌備中品牌" },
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
        { term: "營運中", description: "有籽義麵、芝麻有籽" },
        { term: "籌備中", description: "有好多籽" },
        { term: "服務區域", description: "新竹縣、新竹市、桃園市" },
      ],
    },
    brands: {
      title: "三個品牌，各自把一件事做好。",
      intro:
        "從義式湯麵、日式豬排，到正在籌備的新品牌；每個品牌保留自己的味道，也共享對門市現場的重視。",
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
          status: "新品牌籌備中",
          description: "品牌定位、菜單、首間據點與開幕日期，確認後將於此公布。",
          url: null,
          linkLabel: "等待正式資訊",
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
        aria: "桃園、新竹縣與新竹市據點位置示意圖",
        hsinchuCounty: "新竹縣",
        hsinchuCity: "新竹市",
        taoyuan: "桃園市",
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
        { brand: "有好多籽", title: "籌備進度將於此公布", status: "籌備中", url: null },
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
        "Across Hsinchu and Taoyuan, we operate Yoozi Pasta and Zhimayouzi while preparing a third brand. We start with the practical details of food, service, and each restaurant space.",
      primaryCta: "Explore our brands",
      secondaryCta: "Company information",
      mediaLabel: "Restaurant and food photography from our brands",
      stats: [
        { value: "2", label: "Operating brands" },
        { value: "5", label: "Brand locations" },
        { value: "1", label: "Brand in development" },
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
        { term: "Operating", description: "Yoozi Pasta and Zhimayouzi" },
        { term: "In development", description: "Third brand" },
        { term: "Service area", description: "Hsinchu County, Hsinchu City, and Taoyuan" },
      ],
    },
    brands: {
      title: "Three brands, each focused on doing one thing well.",
      intro:
        "From soup pasta and Japanese tonkatsu to a brand still in development, each concept keeps its own flavour while staying close to the restaurant floor.",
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
          status: "New brand in development",
          description: "Its concept, menu, first location, and opening date will be published only when confirmed.",
          url: null,
          linkLabel: "Awaiting confirmed details",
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
        aria: "Location diagram for Taoyuan, Hsinchu County, and Hsinchu City",
        hsinchuCounty: "Hsinchu County",
        hsinchuCity: "Hsinchu City",
        taoyuan: "Taoyuan",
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
        { brand: "New brand", title: "Development updates will appear here", status: "In development", url: null },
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

export default function App() {
  const [locale, setLocale] = useState(siteContent.defaultLocale);
  const t = siteContent.locales[locale];
  const copy = editorialCopy[locale];

  useEffect(() => {
    document.documentElement.lang = htmlLangByLocale[locale];
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [locale, t.meta.description, t.meta.title]);

  const operations = {
    title: operationTitleByLocale[locale],
    steps: t.operations.steps,
    note: t.operations.note,
  };

  const locations = t.locations.items.map((location) => ({
    ...location,
    city: getCity(location.address, copy.locationUi.mapLabels),
    name: `${location.brandName}｜${location.name}`,
  }));

  const careers = {
    ...copy.careers,
    roles: t.careers.roles.map((role) => role.title),
  };

  const contact = {
    ...copy.contact,
    pendingDetails: t.contact.fields.map((field) => ({
      label: field.label,
      value: field.value ?? field.placeholder,
    })),
    brandLinks: t.contact.brandLinks.map((link) => ({ label: link.label, url: link.href })),
  };

  const footer = {
    backToTop: t.footer.backToTop,
    legalNavLabel: copy.labels.legalNavLabel,
    legalLinks: [
      { label: t.legal.privacyPolicy.label, href: t.legal.privacyPolicy.href },
      { label: t.legal.termsOfUse.label, href: t.legal.termsOfUse.href },
    ],
    registrationPlaceholder: `${t.legal.businessRegistrationNumber.label} · ${t.legal.headquartersAddress.label}`,
  };

  return (
    <div className="site" data-locale={locale}>
      <a className="skip-link" href="#main-content">{t.accessibility.skipToContent}</a>
      <Header
        companyName={siteContent.company.displayName}
        labels={{
          ...copy.labels,
          changeLanguage: t.accessibility.changeLanguage,
          openMenu: t.accessibility.openMenu,
          closeMenu: t.accessibility.closeMenu,
        }}
        locale={locale}
        localeOptions={siteContent.localeOptions}
        nav={t.nav}
        onLocaleChange={setLocale}
      />

      <main id="main-content">
        <HeroSection content={copy.hero} media={media.hero} />
        <AboutSection content={copy.about} />
        <BrandPortfolio content={copy.brands} media={media.brands} newWindowLabel={t.accessibility.opensNewWindow} />
        <OperationsSection content={operations} />
        <LocationsSection content={copy.locationUi} locations={locations} media={media.locations} newWindowLabel={t.accessibility.opensNewWindow} />
        <PeopleUpdatesSection careers={careers} media={media.careers} newWindowLabel={t.accessibility.opensNewWindow} updates={copy.updates} />
      </main>

      <ContactFooter
        companyName={siteContent.company.displayName}
        contact={contact}
        footer={footer}
        newWindowLabel={t.accessibility.opensNewWindow}
      />
    </div>
  );
}
