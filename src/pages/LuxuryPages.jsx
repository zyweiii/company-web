import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { BrandMark } from "../components/BrandMark";
import { RedesignMap } from "../components/RedesignMap";
import { menuProfiles, pageVisuals } from "../data/redesignContent";

function Arrow({ left = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={left ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  );
}

function TextLink({ children, external = false, to }) {
  const content = <>{children}<Arrow /></>;
  if (external) {
    return <a className="lux-link" href={to} rel="noreferrer" target="_blank">{content}</a>;
  }
  return <Link className="lux-link" to={to}>{content}</Link>;
}

const homeSlides = [
  {
    alt: "芝麻有籽日式豬排餐桌",
    altEn: "A Japanese tonkatsu table at Zhimayouzi",
    fallback: "/assets/brand-media/zhimayouzi-brand-showcase.jpg",
    height: 1256,
    mobilePosition: "53% 50%",
    position: "50% 52%",
    src: "/assets/brand-media/zhi-photography-1353.jpg",
    width: 1883,
  },
  {
    alt: "有籽義麵義式湯麵",
    altEn: "Italian-style soup pasta at Yoozi Pasta",
    fallback: "/assets/brand-media/youzi-soup-pasta-2200.jpg",
    height: 1240,
    mobilePosition: "44% 50%",
    position: "50% 50%",
    src: "/assets/brand-media/yoozi-photography-0438.jpg",
    width: 1837,
  },
  {
    alt: "芝麻有籽現炸豬排套餐",
    altEn: "A made-to-order tonkatsu set at Zhimayouzi",
    fallback: "/assets/brand-media/zhi-tonkatsu-2-1800.jpg",
    height: 1245,
    mobilePosition: "55% 50%",
    position: "50% 52%",
    src: "/assets/brand-media/zhi-photography-1400.jpg",
    width: 1867,
  },
  {
    alt: "有籽義麵雙人餐桌",
    altEn: "A table for two at Yoozi Pasta",
    fallback: "/assets/brand-media/youzi-shared-yellow-table.jpg",
    height: 1140,
    mobilePosition: "53% 50%",
    position: "50% 50%",
    src: "/assets/brand-media/yoozi-photography-0459.jpg",
    width: 1599,
  },
  {
    alt: "有籽義麵造型雞蛋糕與冰淇淋",
    altEn: "Character-shaped cakes and soft serve at Yoozi Pasta",
    fallback: "/assets/brand-media/youzi-dessert.jpg",
    height: 1207,
    mobilePosition: "57% 55%",
    position: "50% 58%",
    src: "/assets/brand-media/home-yoozi-dessert-0485.jpg",
    width: 1575,
  },
  {
    alt: "有籽義麵飲品",
    altEn: "Drinks at Yoozi Pasta",
    fallback: "/assets/brand-media/yoozi-photography-0511.jpg",
    height: 1200,
    mobilePosition: "52% 50%",
    position: "50% 50%",
    src: "/assets/brand-media/home-yoozi-drinks-0524.jpg",
    width: 1460,
  },
  {
    alt: "國宸餐飲精選料理",
    altEn: "A featured dish from Guochen Dining",
    fallback: "/assets/brand-media/zhi-crispy-set.jpg",
    height: 1263,
    mobilePosition: "61% 53%",
    position: "57% 52%",
    src: "/assets/brand-media/home-dish-0545.jpg",
    width: 1894,
  },
  {
    alt: "有籽義麵鮮蝦湯麵",
    altEn: "Shrimp soup pasta at Yoozi Pasta",
    fallback: "/assets/brand-media/youzi-soup-pasta-2200.jpg",
    height: 1188,
    mobilePosition: "43% 55%",
    position: "46% 57%",
    src: "/assets/brand-media/home-yoozi-soup-0653.jpg",
    width: 1691,
  },
  {
    alt: "芝麻有籽鍋燒烏龍套餐",
    altEn: "Hot udon set at Zhimayouzi",
    fallback: "/assets/brand-media/zhi-hot-pot.jpg",
    height: 1258,
    mobilePosition: "52% 54%",
    position: "50% 54%",
    src: "/assets/brand-media/home-zhi-udon-1361.jpg",
    width: 1886,
  },
  {
    alt: "芝麻有籽現炸豬排套餐",
    altEn: "Freshly fried tonkatsu set at Zhimayouzi",
    fallback: "/assets/brand-media/zhi-tonkatsu-2-1800.jpg",
    height: 1148,
    mobilePosition: "52% 53%",
    position: "50% 55%",
    src: "/assets/brand-media/home-zhi-tonkatsu-1416.jpg",
    width: 1432,
  },
];

const pageStrings = {
  "zh-TW": {
    about: {
      editorialBody1: "從食材挑選、現點製作，到每一次端盤與招呼，我們相信餐飲真正留下來的，是讓人想再回來的熟悉感。",
      editorialBody2: "因此每一個品牌保有自己的味道，同時共享國宸對品質、服務與安心用餐的要求。",
      editorialTitle: "不只端出一道料理，也把日常的心意端上桌。",
      imageAlt: "國宸餐飲旗下品牌的共享餐桌",
      leadBody: "國宸餐飲從不同的飲食文化出發，把真材實料、現點製作與舒服的用餐日常，放進每一個品牌。",
      leadTitle: "把每一餐，好好完成。",
    },
    allBrands: "全部品牌",
    backHome: "回到首頁",
    brandDescription: "品牌介紹",
    brandFeatures: "餐點特色",
    brandMenu: "官方菜單",
    brandRail: "旗下品牌",
    brandsIntro: "完整餐點與供應狀況，請以品牌官方菜單或最新公告為準。",
    brandsTitle: "旗下品牌",
    careers: {
      lead: "和我們一起，把每一餐做好。",
      liveJobs: "目前開放職缺",
      liveJobsAction: "前往 1111 查看全部職缺",
      liveJobsFrame: "家岑譽餐飲目前職缺",
      values: [
        ["彼此支持", "在清楚的分工裡互相補位，讓每位夥伴都能放心學習、穩定成長。"],
        ["用心成長", "從食材、料理到服務現場持續累積，把每天的小進步變成團隊的專業。"],
        ["做好味道", "尊重品牌的個性，也共同守住品質，讓客人每次回來都有熟悉的好味道。"],
      ],
    },
    carousel: "品牌餐點主視覺",
    carouselChoose: "選擇主視覺",
    carouselSlide: (index) => `顯示第 ${index} 張主視覺`,
    facebookFeedNote: "查看各品牌最新活動、餐點與門市公告。",
    facebookLatest: "最新動態",
    contact: {
      brandBody: "查看旗下品牌介紹與官方菜單入口。",
      brandTitle: "品牌與菜單",
      companyBody: "查看各門市職缺、工作內容與應徵資訊。",
      companyTitle: "人才招募",
      imageAlt: "芝麻有籽門市入口",
      pageTitle: "想找哪一個窗口？",
      storeBody: "訂位、營業時間與餐點問題，請直接聯絡門市。",
      storeTitle: "門市與訂位",
    },
    home: {
      allNews: "查看品牌最新動態",
      learnBrand: "了解品牌",
      newsTitle: "餐桌上的近況",
      newsIntro: "新菜、活動與門市公告，歡迎前往最新消息查看各品牌近況。",
      storyIntro: "從有湯的義麵、現炸的日式豬排，到一家人都能自在享用的日常餐桌。",
      storyTitle: "從今天想吃的味道開始",
    },
    locationsFilter: "品牌篩選",
    nextBrand: "下一個品牌",
    newsAction: "閱讀官方消息",
    newsIntro: "門市臨時營業調整與供應內容，請再以品牌官方最新貼文為準。",
    newsTitle: "最新消息",
    openMap: "開啟地圖",
    officialChannel: "前往品牌官方管道",
    previousBrand: "上一個品牌",
    privacy: [
      ["隱私與資料使用", "瀏覽本網站不需要註冊帳號，也不會要求您提供姓名、電話或付款資料。"],
      ["網站服務與安全", "為確保網站正常運作與安全，服務供應商可能記錄必要的基本連線資訊。"],
      ["第三方服務", "查看 Facebook 最新消息、地圖或招募資訊時，將使用相應平台的服務，並適用其隱私權政策。"],
      ["隱私權說明更新", "若網站功能或服務有所調整，我們會同步更新本說明。"],
    ],
    resultsCount: (count) => `共 ${count} 間門市`,
    storeCount: (count) => `${count} 間門市`,
    storeList: "門市一覽",
    mealDirection: "餐點方向",
  },
  en: {
    about: {
      editorialBody1: "From ingredient selection and made-to-order cooking to every plate and welcome, we believe the part of dining that lasts is the feeling that makes people want to return.",
      editorialBody2: "Each brand keeps its own character while sharing the same care for quality, service and a comfortable meal.",
      editorialTitle: "We serve more than a dish—we bring everyday care to the table.",
      imageAlt: "A shared table across the 國宸餐飲 restaurant brands",
      leadBody: "國宸餐飲 brings together different food cultures, honest ingredients, made-to-order cooking and comfortable everyday dining across every brand.",
      leadTitle: "Make every meal well.",
    },
    allBrands: "All brands",
    backHome: "Back to home",
    brandDescription: "Brand story",
    brandFeatures: "What we serve",
    brandMenu: "Official menu",
    brandRail: "Our brands",
    brandsIntro: "For the complete menu and current availability, check each brand’s official menu or latest notice.",
    brandsTitle: "Our brands",
    careers: {
      lead: "Make every meal well, together.",
      liveJobs: "Current openings",
      liveJobsAction: "View all openings on 1111",
      liveJobsFrame: "Current restaurant openings at 家岑譽餐飲",
      values: [
        ["Support each other", "Clear roles and helpful teamwork give every colleague room to learn and grow with confidence."],
        ["Keep growing", "We build our craft every day, from ingredients and cooking to the guest experience."],
        ["Protect the flavour", "We respect each brand’s character while holding a shared standard of quality."],
      ],
    },
    carousel: "Restaurant brand highlights",
    carouselChoose: "Choose a hero image",
    carouselSlide: (index) => `Show hero image ${index}`,
    facebookFeedNote: "See the latest events, dishes and restaurant announcements from each brand.",
    facebookLatest: "LATEST",
    contact: {
      brandBody: "Explore each restaurant brand and its official menu.",
      brandTitle: "Brands and menus",
      companyBody: "Explore restaurant openings, role details and application information.",
      companyTitle: "Careers",
      imageAlt: "The entrance to a Zhimayouzi restaurant",
      pageTitle: "How can we help?",
      storeBody: "For reservations, hours and meal questions, contact the restaurant directly.",
      storeTitle: "Restaurants and reservations",
    },
    home: {
      allNews: "View the latest brand updates",
      learnBrand: "Explore the brand",
      newsTitle: "What’s happening at our tables",
      newsIntro: "Discover new dishes, events and restaurant announcements from each brand.",
      storyIntro: "From soup pasta and made-to-order tonkatsu to an easy family meal.",
      storyTitle: "Start with the flavour you want today",
    },
    locationsFilter: "Filter by brand",
    nextBrand: "Next brand",
    newsAction: "Read the official update",
    newsIntro: "For temporary opening changes and current availability, check the brand’s latest official post.",
    newsTitle: "Latest updates",
    openMap: "Open map",
    officialChannel: "Visit the official brand channel",
    previousBrand: "Previous brand",
    privacy: [
      ["Privacy and data use", "You can browse this website without creating an account or providing your name, phone number or payment details."],
      ["Website service and security", "Service providers may record essential connection information to keep the website available and secure."],
      ["Third-party services", "When you view Facebook updates, maps or recruitment information, the relevant platform’s service and privacy policy apply."],
      ["Updates to this notice", "We will update this notice whenever the website’s features or services change."],
    ],
    resultsCount: (count) => `${count} locations`,
    storeCount: (count) => `${count} locations`,
    storeList: "Locations",
    mealDirection: "Menu highlights",
  },
};

const englishCategoryLabels = {
  "a-la-carte-takeaway": "À la carte and takeaway",
  classic: "Classic sets",
  curry: "Curry",
  "curry-tonkatsu-udon": "Curry tonkatsu and udon",
  "desserts-drinks": "Desserts and drinks",
  "korean-fried-chicken": "Korean fried chicken",
  "mochi-ice-cream": "Mochi treats and ice cream",
  seasonal: "Seasonal selections",
  selected: "Selected sets",
  "soup-pasta": "Soup pasta",
};

const englishAreaLabels = {
  "youhaoduozhi-xinfeng": "Hsinchu County · Xinfeng",
  "youzi-changchun": "Hsinchu City · East District",
  "youzi-wenxin": "Hsinchu County · Zhubei",
  "youzi-yangmei": "Taoyuan · Yangmei",
  "zhimayouzi-taoyuan": "Taoyuan · Taoyuan District",
  "zhimayouzi-zhubei": "Hsinchu County · Zhubei",
};

function getPageStrings(locale) {
  return pageStrings[locale] ?? pageStrings["zh-TW"];
}

function HomeCarousel({ locale, strings }) {
  const [active, setActive] = useState(0);
  const pointerStartRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % homeSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const nextSlide = homeSlides[(active + 1) % homeSlides.length];
    const nextImage = new Image();
    nextImage.src = nextSlide.src;
  }, [active]);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("button, a")) return;

    pointerStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const clearPointerStart = (event) => {
    pointerStartRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerUp = (event) => {
    const start = pointerStartRef.current;
    clearPointerStart(event);
    if (!start || start.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    setActive((value) => (
      deltaX < 0
        ? (value + 1) % homeSlides.length
        : (value - 1 + homeSlides.length) % homeSlides.length
    ));
  };

  return (
    <section
      aria-label={strings.carousel}
      className="lux-home-hero"
      onPointerCancel={clearPointerStart}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="lux-home-hero__slides">
        {homeSlides.map((slide, index) => (
          <img
            alt={index === active ? (locale === "en" ? slide.altEn : slide.alt) : ""}
            aria-hidden={index === active ? undefined : "true"}
            className={index === active ? "is-active" : ""}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
            height={slide.height}
            key={slide.src}
            loading={index === 0 ? "eager" : "lazy"}
            onError={(event) => {
              if (event.currentTarget.src.endsWith(slide.fallback)) return;
              event.currentTarget.src = slide.fallback;
            }}
            sizes="100vw"
            src={slide.src}
            style={{ "--slide-mobile-position": slide.mobilePosition, "--slide-position": slide.position }}
            width={slide.width}
          />
        ))}
      </div>
      <div aria-label={strings.carouselChoose} className="lux-carousel-dots" role="group">
        {homeSlides.map((slide, index) => (
          <button aria-label={strings.carouselSlide(index + 1)} aria-pressed={active === index} key={slide.src} onClick={() => setActive(index)} type="button" />
        ))}
      </div>
    </section>
  );
}

function BrandRailItem({ brand, duplicate = false, isCompany = false }) {
  if (isCompany) {
    return (
      <div className="lux-brand-tile lux-brand-tile--company">
        <img alt={duplicate ? "" : "國宸餐飲"} src="/assets/brand-media/guochen-logo-mark.png" />
        <span>國宸餐飲</span>
      </div>
    );
  }

  const className = `lux-brand-tile lux-brand-tile--${brand.id}`;
  const logo = <img alt={duplicate ? "" : brand.name} src={brand.media.logo} />;

  return brand.website ? (
    <a className={className} href={brand.website} rel="noreferrer" tabIndex={duplicate ? -1 : undefined} target="_blank">
      {logo}
    </a>
  ) : (
    <Link className={className} tabIndex={duplicate ? -1 : undefined} to={`/brands/${brand.id}`}>
      {logo}
    </Link>
  );
}

function BrandRail({ brands, strings }) {
  const brandMap = new Map(brands.map((brand) => [brand.id, brand]));
  const sequence = [
    { id: "company-1", isCompany: true },
    { id: "youzi-pasta", brand: brandMap.get("youzi-pasta") },
    { id: "company-2", isCompany: true },
    { id: "zhimayouzi", brand: brandMap.get("zhimayouzi") },
    { id: "company-3", isCompany: true },
    { id: "youhaoduozhi", brand: brandMap.get("youhaoduozhi") },
    { id: "company-4", isCompany: true },
  ];

  return (
    <section aria-label={strings.brandRail} className="lux-brand-rail">
      <div className="lux-brand-marquee__track">
        {[0, 1].map((copyIndex) => (
          <div aria-hidden={copyIndex === 1 ? "true" : undefined} className="lux-brand-marquee__group" key={copyIndex}>
            {sequence.map((item) => (
              <BrandRailItem
                brand={item.brand}
                duplicate={copyIndex === 1}
                isCompany={item.isCompany}
                key={`${copyIndex}-${item.id}`}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ children, intro = null }) {
  return (
    <header className="lux-section-title">
      <h2>{children}</h2>
      {intro ? <p>{intro}</p> : null}
    </header>
  );
}

function getFacebookPluginUrl(pageUrl) {
  const params = new URLSearchParams({
    adapt_container_width: "true",
    height: "650",
    hide_cover: "false",
    href: pageUrl,
    show_facepile: "false",
    small_header: "true",
    tabs: "timeline",
    width: "500",
  });
  return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
}

function getFacebookFeeds(brands, locations) {
  return brands.flatMap((brand) => {
    const facebookLinks = brand.socialLinks.filter((link) => link.platform === "facebook");
    return facebookLinks.map((link) => {
      const linkedLocations = locations.filter((location) => location.facebook === link.url);
      const label = facebookLinks.length > 1 && linkedLocations.length === 1
        ? linkedLocations[0].displayName
        : brand.name;
      return {
        id: `${brand.id}-${link.id}`,
        label,
        pluginUrl: getFacebookPluginUrl(link.url),
        url: link.url,
      };
    });
  });
}

function FacebookLiveFeeds({ brands, locations, officialFacebookLabel, strings }) {
  const feeds = getFacebookFeeds(brands, locations);
  return (
    <section className="lux-facebook-feeds lux-container lux-page-section" id="official-updates">
      <SectionTitle intro={strings.facebookFeedNote}>{strings.newsTitle}</SectionTitle>
      <div aria-label={strings.newsTitle} className="lux-facebook-feeds__grid">
        {feeds.map((feed) => (
          <article className="lux-facebook-card" key={feed.id}>
            <header>
              <div><span>FACEBOOK</span><h2>{feed.label}</h2></div>
              <i aria-hidden="true">{strings.facebookLatest}</i>
            </header>
            <iframe
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src={feed.pluginUrl}
              title={`${officialFacebookLabel}：${feed.label}`}
            />
            <TextLink external to={feed.url}>{officialFacebookLabel}</TextLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HomePage({ content }) {
  const { brands, locale } = content;
  const strings = getPageStrings(locale);
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="lux-home-opening">
        <HomeCarousel locale={locale} strings={strings} />
        <BrandRail brands={brands} strings={strings} />
      </div>
      <section className="lux-home-story lux-container">
        <SectionTitle intro={strings.home.storyIntro}>{strings.home.storyTitle}</SectionTitle>
        <div className="lux-home-story__grid">
          {brands.map((brand) => (
            <Link className="lux-home-story__item" key={brand.id} to={`/brands/${brand.id}`}>
              <figure><img alt={brand.mediaAlt} loading="lazy" src={brand.media.feature ?? brand.media.hero} /></figure>
              <div><span>{brand.category}</span><h3>{brand.name}</h3><p>{brand.summary}</p><b>{strings.home.learnBrand} <Arrow /></b></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="lux-home-news lux-container">
        <SectionTitle intro={strings.home.newsIntro}>{strings.home.newsTitle}</SectionTitle>
        <TextLink to="/news">{strings.home.allNews}</TextLink>
      </section>
    </main>
  );
}

function PageHero({ background, body, eyebrow, label, number, title, variant }) {
  return (
    <section
      className={`lux-page-hero lux-page-hero--${variant}`}
      style={{ "--hero-mobile-position": background.mobilePosition ?? background.position, "--hero-position": background.position }}
    >
      <div className="lux-page-hero__media">
        <img alt={background.alt} fetchPriority="high" src={background.src} />
      </div>
      <div className="lux-page-hero__panel">
        <p className="lux-page-hero__label">{label}</p>
        <h1>{title}</h1>
        <small>{eyebrow}</small>
        {body ? <span>{body}</span> : null}
      </div>
      {number ? <div aria-hidden="true" className="lux-page-hero__number">{number}</div> : null}
    </section>
  );
}

export function AboutPage({ content }) {
  const { brands, copy, locale, metrics } = content;
  const strings = getPageStrings(locale);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.about} body={copy.pages.about.body} eyebrow={copy.pages.about.eyebrow} label="ABOUT US" title={copy.pages.about.title} variant="about" />
      <section className="lux-about lux-container lux-page-section">
        <div className="lux-about__lead">
          <SectionTitle>{strings.about.leadTitle}</SectionTitle>
          <p>{strings.about.leadBody}</p>
        </div>
        <div className="lux-about__editorial">
          <figure><img alt={strings.about.imageAlt} loading="lazy" src="/assets/brand-media/youzi-menu-spread.jpg" /></figure>
          <div>
            <p>OUR TABLE</p>
            <h2>{strings.about.editorialTitle}</h2>
            <span>{strings.about.editorialBody1}</span>
            <span>{strings.about.editorialBody2}</span>
          </div>
        </div>
        <dl className="lux-metrics">
          <div><dt>{metrics.brandCount}</dt><dd>{copy.metricLabels.brands}</dd></div>
          <div><dt>{metrics.locationCount}</dt><dd>{copy.metricLabels.locations}</dd></div>
          <div><dt>{metrics.regionCount}</dt><dd>{copy.metricLabels.regions}</dd></div>
        </dl>
        <div className="lux-about__brands">
          {brands.map((brand, index) => (
            <article key={brand.id}>
              <span>0{index + 1}</span><p>{brand.category}</p><h3>{brand.name}</h3><p>{brand.description}</p>
              <TextLink to={`/brands/${brand.id}`}>{strings.home.learnBrand}</TextLink>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function BrandCatalogCard({ brand, index, locale, locations, profile, strings }) {
  const officialUrl = brand.menuUrl ?? brand.website ?? brand.socialLinks[0]?.url;
  return (
    <article className={`lux-brand-card lux-brand-card--${index + 1}`}>
      <Link className="lux-brand-card__media" to={`/brands/${brand.id}`}>
        <img alt={profile.image.alt} loading="lazy" src={profile.image.src} />
      </Link>
      <div className="lux-brand-card__content">
        <p>{brand.category}</p>
        <img alt={brand.name} className="lux-brand-card__logo" src={brand.media.logo} />
        <h2>{brand.name}</h2>
        <span>{locale === "en" ? brand.description : profile.lead}</span>
        <small>{strings.storeCount(locations.filter((item) => item.brandId === brand.id).length)}</small>
        <div className="lux-action-row">
          <TextLink to={`/brands/${brand.id}`}>{strings.brandDescription}</TextLink>
          <TextLink external to={officialUrl}>{strings.brandMenu}</TextLink>
        </div>
      </div>
    </article>
  );
}

export function BrandsPage({ content }) {
  const { brands, copy, locale, locations } = content;
  const strings = getPageStrings(locale);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.brands} body={copy.pages.brands.body} eyebrow={copy.pages.brands.eyebrow} label="OUR BRANDS" number="02" title={copy.pages.brands.title} variant="brands" />
      <section className="lux-brand-index lux-page-section">
        <SectionTitle intro={strings.brandsIntro}>{strings.brandsTitle}</SectionTitle>
        <div className="lux-brand-catalog">
          {brands.map((brand, index) => (
            <BrandCatalogCard brand={brand} index={index} key={brand.id} locale={locale} locations={locations} profile={menuProfiles.find((item) => item.brandId === brand.id)} strings={strings} />
          ))}
        </div>
      </section>
    </main>
  );
}

export function BrandDetailPage({ content }) {
  const { brandId } = useParams();
  const { brands, locale, locations } = content;
  const strings = getPageStrings(locale);
  const brand = brands.find((item) => item.id === brandId);
  if (!brand) return <NotFoundPage content={content} />;
  const profile = menuProfiles.find((item) => item.brandId === brand.id);
  const stores = locations.filter((item) => item.brandId === brand.id);
  const officialUrl = brand.menuUrl ?? brand.website ?? brand.socialLinks[0]?.url;
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={{ alt: brand.mediaAlt, position: "50% 52%", src: brand.media.hero }} body={brand.summary} eyebrow={brand.category} label="BRAND STORY" number="B" title={brand.name} variant="detail" />
      <section className="lux-brand-detail lux-container lux-page-section">
        <div className="lux-brand-detail__intro">
          <img alt={brand.name} src={brand.media.logo} />
          <div><SectionTitle>{strings.brandFeatures}</SectionTitle><p>{brand.description}</p><TextLink external to={officialUrl}>{strings.officialChannel}</TextLink></div>
        </div>
        <div className="lux-brand-gallery">
          {profile.images.map((image) => <figure key={image.src}><img alt={image.alt} loading="lazy" src={image.src} /></figure>)}
        </div>
        <div className="lux-brand-detail__bottom">
          <div><h2>{strings.mealDirection}</h2><ul>{profile.categories.map((item) => <li key={item.id}>{locale === "en" ? (englishCategoryLabels[item.id] ?? item.title) : item.title}</li>)}</ul></div>
          <div><h2>{strings.storeList}</h2>{stores.map((store) => <Link key={store.id} to={`/locations#${store.id}`}><span>{store.displayName}</span><Arrow /></Link>)}</div>
        </div>
      </section>
    </main>
  );
}

function LocationRow({ copy, locale, location, strings }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  return (
    <article className="lux-location-row" id={location.id}>
      <div><span>{locale === "en" ? englishAreaLabels[location.id] : `${location.city}・${location.district}`}</span><h3>{location.displayName}</h3></div>
      <dl>
        <div><dt>{copy.ui.address}</dt><dd>{location.address}</dd></div>
        <div><dt>{copy.ui.phone}</dt><dd><a href={location.phoneHref}>{location.phone}</a></dd></div>
        <div><dt>{copy.ui.hours}</dt><dd>{location.formattedHours.map((line) => <span key={line}>{line}</span>)}</dd></div>
      </dl>
      <a className="lux-location-row__map" href={mapUrl} rel="noreferrer" target="_blank">{strings.openMap} <Arrow /></a>
    </article>
  );
}

export function LocationsPage({ content }) {
  const { brands, copy, locale, locations } = content;
  const strings = getPageStrings(locale);
  const [active, setActive] = useState("all");
  const filtered = useMemo(() => active === "all" ? locations : locations.filter((item) => item.brandId === active), [active, locations]);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.locations} body={copy.pages.locations.body} eyebrow={copy.pages.locations.eyebrow} label="LOCATIONS" number="04" title={copy.pages.locations.title} variant="locations" />
      <section className="lux-locations lux-container lux-page-section">
        <div aria-label={strings.locationsFilter} className="lux-filter" role="group">
          <button aria-pressed={active === "all"} onClick={() => setActive("all")} type="button">{strings.allBrands}</button>
          {brands.map((brand) => <button aria-pressed={active === brand.id} key={brand.id} onClick={() => setActive(brand.id)} type="button">{brand.name}</button>)}
        </div>
        <div className="lux-locations__layout">
          <div className="lux-locations__map"><RedesignMap activeBrand={active} brands={brands} locale={locale} locations={locations} /></div>
          <div className="lux-locations__list"><p className="lux-results-count">{strings.resultsCount(filtered.length)}</p>{filtered.map((item) => <LocationRow copy={copy} key={item.id} locale={locale} location={item} strings={strings} />)}</div>
        </div>
      </section>
    </main>
  );
}

export function NewsPage({ content }) {
  const { brands, copy, locale, locations } = content;
  const strings = getPageStrings(locale);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.news} body={copy.pages.news.body} eyebrow={copy.pages.news.eyebrow} label="NEWS" number="03" title={copy.pages.news.title} variant="news" />
      <FacebookLiveFeeds
        brands={brands}
        locations={locations}
        officialFacebookLabel={copy.ui.officialFacebook}
        strings={strings}
      />
    </main>
  );
}

export function CareersPage({ content }) {
  const { copy, locale, recruitmentSources, updates } = content;
  const strings = getPageStrings(locale);
  const recruitment = updates.find((item) => item.type === "recruitment");
  const live = recruitmentSources.find((item) => item.embedUrl);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.careers} body={copy.pages.careers.body} eyebrow={copy.pages.careers.eyebrow} label="CAREERS" number="05" title={copy.pages.careers.title} variant="careers" />
      <section className="lux-careers lux-container lux-page-section">
        <div className="lux-careers__lead"><SectionTitle>{strings.careers.lead}</SectionTitle><p>{recruitment.summary}</p></div>
        <div className="lux-career-values">
          {strings.careers.values.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{body}</p></article>)}
        </div>
        <div className="lux-career-platforms">
          {recruitmentSources.map((source) => (
            <a href={source.url} key={source.id} rel="noreferrer" target="_blank"><span>{source.platform}</span><strong>{source.employer}</strong><Arrow /></a>
          ))}
        </div>
        {live ? <div className="lux-career-frame"><div><h2>{strings.careers.liveJobs}</h2><TextLink external to={live.url}>{strings.careers.liveJobsAction}</TextLink></div><iframe loading="lazy" referrerPolicy="strict-origin-when-cross-origin" src={live.embedUrl} title={strings.careers.liveJobsFrame} /></div> : null}
      </section>
    </main>
  );
}

export function ContactPage({ content }) {
  const { copy, locale } = content;
  const strings = getPageStrings(locale);
  const contact = strings.contact;

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="lux-contact-hero">
        <figure className="lux-contact-hero__media">
          <img alt={contact.imageAlt} fetchPriority="high" height="1572" src="/assets/brand-media/zhi-store.jpeg" width="1180" />
        </figure>
        <div className="lux-contact-hero__copy">
          <p className="lux-contact-hero__label">CONTACT</p>
          <h1>{contact.pageTitle}</h1>
          <span>{copy.pages.contact.body}</span>
          <div className="lux-contact-hero__routes">
            <Link to="/locations">
              <em>01</em>
              <span><strong>{contact.storeTitle}</strong><small>{contact.storeBody}</small></span>
              <Arrow />
            </Link>
            <Link to="/brands">
              <em>02</em>
              <span><strong>{contact.brandTitle}</strong><small>{contact.brandBody}</small></span>
              <Arrow />
            </Link>
            <Link to="/careers">
              <em>03</em>
              <span><strong>{contact.companyTitle}</strong><small>{contact.companyBody}</small></span>
              <Arrow />
            </Link>
          </div>
        </div>
        <span aria-hidden="true" className="lux-contact-hero__number">06</span>
      </section>
    </main>
  );
}

export function PrivacyPage({ content }) {
  const { copy, locale } = content;
  const strings = getPageStrings(locale);
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="lux-plain-hero"><BrandMark /><p>{copy.pages.privacy.eyebrow}</p><h1>{copy.pages.privacy.title}</h1></section>
      <article className="lux-legal lux-container lux-page-section">
        {strings.privacy.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <TextLink to="/">{strings.backHome}</TextLink>
      </article>
    </main>
  );
}

export function NotFoundPage({ content }) {
  const { copy, locale } = content;
  const strings = getPageStrings(locale);
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="lux-plain-hero lux-plain-hero--404"><BrandMark /><p>404</p><h1>{copy.pages.notFound.title}</h1><span>{copy.pages.notFound.body}</span><TextLink to="/">{strings.backHome}</TextLink></section>
    </main>
  );
}
