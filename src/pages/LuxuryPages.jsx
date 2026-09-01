import { useEffect, useMemo, useState } from "react";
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

function TextLink({ children, external = false, to }) {
  const content = <>{children}<Arrow /></>;
  if (external) {
    return <a className="lux-link" href={to} rel="noreferrer" target="_blank">{content}</a>;
  }
  return <Link className="lux-link" to={to}>{content}</Link>;
}

function UtilityRail() {
  return (
    <nav aria-label="快速入口" className="lux-utility-rail">
      <Link to="/locations"><PinIcon /><span>找門市</span></Link>
      <Link to="/brands"><MenuBookIcon /><span>品牌菜單</span></Link>
      <Link to="/news"><NewsIcon /><span>最新消息</span></Link>
    </nav>
  );
}

const homeSlides = [
  { alt: "芝麻有籽日式豬排餐桌", src: "/assets/brand-media/zhimayouzi-brand-showcase.jpg", position: "50% 52%" },
  { alt: "有籽義麵多道餐點", src: "/assets/brand-media/youzi-shared-yellow-table.jpg", position: "50% 52%" },
  { alt: "有好多籽麵食餐點", src: "/assets/brand-media/youhaoduozhi-noodle-dish.jpg", position: "50% 54%" },
  { alt: "芝麻有籽共享餐桌", src: "/assets/brand-media/zhi-shared-table.jpg", position: "50% 50%" },
  { alt: "有籽義麵義式湯麵", src: "/assets/brand-media/youzi-soup-pasta-2200.jpg", position: "50% 48%" },
  { alt: "芝麻有籽咖哩豬排套餐", src: "/assets/brand-media/zhi-curry-set.jpg", position: "50% 50%" },
  { alt: "有籽義麵餐點集錦", src: "/assets/brand-media/youzi-menu-spread.jpg", position: "50% 50%" },
  { alt: "芝麻有籽鍋物", src: "/assets/brand-media/zhi-hot-pot.jpg", position: "50% 50%" },
  { alt: "有籽義麵甜點", src: "/assets/brand-media/youzi-dessert.jpg", position: "50% 50%" },
];

function HomeCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % homeSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section aria-label="品牌餐點主視覺" className="lux-home-hero">
      <div className="lux-home-hero__slides">
        {homeSlides.map((slide, index) => (
          <img
            alt={index === active ? slide.alt : ""}
            aria-hidden={index === active ? undefined : "true"}
            className={index === active ? "is-active" : ""}
            fetchPriority={index === 0 ? "high" : "auto"}
            key={slide.src}
            loading={index === 0 ? "eager" : "lazy"}
            src={slide.src}
            style={{ objectPosition: slide.position }}
          />
        ))}
      </div>
      <div aria-label="選擇主視覺" className="lux-carousel-dots" role="group">
        {homeSlides.map((slide, index) => (
          <button aria-label={`顯示第 ${index + 1} 張主視覺`} aria-pressed={active === index} key={slide.src} onClick={() => setActive(index)} type="button" />
        ))}
      </div>
      <UtilityRail />
    </section>
  );
}

function BrandRail({ brands }) {
  return (
    <section aria-label="旗下品牌" className="lux-brand-rail">
      <button aria-label="上一組品牌" className="lux-rail-arrow lux-rail-arrow--left" type="button"><Arrow left /></button>
      <div className="lux-brand-rail__track">
        {brands.map((brand) => {
          const className = `lux-brand-tile lux-brand-tile--${brand.id}`;
          const logo = <img alt={brand.name} src={brand.media.logo} />;

          return brand.website ? (
            <a className={className} href={brand.website} key={brand.id} rel="noreferrer" target="_blank">
              {logo}
            </a>
          ) : (
            <Link className={className} key={brand.id} to={`/brands/${brand.id}`}>
              {logo}
            </Link>
          );
        })}
      </div>
      <button aria-label="下一組品牌" className="lux-rail-arrow lux-rail-arrow--right" type="button"><Arrow /></button>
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

function NewsRows({ limit, updates }) {
  const shown = typeof limit === "number" ? updates.slice(0, limit) : updates;
  return (
    <div className="lux-news-rows">
      {shown.map((update) => (
        <a className="lux-news-row" href={update.source.url} key={update.id} rel="noreferrer" target="_blank">
          <time dateTime={update.date}>{update.displayDate}</time>
          <span className="lux-news-row__category">{update.category}</span>
          <strong>{update.title}</strong>
          <Arrow />
        </a>
      ))}
    </div>
  );
}

export function HomePage({ content }) {
  const { brands, updates } = content;
  return (
    <main id="main-content" tabIndex={-1}>
      <HomeCarousel />
      <BrandRail brands={brands} />
      <section className="lux-home-story lux-container">
        <SectionTitle intro="從有湯的義麵、現炸的日式豬排，到一家人都能自在享用的日常餐桌。">從今天想吃的味道開始</SectionTitle>
        <div className="lux-home-story__grid">
          {brands.map((brand) => (
            <Link className="lux-home-story__item" key={brand.id} to={`/brands/${brand.id}`}>
              <figure><img alt={brand.mediaAlt} loading="lazy" src={brand.media.feature ?? brand.media.hero} /></figure>
              <div><span>{brand.category}</span><h3>{brand.name}</h3><p>{brand.summary}</p><b>了解品牌 <Arrow /></b></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="lux-home-news lux-container">
        <SectionTitle>餐桌上的近況</SectionTitle>
        <NewsRows limit={3} updates={updates} />
        <TextLink to="/news">查看全部消息</TextLink>
      </section>
    </main>
  );
}

function PageHero({ background, body, eyebrow, label, title }) {
  return (
    <section className="lux-page-hero">
      <img alt={background.alt} fetchPriority="high" src={background.src} style={{ objectPosition: background.position }} />
      <div className="lux-page-hero__panel">
        <p className="lux-page-hero__label">{label}</p>
        <h1>{title}</h1>
        <small>{eyebrow}</small>
        {body ? <span>{body}</span> : null}
      </div>
    </section>
  );
}

export function AboutPage({ content }) {
  const { brands, copy, metrics } = content;
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.about} body={copy.pages.about.body} eyebrow={copy.pages.about.eyebrow} label="ABOUT US" title={copy.pages.about.title} />
      <section className="lux-about lux-container lux-page-section">
        <div className="lux-about__lead">
          <SectionTitle>把每一餐，好好完成。</SectionTitle>
          <p>國宸餐飲從不同的飲食文化出發，把真材實料、現點製作與舒服的用餐日常，放進每一個品牌。</p>
        </div>
        <div className="lux-about__editorial">
          <figure><img alt="國宸餐飲旗下品牌的共享餐桌" loading="lazy" src="/assets/brand-media/youzi-menu-spread.jpg" /></figure>
          <div>
            <p>OUR TABLE</p>
            <h2>不只端出一道料理，也把日常的心意端上桌。</h2>
            <span>從食材挑選、現點製作，到每一次端盤與招呼，我們相信餐飲真正留下來的，是讓人想再回來的熟悉感。</span>
            <span>因此每一個品牌保有自己的味道，同時共享國宸對品質、服務與安心用餐的要求。</span>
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
              <TextLink to={`/brands/${brand.id}`}>了解品牌</TextLink>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function BrandCatalogCard({ brand, index, locations, profile }) {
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
        <span>{profile.lead}</span>
        <small>{locations.filter((item) => item.brandId === brand.id).length} 間門市</small>
        <div className="lux-action-row">
          <TextLink to={`/brands/${brand.id}`}>品牌介紹</TextLink>
          <TextLink external to={officialUrl}>官方菜單</TextLink>
        </div>
      </div>
    </article>
  );
}

export function BrandsPage({ content }) {
  const { brands, copy, locations } = content;
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.brands} body={copy.pages.brands.body} eyebrow={copy.pages.brands.eyebrow} label="OUR BRANDS" title={copy.pages.brands.title} />
      <section className="lux-brand-index lux-page-section">
        <SectionTitle intro="完整餐點與供應狀況，請以品牌官方菜單或最新公告為準。">旗下品牌</SectionTitle>
        <div className="lux-brand-catalog">
          {brands.map((brand, index) => (
            <BrandCatalogCard brand={brand} index={index} key={brand.id} locations={locations} profile={menuProfiles.find((item) => item.brandId === brand.id)} />
          ))}
        </div>
      </section>
    </main>
  );
}

export function BrandDetailPage({ content }) {
  const { brandId } = useParams();
  const { brands, locations } = content;
  const brand = brands.find((item) => item.id === brandId);
  if (!brand) return <NotFoundPage content={content} />;
  const profile = menuProfiles.find((item) => item.brandId === brand.id);
  const stores = locations.filter((item) => item.brandId === brand.id);
  const officialUrl = brand.menuUrl ?? brand.website ?? brand.socialLinks[0]?.url;
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={{ alt: brand.mediaAlt, position: "50% 52%", src: brand.media.hero }} body={brand.summary} eyebrow={brand.category} label="BRAND STORY" title={brand.name} />
      <section className="lux-brand-detail lux-container lux-page-section">
        <div className="lux-brand-detail__intro">
          <img alt={brand.name} src={brand.media.logo} />
          <div><SectionTitle>餐點特色</SectionTitle><p>{brand.description}</p><TextLink external to={officialUrl}>前往品牌官方管道</TextLink></div>
        </div>
        <div className="lux-brand-gallery">
          {profile.images.map((image) => <figure key={image.src}><img alt={image.alt} loading="lazy" src={image.src} /></figure>)}
        </div>
        <div className="lux-brand-detail__bottom">
          <div><h2>餐點方向</h2><ul>{profile.categories.map((item) => <li key={item.id}>{item.title}</li>)}</ul></div>
          <div><h2>門市一覽</h2>{stores.map((store) => <Link key={store.id} to={`/locations#${store.id}`}><span>{store.displayName}</span><Arrow /></Link>)}</div>
        </div>
      </section>
    </main>
  );
}

function LocationRow({ copy, location }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  return (
    <article className="lux-location-row" id={location.id}>
      <div><span>{location.city}・{location.district}</span><h3>{location.displayName}</h3></div>
      <dl>
        <div><dt>{copy.ui.address}</dt><dd>{location.address}</dd></div>
        <div><dt>{copy.ui.phone}</dt><dd><a href={location.phoneHref}>{location.phone}</a></dd></div>
        <div><dt>{copy.ui.hours}</dt><dd>{location.formattedHours.map((line) => <span key={line}>{line}</span>)}</dd></div>
      </dl>
      <a className="lux-location-row__map" href={mapUrl} rel="noreferrer" target="_blank">開啟地圖 <Arrow /></a>
    </article>
  );
}

export function LocationsPage({ content }) {
  const { brands, copy, locations } = content;
  const [active, setActive] = useState("all");
  const filtered = useMemo(() => active === "all" ? locations : locations.filter((item) => item.brandId === active), [active, locations]);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.locations} body={copy.pages.locations.body} eyebrow={copy.pages.locations.eyebrow} label="LOCATIONS" title={copy.pages.locations.title} />
      <section className="lux-locations lux-container lux-page-section">
        <div aria-label="品牌篩選" className="lux-filter" role="group">
          <button aria-pressed={active === "all"} onClick={() => setActive("all")} type="button">全部品牌</button>
          {brands.map((brand) => <button aria-pressed={active === brand.id} key={brand.id} onClick={() => setActive(brand.id)} type="button">{brand.name}</button>)}
        </div>
        <div className="lux-locations__layout">
          <div className="lux-locations__map"><RedesignMap activeBrand={active} brands={brands} locations={locations} /></div>
          <div className="lux-locations__list"><p className="lux-results-count">共 {filtered.length} 間門市</p>{filtered.map((item) => <LocationRow copy={copy} key={item.id} location={item} />)}</div>
        </div>
      </section>
    </main>
  );
}

export function NewsPage({ content }) {
  const { copy, updates } = content;
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.news} body={copy.pages.news.body} eyebrow={copy.pages.news.eyebrow} label="NEWS" title={copy.pages.news.title} />
      <section className="lux-news-page lux-container lux-page-section">
        <SectionTitle intro="門市臨時營業調整與供應內容，請再以品牌官方最新貼文為準。">最新消息</SectionTitle>
        <div className="lux-news-cards">
          {updates.map((update) => (
            <article className="lux-news-card" key={update.id}>
              <a href={update.source.url} rel="noreferrer" target="_blank">
                <figure><img alt="" loading="lazy" src={update.media} /></figure>
                <div>
                  <span>{update.category}</span>
                  <h2>{update.title}</h2>
                  <time dateTime={update.date}>{update.displayDate}</time>
                  <b>閱讀官方消息 <Arrow /></b>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function CareersPage({ content }) {
  const { copy, recruitmentSources, updates } = content;
  const recruitment = updates.find((item) => item.type === "recruitment");
  const live = recruitmentSources.find((item) => item.embedUrl);
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero background={pageVisuals.careers} body={copy.pages.careers.body} eyebrow={copy.pages.careers.eyebrow} label="CAREERS" title={copy.pages.careers.title} />
      <section className="lux-careers lux-container lux-page-section">
        <div className="lux-careers__lead"><SectionTitle>和我們一起，把每一餐做好。</SectionTitle><p>{recruitment.summary}</p></div>
        <div className="lux-career-values">
          <article><span>01</span><h2>彼此支持</h2><p>在清楚的分工裡互相補位，讓每位夥伴都能放心學習、穩定成長。</p></article>
          <article><span>02</span><h2>用心成長</h2><p>從食材、料理到服務現場持續累積，把每天的小進步變成團隊的專業。</p></article>
          <article><span>03</span><h2>做好味道</h2><p>尊重品牌的個性，也共同守住品質，讓客人每次回來都有熟悉的好味道。</p></article>
        </div>
        <div className="lux-career-platforms">
          {recruitmentSources.map((source) => (
            <a href={source.url} key={source.id} rel="noreferrer" target="_blank"><span>{source.platform}</span><strong>{source.employer}</strong><Arrow /></a>
          ))}
        </div>
        {live ? <div className="lux-career-frame"><div><h2>目前開放職缺</h2><TextLink external to={live.url}>前往 1111 查看全部職缺</TextLink></div><iframe loading="lazy" referrerPolicy="strict-origin-when-cross-origin" src={live.embedUrl} title="家岑譽餐飲目前職缺" /></div> : null}
      </section>
    </main>
  );
}

const privacySections = [
  ["本站目前提供的功能", "本站提供公司、品牌、門市及公開消息資訊，不設會員系統、聯絡表單、線上訂位、購物車或付款功能。"],
  ["主機與技術紀錄", "網站由 Render 提供靜態網頁服務。為傳送頁面、維持服務與資安防護，主機服務可能處理必要技術資料。"],
  ["外部連結與即時內容", "品牌消息與人才招募頁可能連往 Meta、1111、104 或其他官方平台，並依各服務的隱私權政策處理資料。"],
  ["內容更新", "本說明會依網站功能與實際使用服務調整。若未來新增表單、分析工具、訂位或付款功能，將先更新相關說明。"],
];

export function PrivacyPage({ content }) {
  const { copy } = content;
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="lux-plain-hero"><BrandMark /><p>{copy.pages.privacy.eyebrow}</p><h1>{copy.pages.privacy.title}</h1></section>
      <article className="lux-legal lux-container lux-page-section">
        {privacySections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <TextLink to="/">回到首頁</TextLink>
      </article>
    </main>
  );
}

export function NotFoundPage({ content }) {
  const { copy } = content;
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="lux-plain-hero lux-plain-hero--404"><BrandMark /><p>404</p><h1>{copy.pages.notFound.title}</h1><span>{copy.pages.notFound.body}</span><TextLink to="/">回到首頁</TextLink></section>
    </main>
  );
}
