import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { CountUp, Reveal } from "../components/Motion";
import { RedesignMap } from "../components/RedesignMap";

const experienceText = Object.freeze({
  "zh-TW": {
    heroTitle: "把一碗熱湯、一份酥脆，做成值得再回味的一餐。",
    heroTitleLines: ["把一碗熱湯、", "一份酥脆，做成", "值得再回味的一餐。"],
    heroBody: "旗下有籽義麵、芝麻有籽與有好多籽，從新竹到桃園，提供義式湯麵、日式豬排與多樣家庭料理。",
    heroLink: "認識旗下品牌",
    pauseSlideshow: "暫停照片輪播",
    playSlideshow: "繼續照片輪播",
    showSlide: "切換至照片",
    brandHeading: "今天想吃什麼？",
    brandIntro: "不同的料理、不同的用餐時刻，從三個品牌裡找到今天剛好的選擇。",
    brandDetail: "看品牌介紹",
    findStore: "找門市",
    officialMenu: "官方菜單",
    recentHeading: "品牌動態",
    recentIntro: "從新店營業資訊、菜單更新到人才招募，整理旗下品牌近期消息。",
    viewAllUpdates: "查看全部動態",
    locationEyebrow: "新竹・桃園",
    locationHeading: "找到今天想吃的那一間。",
    locationBody: "從新竹市、新竹縣到桃園市，查看各店地址、電話與一般營業資訊。",
    viewLocations: "查看門市資訊",
    source: "查看來源",
    partTimeOpening: "查看兼職職缺",
    storeUnit: "間門市",
    overview: "品牌與餐點",
    serviceFootprint: "目前的營運樣貌",
    storeDirectory: "門市一覽",
    officialChannels: "品牌官方管道",
    mapSource: "台灣縣市輪廓採用政府開放資料",
  },
  en: {
    heroTitle: "From a warm bowl and a crisp cutlet to a meal worth returning to.",
    heroBody: "Our brands bring together soup pasta, Japanese tonkatsu and family-friendly dishes for different dining moments.",
    heroLink: "Explore our brands",
    pauseSlideshow: "Pause slideshow",
    playSlideshow: "Play slideshow",
    showSlide: "Show slide",
    brandHeading: "What would you like today?",
    brandIntro: "Three distinct menus for different appetites and dining moments.",
    brandDetail: "Brand story",
    findStore: "Find a location",
    officialMenu: "Official menu",
    recentHeading: "What is happening in our restaurants",
    recentIntro: "Store openings, menu updates and recruitment news from our restaurant brands.",
    viewAllUpdates: "View all updates",
    locationEyebrow: "Hsinchu · Taoyuan",
    locationHeading: "Find the restaurant for today.",
    locationBody: "See addresses, phone numbers and regular opening hours across Hsinchu and Taoyuan.",
    viewLocations: "View locations",
    source: "View source",
    partTimeOpening: "View part-time opening",
    storeUnit: "locations",
    overview: "Brands and food",
    serviceFootprint: "Current operations",
    storeDirectory: "Location directory",
    officialChannels: "Official brand channels",
    mapSource: "Taiwan outline based on government open data",
  },
  ja: {
    heroTitle: "温かな一杯と揚げたての食感を、また来たくなる一食へ。",
    heroBody: "スープパスタ、とんかつ、家族で楽しめる料理を通して、一回一回の食事を丁寧につくります。",
    heroLink: "ブランドを見る",
    pauseSlideshow: "スライドショーを一時停止",
    playSlideshow: "スライドショーを再生",
    showSlide: "スライドを表示",
    brandHeading: "今日は何を食べますか？",
    brandIntro: "料理も過ごし方も異なる3つのブランドから、今日に合う一軒を。",
    brandDetail: "ブランド紹介",
    findStore: "店舗を探す",
    officialMenu: "公式メニュー",
    recentHeading: "お店からのお知らせ",
    recentIntro: "新店舗の営業、メニュー更新、採用情報など、各ブランドの最新情報をお届けします。",
    viewAllUpdates: "すべてのお知らせ",
    locationEyebrow: "新竹・桃園",
    locationHeading: "今日行きたい一軒を見つける。",
    locationBody: "住所、電話番号、通常営業時間をご確認いただけます。",
    viewLocations: "店舗情報を見る",
    source: "出典を見る",
    partTimeOpening: "アルバイト求人を見る",
    storeUnit: "店舗",
    overview: "ブランドと料理",
    serviceFootprint: "現在の運営状況",
    storeDirectory: "店舗一覧",
    officialChannels: "公式ブランド窓口",
    mapSource: "台湾の輪郭は政府オープンデータを使用",
  },
  ko: {
    heroTitle: "따뜻한 한 그릇과 바삭한 한입을, 다시 찾고 싶은 한 끼로 만듭니다.",
    heroBody: "수프 파스타와 일본식 돈가스, 가족 친화 메뉴까지 매 순간의 식사를 정성껏 준비합니다.",
    heroLink: "브랜드 보기",
    pauseSlideshow: "슬라이드쇼 일시 정지",
    playSlideshow: "슬라이드쇼 재생",
    showSlide: "슬라이드 보기",
    brandHeading: "오늘은 무엇을 드시겠어요?",
    brandIntro: "서로 다른 메뉴와 식사 순간에 맞춘 세 브랜드를 만나보세요.",
    brandDetail: "브랜드 소개",
    findStore: "매장 찾기",
    officialMenu: "공식 메뉴",
    recentHeading: "매장의 최근 소식",
    recentIntro: "신규 매장 영업, 메뉴 업데이트, 채용 등 브랜드의 최근 소식을 전합니다.",
    viewAllUpdates: "전체 소식 보기",
    locationEyebrow: "신주・타오위안",
    locationHeading: "오늘 가고 싶은 매장을 찾아보세요.",
    locationBody: "주소, 전화번호, 평상시 영업시간을 확인할 수 있습니다.",
    viewLocations: "매장 정보 보기",
    source: "출처 보기",
    partTimeOpening: "아르바이트 채용 보기",
    storeUnit: "개 매장",
    overview: "브랜드와 메뉴",
    serviceFootprint: "현재 운영 현황",
    storeDirectory: "매장 목록",
    officialChannels: "브랜드 공식 채널",
    mapSource: "대만 지도 윤곽은 정부 공개 데이터 사용",
  },
  vi: {
    heroTitle: "Từ tô súp ấm và miếng thịt giòn đến bữa ăn khiến mọi người muốn quay lại.",
    heroBody: "Chúng tôi chăm chút từng bữa ăn, từ mì Ý trong nước dùng, tonkatsu Nhật đến món ăn thân thiện với gia đình.",
    heroLink: "Khám phá thương hiệu",
    pauseSlideshow: "Tạm dừng trình chiếu",
    playSlideshow: "Tiếp tục trình chiếu",
    showSlide: "Hiển thị ảnh",
    brandHeading: "Hôm nay bạn muốn ăn gì?",
    brandIntro: "Ba thương hiệu với thực đơn và khoảnh khắc dùng bữa riêng.",
    brandDetail: "Giới thiệu thương hiệu",
    findStore: "Tìm cửa hàng",
    officialMenu: "Thực đơn chính thức",
    recentHeading: "Chuyện mới ở cửa hàng",
    recentIntro: "Tin mới về cửa hàng, cập nhật thực đơn và tuyển dụng từ các thương hiệu của chúng tôi.",
    viewAllUpdates: "Xem tất cả thông tin",
    locationEyebrow: "Hsinchu・Taoyuan",
    locationHeading: "Tìm cửa hàng phù hợp cho hôm nay.",
    locationBody: "Xem địa chỉ, số điện thoại và giờ hoạt động thông thường.",
    viewLocations: "Xem cửa hàng",
    source: "Xem nguồn",
    partTimeOpening: "Xem vị trí bán thời gian",
    storeUnit: "cửa hàng",
    overview: "Thương hiệu và món ăn",
    serviceFootprint: "Hoạt động hiện tại",
    storeDirectory: "Danh sách cửa hàng",
    officialChannels: "Kênh chính thức",
    mapSource: "Bản đồ Đài Loan dùng dữ liệu mở của chính phủ",
  },
  id: {
    heroTitle: "Dari semangkuk hangat dan gigitan renyah menjadi santapan yang ingin dinikmati kembali.",
    heroBody: "Kami menyiapkan setiap santapan dengan cermat, dari pasta berkuah dan tonkatsu hingga menu ramah keluarga.",
    heroLink: "Kenali merek kami",
    pauseSlideshow: "Jeda tayangan",
    playSlideshow: "Putar tayangan",
    showSlide: "Tampilkan foto",
    brandHeading: "Mau makan apa hari ini?",
    brandIntro: "Tiga merek dengan menu dan suasana bersantap yang berbeda.",
    brandDetail: "Tentang merek",
    findStore: "Cari gerai",
    officialMenu: "Menu resmi",
    recentHeading: "Kabar terbaru dari gerai",
    recentIntro: "Kabar terbaru tentang gerai, pembaruan menu, dan rekrutmen dari merek kami.",
    viewAllUpdates: "Lihat semua informasi",
    locationEyebrow: "Hsinchu・Taoyuan",
    locationHeading: "Temukan gerai untuk hari ini.",
    locationBody: "Lihat alamat, nomor telepon, dan jam operasional reguler.",
    viewLocations: "Lihat gerai",
    source: "Lihat sumber",
    partTimeOpening: "Lihat lowongan paruh waktu",
    storeUnit: "gerai",
    overview: "Merek dan makanan",
    serviceFootprint: "Operasional saat ini",
    storeDirectory: "Daftar gerai",
    officialChannels: "Kanal resmi merek",
    mapSource: "Peta Taiwan menggunakan data terbuka pemerintah",
  },
});

const privacyDetails = Object.freeze({
  "zh-TW": [
    { title: "本站目前提供的功能", body: "本站提供公司、品牌、門市及公開消息資訊，不設會員系統、聯絡表單、線上訂位、購物車或付款功能。" },
    { title: "主機與技術紀錄", body: "網站由 Render 提供靜態網頁服務。為傳送頁面、維持服務與資安防護，主機服務可能處理 IP 位址、瀏覽器類型、請求時間與錯誤紀錄等必要技術資料。" },
    { title: "外部連結", body: "點選品牌官網、Facebook、Instagram、LINE、Google 地圖或徵才網站後，將由該外部服務依其隱私權政策處理資料；本站不會在頁面中直接嵌入社群貼文或追蹤元件。" },
    { title: "內容更新", body: "本說明會依網站功能與實際使用服務調整。若未來新增表單、分析工具、訂位或付款功能，將先更新相應的資料處理說明。" },
  ],
  en: [
    { title: "Current site features", body: "This site provides company, brand, location and public update information. It has no accounts, contact forms, online booking, shopping cart or payment features." },
    { title: "Hosting and technical logs", body: "The site is served as a static website by Render. Its hosting service may process IP addresses, browser type, request time and error logs required to deliver and protect the service." },
    { title: "External links", body: "Brand websites, social channels, Google Maps and recruitment pages apply their own privacy policies after you follow a link. This site does not embed social posts or tracking widgets." },
    { title: "Updates to this notice", body: "This notice will be updated when site features or services change. Any future forms, analytics, booking or payment features will be described before they are introduced." },
  ],
  ja: [
    { title: "現在のサイト機能", body: "会社、ブランド、店舗、公開情報を掲載しています。会員機能、問い合わせフォーム、オンライン予約、カート、決済機能はありません。" },
    { title: "ホスティングと技術記録", body: "Renderの静的サイトとして提供しています。配信と安全管理に必要なIPアドレス、ブラウザー種別、アクセス時刻、エラー記録が処理される場合があります。" },
    { title: "外部リンク", body: "ブランドサイト、SNS、Googleマップ、求人サイトでは、リンク先サービスのプライバシーポリシーが適用されます。本サイトはSNS投稿や追跡ウィジェットを埋め込みません。" },
    { title: "本説明の更新", body: "機能や利用サービスの変更に合わせて更新します。フォーム、アクセス解析、予約、決済を追加する場合は、事前に該当するデータ処理を説明します。" },
  ],
  ko: [
    { title: "현재 제공 기능", body: "회사, 브랜드, 매장 및 공개 소식을 안내하며 회원, 문의 양식, 온라인 예약, 장바구니 또는 결제 기능은 제공하지 않습니다." },
    { title: "호스팅과 기술 기록", body: "Render 정적 웹사이트로 제공됩니다. 서비스 전송과 보안을 위해 IP 주소, 브라우저 유형, 요청 시간, 오류 기록 등 필요한 기술 정보가 처리될 수 있습니다." },
    { title: "외부 링크", body: "브랜드 웹사이트, 소셜 채널, Google 지도 및 채용 페이지에서는 각 서비스의 개인정보 처리방침이 적용됩니다. 이 사이트는 소셜 게시물이나 추적 위젯을 삽입하지 않습니다." },
    { title: "안내 업데이트", body: "사이트 기능이나 사용 서비스가 바뀌면 이 안내도 갱신됩니다. 양식, 분석, 예약 또는 결제를 추가하기 전에 관련 데이터 처리 내용을 안내합니다." },
  ],
  vi: [
    { title: "Chức năng hiện có", body: "Website cung cấp thông tin công ty, thương hiệu, cửa hàng và tin công khai; không có tài khoản, biểu mẫu liên hệ, đặt chỗ trực tuyến, giỏ hàng hoặc thanh toán." },
    { title: "Lưu trữ và nhật ký kỹ thuật", body: "Website tĩnh được cung cấp qua Render. Dịch vụ lưu trữ có thể xử lý địa chỉ IP, loại trình duyệt, thời gian yêu cầu và nhật ký lỗi cần thiết để phân phối và bảo vệ dịch vụ." },
    { title: "Liên kết bên ngoài", body: "Website thương hiệu, mạng xã hội, Google Maps và trang tuyển dụng áp dụng chính sách quyền riêng tư riêng. Website này không nhúng bài đăng mạng xã hội hoặc tiện ích theo dõi." },
    { title: "Cập nhật thông báo", body: "Thông báo sẽ được cập nhật khi chức năng hoặc dịch vụ thay đổi. Biểu mẫu, phân tích, đặt chỗ hoặc thanh toán trong tương lai sẽ được mô tả trước khi triển khai." },
  ],
  id: [
    { title: "Fitur yang tersedia", body: "Situs ini menyediakan informasi perusahaan, merek, gerai, dan kabar publik; tidak menyediakan akun, formulir kontak, reservasi online, keranjang belanja, atau pembayaran." },
    { title: "Hosting dan catatan teknis", body: "Situs statis ini dilayani melalui Render. Layanan hosting dapat memproses alamat IP, jenis browser, waktu permintaan, dan catatan kesalahan yang diperlukan untuk mengirim dan melindungi layanan." },
    { title: "Tautan eksternal", body: "Situs merek, kanal sosial, Google Maps, dan halaman rekrutmen menerapkan kebijakan privasi masing-masing. Situs ini tidak menyematkan unggahan sosial atau widget pelacakan." },
    { title: "Pembaruan pemberitahuan", body: "Pemberitahuan ini akan diperbarui jika fitur atau layanan berubah. Formulir, analitik, reservasi, atau pembayaran di masa mendatang akan dijelaskan sebelum digunakan." },
  ],
});

function Arrow({ className = "" }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 28 18">
      <path d="M1 9h24M18 2l7 7-7 7" />
    </svg>
  );
}

function TextLink({ children, className = "", external = false, to }) {
  const classes = `rd-text-link${className ? ` ${className}` : ""}`;
  if (external) {
    return (
      <a className={classes} href={to} rel="noreferrer" target="_blank">
        <span>{children}</span><Arrow />
      </a>
    );
  }

  return (
    <Link className={classes} to={to}>
      <span>{children}</span><Arrow />
    </Link>
  );
}

function SectionHeading({ children, eyebrow, intro }) {
  return (
    <div className="rd-section-heading">
      {eyebrow ? <p className="rd-eyebrow">{eyebrow}</p> : null}
      <h2>{children}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  );
}

function BrandStory({ brand, index, locations, text }) {
  const branchCount = locations.filter((location) => location.brandId === brand.id).length;
  return (
    <Reveal as="article" className={`rd-brand-story rd-brand-story--${index + 1} rd-brand-story--${brand.id}`} variant="media">
      <Link className="rd-brand-story__media" to={`/brands/${brand.id}`}>
        <img alt={brand.mediaAlt} loading="lazy" src={brand.media.feature ?? brand.media.hero} />
        <span>{brand.name}</span>
      </Link>
      <div className="rd-brand-story__content">
        {brand.id !== "youzi-pasta" ? (
          <img alt="" aria-hidden="true" className="rd-brand-story__logo" loading="lazy" src={brand.media.logo} />
        ) : null}
        <p className="rd-brand-story__category">{brand.category}</p>
        <h3>{brand.name}</h3>
        <p>{brand.summary}</p>
        <p className="rd-brand-story__count">{branchCount} {text.storeUnit}</p>
        <div className="rd-link-row">
          <TextLink to={`/brands/${brand.id}`}>{text.brandDetail}</TextLink>
          {brand.menuUrl ? <TextLink external to={brand.menuUrl}>{text.officialMenu}</TextLink> : null}
        </div>
      </div>
    </Reveal>
  );
}

function UpdateMeta({ update }) {
  return (
    <p className="rd-update-meta">
      <span>{update.date ? update.date.replaceAll("-", ".") : update.displayDate}</span>
      <i aria-hidden="true" />
      <span>{update.category}</span>
    </p>
  );
}

function HomeUpdates({ text, updates }) {
  const [featured, ...rest] = updates;
  return (
    <section className="rd-home-updates rd-section">
      <div className="rd-shell">
        <Reveal>
          <SectionHeading intro={text.recentIntro}>{text.recentHeading}</SectionHeading>
        </Reveal>
        <div className="rd-updates-layout">
          <Reveal as="article" className="rd-featured-update" variant="media">
            <a href={featured.source.url} rel="noreferrer" target="_blank">
              <img alt={featured.title} loading="lazy" src={featured.media} />
            </a>
            <div>
              <UpdateMeta update={featured} />
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <TextLink external to={featured.source.url}>{featured.linkLabel}</TextLink>
            </div>
          </Reveal>
          <div className="rd-update-rows">
            {rest.map((update, index) => (
              <Reveal as="article" className="rd-update-row" delay={index * 80} key={update.id}>
                <UpdateMeta update={update} />
                <h3>{update.title}</h3>
                <p>{update.summary}</p>
                <TextLink external to={update.source.url}>{update.linkLabel}</TextLink>
              </Reveal>
            ))}
            <TextLink className="rd-update-rows__all" to="/news">{text.viewAllUpdates}</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationPreview({ brands, locations, text }) {
  return (
    <section className="rd-location-preview rd-section">
      <div className="rd-shell rd-location-preview__layout">
        <Reveal className="rd-location-preview__map" variant="left">
          <RedesignMap brands={brands} compact locations={locations} />
        </Reveal>
        <Reveal className="rd-location-preview__copy" variant="right">
          <SectionHeading eyebrow={text.locationEyebrow} intro={text.locationBody}>{text.locationHeading}</SectionHeading>
          <TextLink to="/locations">{text.viewLocations}</TextLink>
        </Reveal>
      </div>
    </section>
  );
}

function GroupHero({ brands, companyName, text }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (manualPaused || reduceMotion) return undefined;

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % brands.length);
    }, 5500);

    return () => window.clearTimeout(timer);
  }, [activeIndex, brands.length, manualPaused]);

  const activeBrand = brands[activeIndex];

  return (
    <section className="rd-hero">
      <Reveal className="rd-hero__slider" variant="media">
        {brands.map((brand, index) => (
          <figure
            aria-hidden={index !== activeIndex}
            className={`rd-hero__slide rd-hero__slide--${brand.id}${index === activeIndex ? " is-active" : ""}`}
            key={brand.id}
          >
            <img alt={index === activeIndex ? brand.mediaAlt : ""} fetchPriority={index === 0 ? "high" : "auto"} src={brand.media.hero} />
          </figure>
        ))}
        <p className="rd-hero__caption" aria-live={manualPaused ? "polite" : "off"}>
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span>{activeBrand.name}</span>
        </p>
      </Reveal>
      <Reveal className="rd-hero__copy" delay={140} variant="fade">
        <p className="rd-eyebrow">{companyName}</p>
        <h1>
          {text.heroTitleLines
            ? text.heroTitleLines.map((line) => <span key={line}>{line}</span>)
            : text.heroTitle}
        </h1>
        <p>{text.heroBody}</p>
        <TextLink to="/brands">{text.heroLink}</TextLink>
        <div className="rd-hero__status">
          <span aria-hidden="true" className="rd-hero__count">{String(activeIndex + 1).padStart(2, "0")} / {String(brands.length).padStart(2, "0")}</span>
          <div className="rd-hero__dots">
            {brands.map((brand, index) => (
              <button
                aria-label={`${text.showSlide} ${index + 1}：${brand.name}`}
                aria-pressed={index === activeIndex}
                className={index === activeIndex ? "is-active" : undefined}
                key={brand.id}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            aria-label={manualPaused ? text.playSlideshow : text.pauseSlideshow}
            className={`rd-hero__toggle${manualPaused ? " is-paused" : ""}`}
            onClick={() => setManualPaused((value) => !value)}
            type="button"
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </Reveal>
    </section>
  );
}

export function HomePage({ content }) {
  const { brands, locale, locations, updates } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];

  return (
    <main id="main-content" tabIndex={-1}>
      <GroupHero brands={brands} companyName={content.company.displayName} text={text} />

      <section className="rd-brand-choice rd-section">
        <div className="rd-shell">
          <Reveal>
            <SectionHeading intro={text.brandIntro}>{text.brandHeading}</SectionHeading>
          </Reveal>
          <div className="rd-brand-stories">
            {brands.map((brand, index) => (
              <BrandStory brand={brand} index={index} key={brand.id} locations={locations} text={text} />
            ))}
          </div>
        </div>
      </section>

      <HomeUpdates text={text} updates={updates} />
      <LocationPreview brands={brands} locations={locations} text={text} />
    </main>
  );
}

function InteriorHero({ children, className = "", eyebrow, image, imageAlt, title }) {
  return (
    <section className={`rd-interior-hero${className ? ` ${className}` : ""}`}>
      <Reveal className="rd-interior-hero__copy" variant="left">
        <p className="rd-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
      </Reveal>
      <Reveal className="rd-interior-hero__media" variant="media">
        <img alt={imageAlt} fetchPriority="high" src={image} />
      </Reveal>
    </section>
  );
}

export function AboutPage({ content }) {
  const { brands, copy, locale, metrics } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  const metricItems = [
    { label: copy.metricLabels.brands, value: metrics.brandCount },
    { label: copy.metricLabels.locations, value: metrics.locationCount },
    { label: copy.metricLabels.regions, value: metrics.regionCount },
  ];

  return (
    <main id="main-content" tabIndex={-1}>
      <InteriorHero
        className="rd-interior-hero--about"
        eyebrow={copy.pages.about.eyebrow}
        image="/assets/brand-media/youzi-branch-wenxin-full.jpg"
        imageAlt="有籽義麵竹北文信店用餐空間"
        title={copy.pages.about.title}
      >
        <p>{copy.pages.about.body}</p>
      </InteriorHero>

      <section className="rd-operations rd-section">
        <div className="rd-shell">
          <Reveal><SectionHeading>{text.serviceFootprint}</SectionHeading></Reveal>
          <div className="rd-metric-line">
            {metricItems.map((item, index) => (
              <Reveal as="div" delay={index * 100} key={item.label}>
                <CountUp locale={locale} value={item.value} />
                <p>{item.label}</p>
              </Reveal>
            ))}
          </div>
          <div className="rd-about-brands">
            {brands.map((brand, index) => (
              <Reveal as="article" delay={index * 80} key={brand.id}>
                <p>{String(index + 1).padStart(2, "0")}</p>
                <h3>{brand.name}</h3>
                <p>{brand.description}</p>
                <TextLink to={`/brands/${brand.id}`}>{text.brandDetail}</TextLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function BrandsPage({ content }) {
  const { brands, copy, locale, locations } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  return (
    <main id="main-content" tabIndex={-1}>
      <InteriorHero
        className="rd-interior-hero--brands"
        eyebrow={copy.pages.brands.eyebrow}
        image="/assets/brand-media/zhi-tonkatsu-cheese.webp"
        imageAlt={brands[1].mediaAlt}
        title={copy.pages.brands.title}
      >
        <p>{copy.pages.brands.body}</p>
      </InteriorHero>
      <section className="rd-brands-index rd-section">
        <div className="rd-shell">
          {brands.map((brand, index) => (
            <BrandStory brand={brand} index={index} key={brand.id} locations={locations} text={text} />
          ))}
        </div>
      </section>
    </main>
  );
}

export function BrandDetailPage({ content }) {
  const { brandId } = useParams();
  const { brands, copy, locale, locations } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  const brand = brands.find((item) => item.id === brandId);
  if (!brand) return <NotFoundPage content={content} />;
  const brandLocations = locations.filter((location) => location.brandId === brand.id);
  const officialUrl = brand.website ?? brand.socialLinks[0]?.url;

  return (
    <main id="main-content" tabIndex={-1}>
      <section className={`rd-brand-hero rd-brand-hero--${brand.id}`}>
        <Reveal className="rd-brand-hero__media" variant="media">
          <img alt={brand.mediaAlt} fetchPriority="high" src={brand.media.hero} />
        </Reveal>
        <Reveal className="rd-brand-hero__copy" variant="right">
          {brand.id !== "youzi-pasta" ? <img alt="" aria-hidden="true" className="rd-brand-hero__logo" src={brand.media.logo} /> : null}
          <p className="rd-eyebrow">{brand.category}</p>
          <h1>{brand.name}</h1>
          <p>{brand.description}</p>
          <TextLink external to={officialUrl}>{brand.website ? copy.ui.visitWebsite : copy.ui.officialFacebook}</TextLink>
        </Reveal>
      </section>

      <section className="rd-brand-facts rd-section">
        <div className="rd-shell rd-brand-facts__layout">
          <Reveal>
            <SectionHeading>{text.overview}</SectionHeading>
            <ul>
              {brand.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </Reveal>
          <Reveal className="rd-brand-facts__stores" variant="right">
            <p className="rd-eyebrow">{text.storeDirectory}</p>
            {brandLocations.map((location) => (
              <Link key={location.id} to={`/locations#${location.id}`}>
                <span>{location.displayName}</span>
                <Arrow />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function LocationRow({ copy, location }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  return (
    <article className={`rd-location-row rd-location-row--${location.brandId}`} id={location.id}>
      <div className="rd-location-row__heading">
        <p>{location.city}・{location.district}</p>
        <h3>{location.displayName}</h3>
      </div>
      <dl>
        <div><dt>{copy.ui.address}</dt><dd>{location.address}</dd></div>
        <div><dt>{copy.ui.phone}</dt><dd><a href={location.phoneHref}>{location.phone}</a></dd></div>
        <div><dt>{copy.ui.hours}</dt><dd>{location.formattedHours.map((line) => <span key={line}>{line}</span>)}</dd></div>
      </dl>
      <div className="rd-location-row__links">
        <TextLink external to={mapUrl}>{copy.ui.openMap}</TextLink>
        {location.facebook ? <TextLink external to={location.facebook}>{copy.ui.officialFacebook}</TextLink> : null}
      </div>
      <p className="rd-location-row__notice">{copy.ui.temporaryChangeNotice}</p>
    </article>
  );
}

export function LocationsPage({ content }) {
  const { brands, copy, locale, locations } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  const [activeBrand, setActiveBrand] = useState("all");
  const filteredLocations = useMemo(
    () => activeBrand === "all" ? locations : locations.filter((item) => item.brandId === activeBrand),
    [activeBrand, locations],
  );

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="rd-locations-intro">
        <div className="rd-shell">
          <Reveal>
            <p className="rd-eyebrow">{copy.pages.locations.eyebrow}</p>
            <h1>{copy.pages.locations.title}</h1>
            <p>{copy.pages.locations.body}</p>
          </Reveal>
        </div>
      </section>

      <section className="rd-directory rd-section">
        <div className="rd-shell">
          <div aria-label={copy.ui.allBrands} className="rd-filter-tabs" role="group">
            <button aria-pressed={activeBrand === "all"} onClick={() => setActiveBrand("all")} type="button">{copy.ui.allBrands}</button>
            {brands.map((brand) => (
              <button aria-pressed={activeBrand === brand.id} key={brand.id} onClick={() => setActiveBrand(brand.id)} type="button">{brand.name}</button>
            ))}
          </div>

          <div className="rd-directory__layout">
            <Reveal className="rd-directory__map" variant="left">
              <RedesignMap activeBrand={activeBrand} brands={brands} locations={locations} />
            </Reveal>
            <div className="rd-directory__results">
              <p aria-live="polite" className="rd-directory__count">{filteredLocations.length} {text.storeUnit}</p>
              <div className="rd-directory__scroll">
                {filteredLocations.map((location) => <LocationRow copy={copy} key={location.id} location={location} />)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function NewsPage({ content }) {
  const { copy, locale, updates } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  const [featured, ...rest] = updates;
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="rd-news-hero">
        <Reveal className="rd-news-hero__image" variant="media">
          <img alt={featured.title} fetchPriority="high" src={featured.media} />
        </Reveal>
        <Reveal className="rd-news-hero__copy" variant="right">
          <p className="rd-eyebrow">{copy.pages.news.eyebrow}</p>
          <UpdateMeta update={featured} />
          <h1>{featured.title}</h1>
          <p>{featured.summary}</p>
          <TextLink external to={featured.source.url}>{featured.linkLabel}</TextLink>
        </Reveal>
      </section>

      <section className="rd-news-list rd-section">
        <div className="rd-shell">
          <SectionHeading intro={copy.pages.news.body}>{text.recentHeading}</SectionHeading>
          {rest.map((update) => (
            <Reveal as="article" className="rd-news-list__item" key={update.id}>
              <UpdateMeta update={update} />
              <h2>{update.title}</h2>
              <p>{update.summary}</p>
              <TextLink external to={update.source.url}>{update.linkLabel}</TextLink>
              {update.secondarySourceUrl ? <TextLink external to={update.secondarySourceUrl}>{update.type === "recruitment" ? text.partTimeOpening : copy.ui.latestInformation}</TextLink> : null}
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

export function CareersPage({ content }) {
  const { brands, copy, locale, updates } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  const recruitment = updates.find((item) => item.type === "recruitment");
  return (
    <main id="main-content" tabIndex={-1}>
      <InteriorHero
        className="rd-interior-hero--careers"
        eyebrow={copy.pages.careers.eyebrow}
        image="/assets/brand-media/youzi-kitchen.webp"
        imageAlt="有籽義麵門市廚房工作空間"
        title={copy.pages.careers.title}
      >
        <p>{copy.pages.careers.body}</p>
      </InteriorHero>
      <section className="rd-career-source rd-section">
        <div className="rd-shell rd-career-source__layout">
          <Reveal>
            <UpdateMeta update={recruitment} />
            <h2>{recruitment.title}</h2>
            <p>{recruitment.summary}</p>
            <p className="rd-source-note">{copy.ui.jobChangeNotice}</p>
          </Reveal>
          <Reveal className="rd-career-source__links" variant="right">
            <TextLink external to={recruitment.source.url}>{recruitment.linkLabel}</TextLink>
            {recruitment.secondarySourceUrl ? <TextLink external to={recruitment.secondarySourceUrl}>{text.partTimeOpening}</TextLink> : null}
            <TextLink external to={brands[2].socialLinks[0].url}>{copy.ui.officialFacebook}</TextLink>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export function ContactPage({ content }) {
  const { brands, copy, locale, locations } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="rd-contact-intro">
        <div className="rd-shell">
          <Reveal>
            <p className="rd-eyebrow">{copy.pages.contact.eyebrow}</p>
            <h1>{copy.pages.contact.title}</h1>
            <p>{copy.pages.contact.body}</p>
            <TextLink to="/locations">{copy.pages.contact.action}</TextLink>
          </Reveal>
        </div>
      </section>
      <section className="rd-contact-channels rd-section">
        <div className="rd-shell">
          <SectionHeading>{text.officialChannels}</SectionHeading>
          {brands.map((brand) => {
            const brandLocations = locations.filter((location) => location.brandId === brand.id);
            return (
              <Reveal as="article" className="rd-channel-row" key={brand.id}>
                <div>
                  <p>{brand.category}</p>
                  <h2>{brand.name}</h2>
                </div>
                <div className="rd-channel-row__phones">
                  {brandLocations.map((location) => (
                    <a href={location.phoneHref} key={location.id}>
                      <span>{location.canonicalName}</span>
                      <strong>{location.phone}</strong>
                    </a>
                  ))}
                </div>
                <div className="rd-link-row">
                  {brand.website ? <TextLink external to={brand.website}>{copy.ui.visitWebsite}</TextLink> : null}
                  {brand.socialLinks.map((socialLink) => {
                    const linkedLocations = brandLocations.filter((location) => location.facebook === socialLink.url);
                    const socialLabel = socialLink.platform === "facebook"
                      ? `${copy.ui.officialFacebook}${linkedLocations.length === 1 && brandLocations.length > 1 ? `・${linkedLocations[0].canonicalName}` : ""}`
                      : socialLink.platform === "instagram" ? "Instagram" : "LINE";
                    return <TextLink external key={socialLink.id} to={socialLink.url}>{socialLabel}</TextLink>;
                  })}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export function PrivacyPage({ content }) {
  const { copy, locale } = content;
  const sections = privacyDetails[locale] ?? privacyDetails["zh-TW"];
  return (
    <main id="main-content" tabIndex={-1}>
      <article className="rd-legal rd-shell">
        <Reveal>
          <p className="rd-eyebrow">{copy.pages.privacy.eyebrow}</p>
          <h1>{copy.pages.privacy.title}</h1>
          <p className="rd-legal__lede">{copy.pages.privacy.body}</p>
        </Reveal>
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        <TextLink to="/">{copy.pages.privacy.action}</TextLink>
      </article>
    </main>
  );
}

export function NotFoundPage({ content }) {
  const { copy } = content;
  return (
    <main id="main-content" className="rd-not-found" tabIndex={-1}>
      <p className="rd-eyebrow">{copy.pages.notFound.eyebrow}</p>
      <h1>{copy.pages.notFound.title}</h1>
      <p>{copy.pages.notFound.body}</p>
      <TextLink to="/">{copy.pages.notFound.action}</TextLink>
    </main>
  );
}
