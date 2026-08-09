/**
 * Canonical content for the 2026 corporate-site redesign.
 *
 * Facts live in the canonical arrays below. Translated copy references derived
 * metrics with tokens such as {brandCount}; the exported dictionaries have
 * those tokens resolved from the arrays at module load time.
 */

export const company = Object.freeze({
  displayName: "國宸餐飲",
  isPlaceholderName: false,
});

export const locales = Object.freeze([
  { code: "zh-TW", label: "繁體中文", shortLabel: "繁中", htmlLang: "zh-Hant-TW" },
  { code: "en", label: "English", shortLabel: "EN", htmlLang: "en" },
  { code: "ja", label: "日本語", shortLabel: "JA", htmlLang: "ja" },
  { code: "ko", label: "한국어", shortLabel: "KO", htmlLang: "ko" },
  { code: "vi", label: "Tiếng Việt", shortLabel: "VI", htmlLang: "vi" },
  { code: "id", label: "Bahasa Indonesia", shortLabel: "ID", htmlLang: "id" },
]);

export const navigation = Object.freeze([
  { id: "home", href: "/" },
  { id: "about", href: "/about" },
  { id: "brands", href: "/brands" },
  { id: "news", href: "/news" },
  { id: "locations", href: "/locations" },
  { id: "careers", href: "/careers" },
  { id: "contact", href: "/contact" },
]);

export const officialLinks = Object.freeze({
  youziWebsite: "https://yoozipasta.com/",
  youziMenu: "https://yoozipasta.com/menu",
  youziHsinchuFacebook:
    "https://www.facebook.com/p/有籽義麵-義式湯麵專賣店-61556839517593/",
  youziJuly11Post:
    "https://www.facebook.com/permalink.php?story_fbid=pfbid031KPAPJ2YjQJUxeARfiyF55SqpUqiZ9UHjCSa6m89DmVzMANkPSHyQCWekC5LJCpcl&id=61556839517593",
  youziWenxinFacebook: "https://www.facebook.com/profile.php?id=61569370244646",
  youziYangmeiFacebook: "https://www.facebook.com/profile.php?id=61581159484491",
  zhimayouziWebsite: "https://zhimayouzi.com/",
  zhimayouziMenu: "https://zhimayouzi.com/menu",
  zhimayouziQuestions: "https://zhimayouzi.com/questions",
  zhimayouziFacebook: "https://www.facebook.com/profile.php?id=100063979874063",
  zhimayouziJuly11Post:
    "https://www.facebook.com/permalink.php?story_fbid=pfbid0YXm4e8RmLW3Nt9hqmBs4qqZabsPUdE2jfiQzSRQLGvrmahvfL2ZV2kycPpR19desl&id=100063979874063",
  zhimayouziInstagram: "https://www.instagram.com/zhima_youzi/",
  zhimayouziLine: "https://lin.ee/kAzhhv1",
  youhaoduozhiFacebook: "https://www.facebook.com/profile.php?id=61589190224345",
  youhaoduozhiJuly11Post:
    "https://www.facebook.com/permalink.php?story_fbid=pfbid02Ce4fDvWScGVLWkFFvVVXsqTXjiNcox9PkxjT9WGTXZVtym6Xn89786SEcxaYPQjMl&id=61589190224345",
  youhaoduozhiRecruitmentFullTime: "https://www.1111.com.tw/job/132508743/",
  youhaoduozhiRecruitmentPartTime: "https://www.1111.com.tw/job/132508745/",
  jiaCenYu1111: "https://www.1111.com.tw/corp/73450642",
  jiaCenYu1111Embed:
    "https://www.1111.com.tw/mnd/cooperative/employeeList.asp?nNo=73450642",
  yongTi104:
    "https://www.104.com.tw/company/1a2x6bnmkh?jobsource=joblist_list",
  jiaCenYuYes123:
    "https://www.yes123.com.tw/wk_index/comp_info.asp?p_id=n20240709160251_5535089",
});

export const brands = Object.freeze([
  {
    id: "youzi-pasta",
    canonicalName: "有籽義麵",
    englishName: "Yoozi Pasta",
    aliases: [],
    website: officialLinks.youziWebsite,
    menuUrl: officialLinks.youziMenu,
    socialLinks: [
      { id: "hsinchu", platform: "facebook", url: officialLinks.youziHsinchuFacebook },
      { id: "wenxin", platform: "facebook", url: officialLinks.youziWenxinFacebook },
      { id: "yangmei", platform: "facebook", url: officialLinks.youziYangmeiFacebook },
    ],
    media: {
      logo: "/assets/brand-media/youzi-logo.webp",
      homeHero: "/assets/brand-media/homepage-display-image-yoozipasta-v2.webp",
      homeHeroWidth: 1317,
      homeHeroHeight: 1179,
      hero: "/assets/brand-media/youzi-shared-yellow-table.jpg",
      feature: "/assets/brand-media/youzi-shared-yellow-table.jpg",
      card: "/assets/brand-media/youzi-tomato-pasta-angle.jpg",
      store: "/assets/brand-media/hero-youzi-tomato-pasta.jpg",
      availability: "ready",
    },
  },
  {
    id: "zhimayouzi",
    canonicalName: "芝麻有籽",
    englishName: "Zhimayouzi",
    aliases: ["芝麻柚子"],
    website: officialLinks.zhimayouziWebsite,
    menuUrl: officialLinks.zhimayouziMenu,
    questionsUrl: officialLinks.zhimayouziQuestions,
    socialLinks: [
      { id: "facebook", platform: "facebook", url: officialLinks.zhimayouziFacebook },
      { id: "instagram", platform: "instagram", url: officialLinks.zhimayouziInstagram },
      { id: "line", platform: "line", url: officialLinks.zhimayouziLine },
    ],
    media: {
      logo: "/assets/brand-media/zhi-logo-horizontal-transparent.png",
      homeHero: "/assets/brand-media/homepage-display-image-zhimayouzi-v2.webp",
      homeHeroWidth: 1497,
      homeHeroHeight: 1247,
      showcase: "/assets/brand-media/zhimayouzi-brand-showcase.jpg",
      hero: "/assets/brand-media/zhi-hero-table.jpg",
      feature: "/assets/brand-media/zhi-sandwiches.jpg",
      card: "/assets/brand-media/zhi-frying-detail.jpg",
      store: "/assets/brand-media/zhi-shared-table.jpg",
      availability: "ready",
    },
  },
  {
    id: "youhaoduozhi",
    canonicalName: "有好多籽",
    englishName: null,
    aliases: [],
    website: null,
    menuUrl: null,
    socialLinks: [
      { id: "facebook", platform: "facebook", url: officialLinks.youhaoduozhiFacebook },
    ],
    media: {
      logo: "/assets/brand-media/youhaoduozhi-logo.jpg",
      hero: "/assets/brand-media/youhaoduozhi-dish.jpg",
      feature: "/assets/brand-media/youhaoduozhi-dish.jpg",
      card: "/assets/brand-media/youhaoduozhi-dish.jpg",
      store: null,
      availability: "ready",
    },
  },
]);

export const menuProfiles = Object.freeze([
  Object.freeze({
    id: "youzi-pasta",
    brandId: "youzi-pasta",
    lead:
      "把義大利麵做成有湯的吃法，從白醬、青醬、紅醬等風味湯麵，延伸到咖哩、甜點與飲品。",
    menuLead:
      "把義大利麵做成有湯的吃法，從白醬、青醬、紅醬等風味湯麵，延伸到咖哩、甜點與飲品。",
    menuGroups: Object.freeze([
      Object.freeze({ id: "soup-pasta", title: "義式湯麵", categoryIds: ["soup-pasta"] }),
      Object.freeze({ id: "other-dishes", title: "其他餐點", categoryIds: ["curry", "desserts-drinks"] }),
    ]),
    categories: Object.freeze([
      Object.freeze({
        id: "soup-pasta",
        title: "義式湯麵",
        description: "白醬、青醬、紅醬與其他風味湯麵。",
      }),
      Object.freeze({ id: "curry", title: "咖哩" }),
      Object.freeze({ id: "desserts-drinks", title: "甜點與飲品" }),
    ]),
    image: Object.freeze({
      src: "/assets/brand-media/youzi-shared-yellow-table.jpg",
      width: 1450,
      height: 1051,
      alt: "有籽義麵的湯麵、咖哩與甜點餐桌",
    }),
    images: Object.freeze([
      Object.freeze({
        src: "/assets/brand-media/youzi-shared-yellow-table.jpg",
        width: 1450,
        height: 1051,
        alt: "有籽義麵的湯麵、咖哩與甜點餐桌",
      }),
      Object.freeze({
        src: "/assets/brand-media/youzi-soup-pasta-2200.jpg",
        width: 2200,
        height: 1466,
        alt: "有籽義麵的白醬風味義式湯麵",
      }),
      Object.freeze({
        src: "/assets/brand-media/youzi-dessert.jpg",
        width: 1200,
        height: 798,
        alt: "有籽義麵的造型甜點",
      }),
    ]),
    cta: Object.freeze({
      label: "查看有籽義麵官方菜單",
      href: officialLinks.youziMenu,
      external: true,
    }),
    verification: Object.freeze({ kind: "official-website", url: officialLinks.youziWebsite }),
  }),
  Object.freeze({
    id: "zhimayouzi",
    brandId: "zhimayouzi",
    lead:
      "餐點現點現做，官方菜單依季節限定、精選套餐、基本套餐，以及單品料理與外帶便當整理。",
    menuLead:
      "餐點現點現做，官方菜單依季節限定、精選套餐、基本套餐，以及單品料理與外帶便當整理。",
    menuGroups: Object.freeze([
      Object.freeze({ id: "set-menus", title: "套餐", categoryIds: ["seasonal", "selected", "classic"] }),
      Object.freeze({ id: "a-la-carte-takeaway", title: "單點與外帶", categoryIds: ["a-la-carte-takeaway"] }),
    ]),
    categories: Object.freeze([
      Object.freeze({
        id: "seasonal",
        title: "季節限定",
        description: "供應內容會隨季節調整，請以官方菜單為準。",
      }),
      Object.freeze({ id: "selected", title: "精選套餐" }),
      Object.freeze({ id: "classic", title: "基本套餐" }),
      Object.freeze({ id: "a-la-carte-takeaway", title: "單品料理／外帶便當" }),
    ]),
    image: Object.freeze({
      src: "/assets/brand-media/zhimayouzi-brand-showcase.jpg",
      width: 1883,
      height: 1256,
      alt: "芝麻有籽的日式豬排與炸蝦套餐",
    }),
    images: Object.freeze([
      Object.freeze({
        src: "/assets/brand-media/zhimayouzi-brand-showcase.jpg",
        width: 1883,
        height: 1256,
        alt: "芝麻有籽的日式豬排與炸蝦套餐",
      }),
      Object.freeze({
        src: "/assets/brand-media/zhi-crispy-set.jpg",
        width: 1551,
        height: 1240,
        alt: "芝麻有籽的酥炸豬排與炸蝦拼盤",
      }),
      Object.freeze({
        src: "/assets/brand-media/zhi-frying-detail.jpg",
        width: 1256,
        height: 1883,
        alt: "芝麻有籽現炸餐點的料理過程",
      }),
    ]),
    cta: Object.freeze({
      label: "查看芝麻有籽官方菜單",
      href: officialLinks.zhimayouziMenu,
      external: true,
    }),
    verification: Object.freeze({ kind: "official-menu", url: officialLinks.zhimayouziMenu }),
  }),
  Object.freeze({
    id: "youhaoduozhi",
    brandId: "youhaoduozhi",
    lead:
      "從咖哩豬排、暖心烏龍麵到韓式炸雞、麻糬燒與冰淇淋；完整供應內容請以新豐店官方 Facebook 為準。",
    menuLead:
      "從咖哩豬排、暖心烏龍麵到韓式炸雞、麻糬燒與冰淇淋；完整供應內容請以新豐店官方 Facebook 為準。",
    menuGroups: Object.freeze([
      Object.freeze({ id: "savory", title: "鹹食", categoryIds: ["curry-tonkatsu-udon", "korean-fried-chicken"] }),
      Object.freeze({ id: "sweets", title: "點心與甜品", categoryIds: ["mochi-ice-cream"] }),
    ]),
    categories: Object.freeze([
      Object.freeze({ id: "curry-tonkatsu-udon", title: "咖哩豬排與烏龍麵" }),
      Object.freeze({ id: "korean-fried-chicken", title: "韓式炸雞" }),
      Object.freeze({ id: "mochi-ice-cream", title: "麻糬燒與冰淇淋" }),
    ]),
    image: Object.freeze({
      src: "/assets/brand-media/youhaoduozhi-dish.jpg",
      width: 1280,
      height: 720,
      alt: "有好多籽的咖哩豬排餐點",
    }),
    images: Object.freeze([
      Object.freeze({
        src: "/assets/brand-media/youhaoduozhi-dish.jpg",
        width: 1280,
        height: 720,
        alt: "有好多籽的咖哩豬排餐點",
      }),
      Object.freeze({
        src: "/assets/brand-media/youhaoduozhi-notice-2026-07-11.jpg",
        width: 1080,
        height: 1079,
        alt: "有好多籽 2026 年 7 月 11 日營業公告",
      }),
      Object.freeze({
        src: "/assets/brand-media/youhaoduozhi-logo.jpg",
        width: 361,
        height: 361,
        alt: "有好多籽品牌標誌",
      }),
    ]),
    cta: Object.freeze({
      label: "查看有好多籽官方 Facebook",
      href: officialLinks.youhaoduozhiFacebook,
      external: true,
    }),
    verification: Object.freeze({ kind: "official-facebook", url: officialLinks.youhaoduozhiFacebook }),
  }),
]);

export const pageVisuals = Object.freeze({
  about: Object.freeze({
    src: "/assets/brand-media/zhi-shared-table.jpg",
    width: 1212,
    height: 1704,
    alt: "芝麻有籽多款現炸餐點的俯視餐桌照",
  }),
  brands: Object.freeze({
    src: "/assets/brand-media/youzi-shared-yellow-table.jpg",
    width: 1450,
    height: 1051,
    alt: "有籽義麵多道餐點的俯視餐桌照",
  }),
  locations: Object.freeze({
    src: "/assets/brand-media/youzi-branch-wenxin-full.jpg",
    width: 1600,
    height: 1064,
    alt: "有籽義麵竹北文信店的用餐空間",
  }),
  news: Object.freeze({
    src: "/assets/brand-media/youhaoduozhi-notice-2026-07-11.jpg",
    width: 1080,
    height: 1079,
    alt: "有好多籽官方營業公告",
  }),
  careers: Object.freeze({
    src: "/assets/brand-media/youzi-kitchen.webp",
    width: 1110,
    height: 1474,
    alt: "有籽義麵門市廚房工作空間",
  }),
});

export const recruitmentSources = Object.freeze([
  {
    id: "1111",
    platform: "1111 人力銀行",
    employer: "家岑譽餐飲有限公司",
    url: officialLinks.jiaCenYu1111,
    embedUrl: officialLinks.jiaCenYu1111Embed,
    brandIds: ["youzi-pasta", "zhimayouzi"],
  },
  {
    id: "104",
    platform: "104 人力銀行",
    employer: "永緹商行",
    url: officialLinks.yongTi104,
    embedUrl: null,
    brandIds: ["youzi-pasta", "zhimayouzi", "youhaoduozhi"],
  },
  {
    id: "yes123",
    platform: "yes123 求職網",
    employer: "家岑譽餐飲有限公司",
    url: officialLinks.jiaCenYuYes123,
    embedUrl: null,
    brandIds: ["youzi-pasta", "zhimayouzi"],
  },
]);

const yooziHours = Object.freeze({
  kind: "daily",
  periods: [{ open: "11:00", close: "20:00" }],
  sourceUrl: officialLinks.youziWebsite,
});

const zhimayouziHours = Object.freeze({
  kind: "split-week",
  schedules: [
    {
      id: "weekday",
      days: ["monday", "tuesday", "wednesday", "thursday", "friday"],
      periods: [
        { open: "11:10", close: "14:00" },
        { open: "17:00", close: "20:40" },
      ],
    },
    {
      id: "weekend-holiday",
      days: ["saturday", "sunday", "public-holiday"],
      periods: [
        { open: "11:10", close: "15:00" },
        { open: "17:00", close: "20:30" },
      ],
    },
  ],
  sourceUrl: officialLinks.zhimayouziWebsite,
});

export const locations = Object.freeze([
  {
    id: "youzi-wenxin",
    brandId: "youzi-pasta",
    canonicalName: "竹北文信店",
    publicBrandName: "有籽義麵",
    regionId: "hsinchu-county",
    city: "新竹縣",
    district: "竹北市",
    address: "新竹縣竹北市文信路383號",
    phone: "03-558-5385",
    phoneHref: "tel:035585385",
    mapQuery: "新竹縣竹北市文信路383號",
    hours: yooziHours,
    website: officialLinks.youziWebsite,
    facebook: officialLinks.youziWenxinFacebook,
    media: "/assets/brand-media/zhi-hero-table.jpg",
  },
  {
    id: "youzi-changchun",
    brandId: "youzi-pasta",
    canonicalName: "新竹長春店",
    publicBrandName: "有籽義麵",
    regionId: "hsinchu-city",
    city: "新竹市",
    district: "東區",
    address: "新竹市東區長春街123-6號1樓",
    phone: "03-666-1217",
    phoneHref: "tel:036661217",
    mapQuery: "新竹市東區長春街123-6號1樓",
    hours: yooziHours,
    website: officialLinks.youziWebsite,
    facebook: officialLinks.youziHsinchuFacebook,
    media: null,
  },
  {
    id: "youzi-yangmei",
    brandId: "youzi-pasta",
    canonicalName: "楊梅店",
    publicBrandName: "有籽義麵",
    regionId: "taoyuan-city",
    city: "桃園市",
    district: "楊梅區",
    address: "桃園市楊梅區中山北路一段494巷88號",
    phone: "03-485-6268",
    phoneHref: "tel:034856268",
    mapQuery: "桃園市楊梅區中山北路一段494巷88號",
    hours: yooziHours,
    website: officialLinks.youziWebsite,
    facebook: officialLinks.youziYangmeiFacebook,
    media: null,
  },
  {
    id: "zhimayouzi-zhubei",
    brandId: "zhimayouzi",
    canonicalName: "竹北店",
    publicBrandName: "芝麻柚子日式豬排餐廳",
    regionId: "hsinchu-county",
    city: "新竹縣",
    district: "竹北市",
    address: "新竹縣竹北市光明一路490號",
    phone: "03-558-7360",
    phoneHref: "tel:035587360",
    mapQuery: "新竹縣竹北市光明一路490號",
    hours: zhimayouziHours,
    website: officialLinks.zhimayouziWebsite,
    facebook: officialLinks.zhimayouziFacebook,
    media: null,
  },
  {
    id: "zhimayouzi-taoyuan",
    brandId: "zhimayouzi",
    canonicalName: "桃園店",
    publicBrandName: "芝麻有籽日式豬排餐廳",
    regionId: "taoyuan-city",
    city: "桃園市",
    district: "桃園區",
    address: "桃園市桃園區同德十一街145號",
    phone: "03-358-6268",
    phoneHref: "tel:033586268",
    mapQuery: "桃園市桃園區同德十一街145號",
    hours: zhimayouziHours,
    website: officialLinks.zhimayouziWebsite,
    facebook: officialLinks.zhimayouziFacebook,
    media: null,
  },
  {
    id: "youhaoduozhi-xinfeng",
    brandId: "youhaoduozhi",
    canonicalName: "新豐店",
    publicBrandName: "有好多籽",
    regionId: "hsinchu-county",
    city: "新竹縣",
    district: "新豐鄉",
    address: "新竹縣新豐鄉尚仁街62號",
    phone: "03-559-6299",
    phoneHref: "tel:035596299",
    mapQuery: "新竹縣新豐鄉尚仁街62號",
    hours: {
      kind: "official-notice",
      sourceUrl: officialLinks.youhaoduozhiFacebook,
    },
    website: null,
    facebook: officialLinks.youhaoduozhiFacebook,
    media: "/assets/brand-media/zhi-shared-table.jpg",
  },
]);

export const updates = Object.freeze([
  {
    id: "youzi-opening",
    brandId: "youzi-pasta",
    locationId: null,
    type: "notice",
    date: "2026-07-11",
    verified: true,
    source: { kind: "official-facebook", url: officialLinks.youziJuly11Post },
    media: "/assets/brand-media/youzi-shared-yellow-table.jpg",
  },
  {
    id: "zhimayouzi-weather",
    brandId: "zhimayouzi",
    locationId: null,
    type: "notice",
    date: "2026-07-11",
    verified: true,
    source: { kind: "official-facebook", url: officialLinks.zhimayouziJuly11Post },
    media: "/assets/brand-media/zhi-sandwiches.jpg",
  },
  {
    id: "normal-opening",
    brandId: "youhaoduozhi",
    locationId: "youhaoduozhi-xinfeng",
    type: "notice",
    date: "2026-07-11",
    verified: true,
    source: { kind: "official-facebook", url: officialLinks.youhaoduozhiJuly11Post },
    media: "/assets/brand-media/youhaoduozhi-notice-2026-07-11.jpg",
  },
  {
    id: "recruitment",
    brandId: null,
    locationId: null,
    type: "recruitment",
    date: "2026-07-31",
    verified: true,
    source: { kind: "official-recruitment", url: officialLinks.jiaCenYu1111 },
    media: "/assets/brand-media/zhi-frying-detail.jpg",
  },
]);

const locationCountByBrand = Object.fromEntries(
  brands.map((brand) => [
    brand.id,
    locations.filter((location) => location.brandId === brand.id).length,
  ]),
);

export const siteMetrics = Object.freeze({
  brandCount: brands.length,
  locationCount: locations.length,
  regionCount: new Set(locations.map((location) => location.regionId)).size,
  officialWebsiteCount: brands.filter((brand) => Boolean(brand.website)).length,
  updateCount: updates.length,
  locationCountByBrand: Object.freeze(locationCountByBrand),
});

const rawCopyByLocale = {
  "zh-TW": {
    meta: {
      title: "國宸餐飲｜旗下品牌與門市資訊",
      description:
        "從有籽義麵、芝麻有籽到有好多籽，查看餐點特色、門市地址、電話、營業時間與品牌最新公告。",
    },
    nav: {
      home: "首頁",
      about: "品牌故事",
      brands: "菜單介紹",
      locations: "門市據點",
      news: "最新消息",
      careers: "加入我們",
      contact: "聯絡我們",
      privacy: "隱私權說明",
    },
    ui: {
      skipToContent: "跳到主要內容",
      openMenu: "開啟選單",
      closeMenu: "關閉選單",
      changeLanguage: "切換語言",
      backToTop: "回到頁首",
      learnMore: "了解更多",
      visitWebsite: "前往品牌官網",
      viewMenu: "查看菜單",
      officialFacebook: "官方 Facebook",
      callStore: "致電門市",
      openMap: "開啟地圖",
      allBrands: "全部品牌",
      allRegions: "全部地區",
      address: "地址",
      phone: "電話",
      hours: "營業時間",
      publishedOn: "公告日期",
      evergreen: "常態資訊",
      latestInformation: "查看最新資訊",
      openingNotice: "營業公告",
      recruitment: "人才招募",
      menuGuide: "菜單推薦",
      temporaryChangeNotice: "臨時營業異動請以品牌最新公告為準。",
      jobChangeNotice: "職缺內容與招募狀態可能異動，應徵前請再次確認。",
      hoursDaily: "每日 {periods}",
      hoursWeekday: "週一至週五 {periods}",
      hoursWeekendHoliday: "週六、週日及國定假日 {periods}",
      hoursFacebook: "營業時間依官方 Facebook 公告",
    },
    metricLabels: {
      brands: "營運品牌",
      locations: "營運門市",
      regions: "服務縣市",
      officialWebsites: "品牌官網",
    },
    pages: {
      home: {
        eyebrow: "新竹・桃園餐飲據點",
        title: "今天想吃義式湯麵、日式豬排，還是來一份暖心烏龍麵？",
        body:
          "國宸餐飲旗下共有 {brandCount} 個品牌、{locationCount} 間營運門市，分布於新竹市、新竹縣與桃園市。從這裡查看餐點特色、找門市，或前往各品牌官方管道確認最新公告。",
        primaryAction: "認識旗下品牌",
        secondaryAction: "找一間門市",
        brandsHeading: "{brandCount} 種不同的用餐選擇",
        locationsHeading: "從新竹到桃園，找離你最近的門市",
        newsHeading: "門市公告與菜單資訊",
      },
      about: {
        eyebrow: "{brandCount} 個品牌・{locationCount} 間門市",
        title: "從一碗有湯的義麵、一份現點現炸的豬排，到新豐的親子餐桌。",
        body:
          "有籽義麵、芝麻有籽與有好多籽，從新竹走到桃園，分別把義式湯麵、日式豬排與一家人都能坐下來吃的餐點做好。這裡記錄三個品牌如何端出各自的日常。",
        action: "認識三個品牌",
      },
      brands: {
        eyebrow: "今天想吃什麼？",
        title: "義式湯麵、現點現炸豬排，還是新豐的暖心烏龍麵？",
        body:
          "先依食慾選品牌，再連到官方菜單或 Facebook 確認當日供應。這裡只整理品牌已公開的餐點方向，不替門市標示未確認的價格。",
        action: "開始看菜單",
      },
      locations: {
        eyebrow: "{locationCount} 間門市・{regionCount} 個服務縣市",
        title: "從新竹到桃園，找到今天最近的一桌。",
        body:
          "依品牌或地區查看地址、電話與固定營業時間；連假、天候與臨時調整，出發前請再確認品牌最新公告。",
        action: "尋找最近門市",
      },
      news: {
        eyebrow: "品牌與門市公告",
        title: "今天有沒有營業、哪間店有新消息，先在這裡確認。",
        body:
          "彙整三個品牌的官方 Facebook 公告、營業異動與招募資訊；每則消息都附原始來源與日期，方便你確認最新狀態。",
        action: "查看最新公告",
      },
      careers: {
        eyebrow: "門市夥伴招募",
        title: "把每一份現做，也做成值得投入的工作。",
        body:
          "依品牌與地區查看 1111、104、yes123 與官方 Facebook 公開職缺；班別、薪資與招募狀態，以招募平台最新內容為準。",
        action: "查看目前職缺",
      },
      contact: {
        eyebrow: "聯絡我們",
        title: "訂位、餐點與營業問題，直接聯絡門市最快。",
        body:
          "門市頁提供各店地址與電話；菜單、連假營業及臨時異動，可由品牌官網或官方 Facebook 查詢。公司正式聯絡資料確認後再另行公布。",
        action: "前往門市據點",
      },
      privacy: {
        eyebrow: "隱私權說明",
        title: "本網站目前提供品牌與門市資訊，不設會員或表單。",
        body:
          "本站目前沒有會員、聯絡表單、線上訂位或付款功能。首頁與最新消息頁會載入 Facebook 官方動態，人才招募頁會載入 1111 官方職缺同步內容；瀏覽器因此會直接連線至 Meta 與 1111。",
        action: "回到首頁",
      },
      notFound: {
        eyebrow: "404",
        title: "找不到這個頁面。",
        body: "網址可能已變更或輸入有誤，請回到首頁重新選擇內容。",
        action: "回到首頁",
      },
    },
    brands: {
      "youzi-pasta": {
        name: "有籽義麵",
        category: "義式湯麵",
        summary: "把義大利麵做成有湯的吃法，也提供咖哩、甜點與飲品。",
        description:
          "有籽義麵以義式風味結合台灣湯食文化，菜單從白醬、青醬、紅醬與風味湯麵，延伸到咖哩、甜點與飲品。",
        features: ["義式湯麵", "咖哩", "甜點與飲品"],
        mediaAlt: "有籽義麵的湯麵與餐點",
      },
      zhimayouzi: {
        name: "芝麻有籽（芝麻柚子）",
        category: "日式豬排",
        summary: "日式豬排餐點現點現做，另有單品與外帶便當。",
        description:
          "芝麻有籽提供季節限定、精選與基本套餐，也有單品及外帶便當。餐點現點現做，官方菜單建議預留 10 至 30 分鐘。",
        features: ["現點現做", "豬排套餐與單品", "外帶便當"],
        mediaAlt: "芝麻有籽的日式豬排套餐",
      },
      youhaoduozhi: {
        name: "有好多籽",
        category: "親子友善餐廳",
        summary: "從鹹食到甜點都能選，官方介紹標示為親子友善。",
        description:
          "從酥脆咖哩豬排、暖心烏龍麵到韓式炸雞、沐吉麻糬燒與冰淇淋；親子友善。",
        features: ["咖哩豬排與烏龍麵", "韓式炸雞", "麻糬燒與冰淇淋"],
        mediaAlt: "有好多籽的咖哩豬排餐點",
      },
    },
    locations: {
      "youzi-wenxin": { displayName: "有籽義麵｜竹北文信店" },
      "youzi-changchun": { displayName: "有籽義麵｜新竹長春店" },
      "youzi-yangmei": { displayName: "有籽義麵｜楊梅店" },
      "zhimayouzi-zhubei": { displayName: "芝麻柚子日式豬排餐廳｜竹北店" },
      "zhimayouzi-taoyuan": { displayName: "芝麻有籽日式豬排餐廳｜桃園店" },
      "youhaoduozhi-xinfeng": { displayName: "有好多籽｜新豐店" },
    },
    updates: {
      "youzi-opening": {
        category: "營業公告",
        title: "有籽義麵三間門市 7 月 11 日正常營業",
        summary:
          "有籽義麵公告竹北文信、新竹長春與楊梅三間門市於 7 月 11 日正常營業；後續如有臨時異動，請以各店最新公告為準。",
        linkLabel: "查看有籽義麵原始貼文",
      },
      "zhimayouzi-weather": {
        category: "營業公告",
        title: "芝麻柚子 7 月 11 日颱風營業調整",
        summary:
          "因應颱風，竹北店於 7 月 11 日暫停營業一天，桃園店正常營業。此為當日公告；目前營業資訊請以品牌最新貼文為準。",
        linkLabel: "查看芝麻柚子原始貼文",
      },
      "normal-opening": {
        category: "營業公告",
        title: "有好多籽新豐店 7 月 11 日正常營業",
        summary:
          "有好多籽新豐店公告 7 月 11 日正常營業並接受提前預約；後續如有臨時異動，請以官方 Facebook 最新貼文為準。",
        linkLabel: "查看有好多籽原始貼文",
      },
      recruitment: {
        category: "人才招募",
        title: "家岑譽餐飲體系招募門市夥伴",
        summary:
          "1111 官方職缺同步頁目前列出有籽義麵、芝麻有籽與芝麻柚子的正職及兼職；有好多籽則可查看 104 與官方 Facebook，應徵前請確認最新內容。",
        linkLabel: "查看家岑譽全部職缺",
      },
    },
  },

  en: {
    meta: {
      title: "國宸餐飲 | Restaurant brands and locations",
      description:
        "Explore Yoozi Pasta, Zhimayouzi and 有好多籽, with verified menus, addresses, phone numbers, opening information and brand updates.",
    },
    nav: {
      home: "Home",
      about: "About",
      brands: "Our brands",
      locations: "Locations",
      news: "Updates",
      careers: "Careers",
      contact: "Contact",
      privacy: "Privacy",
    },
    ui: {
      skipToContent: "Skip to main content",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      changeLanguage: "Change language",
      backToTop: "Back to top",
      learnMore: "Learn more",
      visitWebsite: "Visit official website",
      viewMenu: "View menu",
      officialFacebook: "Official Facebook",
      callStore: "Call this location",
      openMap: "Open in maps",
      allBrands: "All brands",
      allRegions: "All areas",
      address: "Address",
      phone: "Phone",
      hours: "Opening hours",
      publishedOn: "Published",
      evergreen: "Menu information",
      latestInformation: "View the latest information",
      openingNotice: "Opening notice",
      recruitment: "Recruitment",
      menuGuide: "Menu guide",
      temporaryChangeNotice: "Check the latest brand notice for temporary opening changes.",
      jobChangeNotice: "Roles and recruitment status may change; check again before applying.",
      hoursDaily: "Daily {periods}",
      hoursWeekday: "Monday to Friday {periods}",
      hoursWeekendHoliday: "Saturday, Sunday and public holidays {periods}",
      hoursFacebook: "See official Facebook for opening hours",
    },
    metricLabels: {
      brands: "Restaurant brands",
      locations: "Operating locations",
      regions: "Cities and counties",
      officialWebsites: "Official brand websites",
    },
    pages: {
      home: {
        eyebrow: "Restaurants in Hsinchu and Taoyuan",
        title: "Soup pasta, Japanese tonkatsu, or a warm bowl of udon—what sounds good today?",
        body:
          "國宸餐飲 operates {brandCount} brands and {locationCount} restaurants across Hsinchu City, Hsinchu County and Taoyuan City. Explore the food, find a nearby location or check each brand’s official channel before you visit.",
        primaryAction: "Explore our brands",
        secondaryAction: "Find a location",
        brandsHeading: "{brandCount} different ways to dine",
        locationsHeading: "Find your nearest restaurant",
        newsHeading: "Store notices and menu information",
      },
      about: {
        eyebrow: "About",
        title: "From soup pasta and Japanese tonkatsu to a family-friendly restaurant in Xinfeng.",
        body:
          "We operate Yoozi Pasta, Zhimayouzi and 有好多籽, with {locationCount} restaurants across {regionCount} cities and counties. From soup pasta and tonkatsu to family-style dishes, each brand has a clear menu of its own.",
        action: "Explore our brands",
      },
      brands: {
        eyebrow: "Our brands",
        title: "Start with what you feel like eating today.",
        body:
          "Yoozi Pasta serves soup pasta, curry, desserts and drinks. Zhimayouzi specialises in made-to-order Japanese tonkatsu. 有好多籽 serves curry tonkatsu, udon, Korean fried chicken and desserts. Use each brand’s official channel for current menus and notices.",
        action: "View brands and food",
      },
      locations: {
        eyebrow: "Locations",
        title: "Find a restaurant near you.",
        body:
          "Filter {locationCount} restaurants by brand or area, then view the address, phone number and regular opening information. Before travelling on a holiday or during severe weather, check the brand’s latest notice.",
        action: "View all locations",
      },
      news: {
        eyebrow: "Updates",
        title: "Opening notices, menu picks and recruitment.",
        body:
          "Official Facebook timelines from each brand appear below and update automatically. Temporary closures, sold-out dishes and recruitment status may still change; follow the post and restaurant notice.",
        action: "View updates",
      },
      careers: {
        eyebrow: "Careers",
        title: "Interested in joining a restaurant team? Start with the latest brand notice.",
        body:
          "The official 1111 job-sync page for 家岑譽餐飲有限公司 shows current openings for Yoozi Pasta, Zhimayouzi and 芝麻柚子. Links to 104, yes123 and 有好多籽’s official Facebook are also provided.",
        action: "View recruitment updates",
      },
      contact: {
        eyebrow: "Contact",
        title: "For reservations, dishes and opening questions, contact the restaurant directly.",
        body:
          "The locations page lists each restaurant’s address and phone number. Use the official website or Facebook for menus, holiday opening and temporary changes. Corporate contact details will be added once confirmed.",
        action: "Go to locations",
      },
      privacy: {
        eyebrow: "Privacy",
        title: "This website currently provides brand and location information without accounts or forms.",
        body:
          "This site has no accounts, contact form, online booking or payment. The home and news pages load official Facebook timelines, while the careers page loads 1111 Job Bank’s live listings, so your browser connects directly to Meta and 1111.",
        action: "Back to home",
      },
      notFound: {
        eyebrow: "404",
        title: "We could not find that page.",
        body: "The address may have changed or been entered incorrectly. Return home and choose another page.",
        action: "Back to home",
      },
    },
    brands: {
      "youzi-pasta": {
        name: "Yoozi Pasta",
        category: "Italian-style soup pasta",
        summary: "Pasta served in broth, alongside curry, desserts and drinks.",
        description:
          "Yoozi Pasta brings Italian flavours together with Taiwan’s soup culture. Its menu spans cream, pesto, tomato and other soup pasta styles, plus curry, desserts and drinks.",
        features: ["Soup pasta", "Curry", "Desserts and drinks"],
        mediaAlt: "Soup pasta and dishes from Yoozi Pasta",
      },
      zhimayouzi: {
        name: "Zhimayouzi (芝麻有籽 / 芝麻柚子)",
        category: "Japanese tonkatsu",
        summary: "Made-to-order Japanese tonkatsu, à la carte dishes and takeaway bentos.",
        description:
          "Zhimayouzi offers seasonal, selected and classic set meals, plus à la carte dishes and takeaway bentos. Food is cooked to order; the official menu advises allowing 10 to 30 minutes.",
        features: ["Made to order", "Tonkatsu sets and à la carte", "Takeaway bentos"],
        mediaAlt: "A Japanese tonkatsu set from Zhimayouzi",
      },
      youhaoduozhi: {
        name: "有好多籽",
        category: "Family-friendly restaurant",
        summary: "A family-friendly choice with savoury dishes, snacks and desserts.",
        description:
          "Its official introduction features crisp curry tonkatsu, warming udon, Korean fried chicken, 沐吉麻糬燒 and ice cream, and describes the restaurant as family-friendly.",
        features: ["Curry tonkatsu and udon", "Korean fried chicken", "Mochi treats and ice cream"],
        mediaAlt: "Curry tonkatsu served at 有好多籽",
      },
    },
    locations: {
      "youzi-wenxin": { displayName: "Yoozi Pasta — Zhubei Wenxin" },
      "youzi-changchun": { displayName: "Yoozi Pasta — Hsinchu Changchun" },
      "youzi-yangmei": { displayName: "Yoozi Pasta — Yangmei" },
      "zhimayouzi-zhubei": { displayName: "Zhimayouzi Japanese Tonkatsu — Zhubei" },
      "zhimayouzi-taoyuan": { displayName: "Zhimayouzi Japanese Tonkatsu — Taoyuan" },
      "youhaoduozhi-xinfeng": { displayName: "有好多籽 — Xinfeng" },
    },
    updates: {
      "youzi-opening": {
        category: "Opening notice",
        title: "Three Yoozi Pasta restaurants opened as usual on 11 July",
        summary:
          "Yoozi Pasta announced regular opening at Zhubei Wenxin, Hsinchu Changchun and Yangmei on 11 July. Check each restaurant’s latest notice for later temporary changes.",
        linkLabel: "View the original Yoozi Pasta post",
      },
      "zhimayouzi-weather": {
        category: "Opening notice",
        title: "Zhimayouzi adjusted opening on 11 July due to the typhoon",
        summary:
          "The Zhubei restaurant closed for the day while Taoyuan opened as usual. This records the 11 July notice; check the latest brand post for current opening information.",
        linkLabel: "View the original Zhimayouzi post",
      },
      "normal-opening": {
        category: "Opening notice",
        title: "有好多籽 Xinfeng opened as usual on 11 July",
        summary:
          "有好多籽 Xinfeng announced regular opening and accepted advance reservations on 11 July. Check its latest Facebook post for later temporary changes.",
        linkLabel: "View the original 有好多籽 post",
      },
      recruitment: {
        category: "Recruitment",
        title: "Restaurant recruitment across the 家岑譽餐飲 group",
        summary:
          "1111’s official live listings currently include full- and part-time roles for Yoozi Pasta, Zhimayouzi and 芝麻柚子. For 有好多籽, use 104 or its official Facebook and confirm the latest details before applying.",
        linkLabel: "View all 家岑譽 openings",
      },
    },
  },

  ja: {
    meta: {
      title: "國宸餐飲｜飲食ブランド・店舗情報",
      description:
        "有籽義麵、芝麻有籽、有好多籽の料理、店舗、営業時間、公式情報をご案内します。",
    },
    nav: {
      home: "ホーム",
      about: "会社情報",
      brands: "ブランド",
      locations: "店舗情報",
      news: "最新情報",
      careers: "採用情報",
      contact: "お問い合わせ",
      privacy: "プライバシー",
    },
    ui: {
      skipToContent: "本文へ移動",
      openMenu: "メニューを開く",
      closeMenu: "メニューを閉じる",
      changeLanguage: "言語を変更",
      backToTop: "ページ上部へ",
      learnMore: "詳しく見る",
      visitWebsite: "公式サイトを見る",
      viewMenu: "メニューを見る",
      officialFacebook: "公式Facebook",
      callStore: "店舗に電話する",
      openMap: "地図で開く",
      allBrands: "すべてのブランド",
      allRegions: "すべてのエリア",
      address: "住所",
      phone: "電話番号",
      hours: "営業時間",
      publishedOn: "公開日",
      evergreen: "常設情報",
      latestInformation: "最新情報を見る",
      openingNotice: "営業案内",
      recruitment: "採用情報",
      menuGuide: "メニュー案内",
      temporaryChangeNotice: "臨時の営業時間変更は、各ブランドの最新情報をご確認ください。",
      jobChangeNotice: "募集内容や受付状況は変更される場合があります。応募前に再度ご確認ください。",
      hoursDaily: "毎日 {periods}",
      hoursWeekday: "月曜日〜金曜日 {periods}",
      hoursWeekendHoliday: "土曜日・日曜日・祝日 {periods}",
      hoursFacebook: "営業時間は公式Facebookのお知らせをご確認ください",
    },
    metricLabels: {
      brands: "運営ブランド",
      locations: "営業店舗",
      regions: "出店エリア",
      officialWebsites: "ブランド公式サイト",
    },
    pages: {
      home: {
        eyebrow: "新竹・桃園のレストラン",
        title: "スープパスタ、とんかつ、それとも温かいうどん。今日は何を食べますか？",
        body:
          "國宸餐飲は{brandCount}ブランド、{locationCount}店舗を新竹市・新竹県・桃園市で運営しています。料理を選び、お近くの店舗を探し、来店前にブランドの公式情報をご確認いただけます。",
        primaryAction: "ブランドを見る",
        secondaryAction: "店舗を探す",
        brandsHeading: "{brandCount}ブランドの異なる味わい",
        locationsHeading: "新竹・桃園からお近くの店舗を探す",
        newsHeading: "店舗のお知らせとメニュー情報",
      },
      about: {
        eyebrow: "会社情報",
        title: "スープパスタ、とんかつ、新豐の家族連れにやさしいレストラン。",
        body:
          "有籽義麵、芝麻有籽、有好多籽を運営し、{regionCount}エリアに{locationCount}店舗があります。スープパスタ、とんかつ、家族で楽しめる料理まで、各ブランドが明確なメニューを展開しています。",
        action: "ブランドを見る",
      },
      brands: {
        eyebrow: "ブランド",
        title: "まずは今日食べたい料理からお選びください。",
        body:
          "有籽義麵はスープパスタ、カレー、デザート、ドリンクを提供。芝麻有籽は注文後に調理するとんかつが中心です。有好多籽ではカレーとんかつ、うどん、韓国風フライドチキン、デザートを楽しめます。",
        action: "ブランドと料理を見る",
      },
      locations: {
        eyebrow: "店舗情報",
        title: "お近くの店舗を探す。",
        body:
          "{locationCount}店舗をブランドやエリアで絞り込み、住所、電話番号、通常の営業時間を確認できます。祝日や悪天候の日は、来店前に各ブランドの最新情報をご確認ください。",
        action: "すべての店舗を見る",
      },
      news: {
        eyebrow: "最新情報",
        title: "営業案内、メニュー、採用情報。",
        body:
          "各ブランドのFacebook公式タイムラインをそのまま表示し、自動更新します。臨時休業、売り切れ、募集状況は変わる場合があるため、投稿と店舗案内をご確認ください。",
        action: "最新情報を見る",
      },
      careers: {
        eyebrow: "採用情報",
        title: "店舗で働きたい方は、最新の募集情報をご確認ください。",
        body:
          "家岑譽餐飲有限公司の1111公式求人同期ページでは、有籽義麵、芝麻有籽、芝麻柚子の求人を確認できます。104、yes123、有好多籽の公式Facebookも案内しています。",
        action: "採用情報を見る",
      },
      contact: {
        eyebrow: "お問い合わせ",
        title: "予約、料理、営業時間については店舗へ直接お問い合わせください。",
        body:
          "店舗ページに住所と電話番号を掲載しています。メニュー、祝日の営業、臨時変更は公式サイトまたはFacebookをご確認ください。会社の正式な連絡先は確認後に掲載します。",
        action: "店舗情報を見る",
      },
      privacy: {
        eyebrow: "プライバシー",
        title: "現在のサイトはブランド・店舗情報を提供し、会員機能やフォームは設けていません。",
        body:
          "会員登録、問い合わせフォーム、オンライン予約、決済機能はありません。ホームとお知らせページはFacebook公式タイムラインを、採用ページは1111公式求人を読み込むため、ブラウザーからMetaと1111へ直接接続します。",
        action: "ホームへ戻る",
      },
      notFound: {
        eyebrow: "404",
        title: "ページが見つかりません。",
        body: "URLが変更されたか、入力が正しくない可能性があります。ホームへお戻りください。",
        action: "ホームへ戻る",
      },
    },
    brands: {
      "youzi-pasta": {
        name: "有籽義麵",
        category: "スープパスタ",
        summary: "パスタをスープ仕立てで楽しみ、カレー、デザート、ドリンクも選べます。",
        description:
          "イタリアの味わいと台湾のスープ食文化を組み合わせ、クリーム、バジル、トマトなどのスープパスタに加え、カレー、デザート、ドリンクを提供しています。",
        features: ["スープパスタ", "カレー", "デザート・ドリンク"],
        mediaAlt: "有籽義麵のスープパスタと料理",
      },
      zhimayouzi: {
        name: "芝麻有籽（芝麻柚子）",
        category: "日式とんかつ",
        summary: "注文後に調理する日式とんかつ、単品料理、テイクアウト弁当。",
        description:
          "季節限定、厳選、定番の各セット、単品、テイクアウト弁当を提供しています。注文後に調理するため、公式メニューでは10〜30分ほどの時間を見込むよう案内しています。",
        features: ["注文後に調理", "とんかつセット・単品", "テイクアウト弁当"],
        mediaAlt: "芝麻有籽の日式とんかつ定食",
      },
      youhaoduozhi: {
        name: "有好多籽",
        category: "家族連れにやさしいレストラン",
        summary: "食事からデザートまで選べ、公式紹介では家族連れにやさしいお店とされています。",
        description:
          "公式紹介では、サクサクのカレーとんかつ、温かいうどん、韓国風フライドチキン、沐吉麻糬燒、アイスクリームを提供しています。",
        features: ["カレーとんかつ・うどん", "韓国風フライドチキン", "麻糬燒・アイスクリーム"],
        mediaAlt: "有好多籽のカレーとんかつ",
      },
    },
    locations: {
      "youzi-wenxin": { displayName: "有籽義麵｜竹北文信店" },
      "youzi-changchun": { displayName: "有籽義麵｜新竹長春店" },
      "youzi-yangmei": { displayName: "有籽義麵｜楊梅店" },
      "zhimayouzi-zhubei": { displayName: "芝麻柚子 日式とんかつレストラン｜竹北店" },
      "zhimayouzi-taoyuan": { displayName: "芝麻有籽 日式とんかつレストラン｜桃園店" },
      "youhaoduozhi-xinfeng": { displayName: "有好多籽｜新豐店" },
    },
    updates: {
      "youzi-opening": {
        category: "営業案内",
        title: "有籽義麵の3店舗は7月11日に通常営業",
        summary:
          "竹北文信店、新竹長春店、楊梅店は7月11日に通常営業と案内されました。その後の臨時変更は各店舗の最新情報をご確認ください。",
        linkLabel: "有籽義麵の元投稿を見る",
      },
      "zhimayouzi-weather": {
        category: "営業案内",
        title: "芝麻柚子 7月11日の台風による営業変更",
        summary:
          "竹北店は臨時休業、桃園店は通常営業となりました。これは7月11日の案内です。現在の営業情報は最新投稿をご確認ください。",
        linkLabel: "芝麻柚子の元投稿を見る",
      },
      "normal-opening": {
        category: "営業案内",
        title: "有好多籽新豐店は7月11日に通常営業",
        summary:
          "7月11日は通常営業し、事前予約も受け付けると案内されました。その後の臨時変更は最新のFacebook投稿をご確認ください。",
        linkLabel: "有好多籽の元投稿を見る",
      },
      recruitment: {
        category: "採用情報",
        title: "家岑譽餐飲グループ 店舗スタッフ募集",
        summary:
          "1111の公式同期ページでは、有籽義麵、芝麻有籽、芝麻柚子の正社員・アルバイト求人を確認できます。有好多籽は104または公式Facebookで最新情報をご確認ください。",
        linkLabel: "家岑譽の求人一覧を見る",
      },
    },
  },

  ko: {
    meta: {
      title: "國宸餐飲｜외식 브랜드 및 매장 정보",
      description:
        "有籽義麵, 芝麻有籽, 有好多籽의 음식, 매장, 영업시간 및 공식 정보를 확인하세요.",
    },
    nav: {
      home: "홈",
      about: "회사 소개",
      brands: "브랜드",
      locations: "매장 안내",
      news: "최신 소식",
      careers: "채용",
      contact: "문의",
      privacy: "개인정보 안내",
    },
    ui: {
      skipToContent: "본문으로 이동",
      openMenu: "메뉴 열기",
      closeMenu: "메뉴 닫기",
      changeLanguage: "언어 변경",
      backToTop: "맨 위로",
      learnMore: "자세히 보기",
      visitWebsite: "공식 웹사이트 보기",
      viewMenu: "메뉴 보기",
      officialFacebook: "공식 Facebook",
      callStore: "매장에 전화하기",
      openMap: "지도에서 열기",
      allBrands: "모든 브랜드",
      allRegions: "모든 지역",
      address: "주소",
      phone: "전화번호",
      hours: "영업시간",
      publishedOn: "게시일",
      evergreen: "상시 정보",
      latestInformation: "최신 정보 보기",
      openingNotice: "영업 안내",
      recruitment: "채용 정보",
      menuGuide: "메뉴 안내",
      temporaryChangeNotice: "임시 영업 변경은 각 브랜드의 최신 공지를 확인해 주세요.",
      jobChangeNotice: "채용 내용과 모집 상태는 바뀔 수 있으니 지원 전에 다시 확인해 주세요.",
      hoursDaily: "매일 {periods}",
      hoursWeekday: "월요일~금요일 {periods}",
      hoursWeekendHoliday: "토요일·일요일·공휴일 {periods}",
      hoursFacebook: "영업시간은 공식 Facebook 공지를 확인해 주세요",
    },
    metricLabels: {
      brands: "운영 브랜드",
      locations: "운영 매장",
      regions: "매장 지역",
      officialWebsites: "브랜드 공식 웹사이트",
    },
    pages: {
      home: {
        eyebrow: "신주·타오위안의 레스토랑",
        title: "수프 파스타, 일본식 돈가스, 따뜻한 우동 중 오늘은 무엇이 당기나요?",
        body:
          "國宸餐飲는 신주시, 신주현, 타오위안시에서 {brandCount}개 브랜드와 {locationCount}개 매장을 운영합니다. 메뉴를 살펴보고 가까운 매장을 찾거나 방문 전 브랜드 공식 공지를 확인할 수 있습니다.",
        primaryAction: "브랜드 살펴보기",
        secondaryAction: "매장 찾기",
        brandsHeading: "{brandCount}개 브랜드의 서로 다른 메뉴",
        locationsHeading: "신주와 타오위안에서 가까운 매장 찾기",
        newsHeading: "매장 공지와 메뉴 정보",
      },
      about: {
        eyebrow: "회사 소개",
        title: "수프 파스타와 일본식 돈가스, 신펑의 가족 친화형 레스토랑까지.",
        body:
          "有籽義麵, 芝麻有籽, 有好多籽를 운영하며 {regionCount}개 지역에 {locationCount}개 매장이 있습니다. 수프 파스타와 돈가스부터 가족이 함께 즐기는 요리까지 각 브랜드가 뚜렷한 메뉴를 선보입니다.",
        action: "브랜드 보기",
      },
      brands: {
        eyebrow: "브랜드",
        title: "오늘 먹고 싶은 메뉴부터 골라 보세요.",
        body:
          "有籽義麵는 수프 파스타, 카레, 디저트와 음료를 제공합니다. 芝麻有籽는 주문 후 조리하는 일본식 돈가스가 중심이며, 有好多籽에서는 카레 돈가스, 우동, 한국식 치킨과 디저트를 즐길 수 있습니다.",
        action: "브랜드와 메뉴 보기",
      },
      locations: {
        eyebrow: "매장 안내",
        title: "가까운 매장을 찾아보세요.",
        body:
          "{locationCount}개 매장을 브랜드나 지역별로 검색하고 주소, 전화번호, 일반 영업 정보를 확인할 수 있습니다. 공휴일이나 기상 악화 시 방문 전에 브랜드의 최신 공지를 확인해 주세요.",
        action: "모든 매장 보기",
      },
      news: {
        eyebrow: "최신 소식",
        title: "영업 안내, 메뉴 추천, 채용 소식.",
        body:
          "각 브랜드의 공식 Facebook 타임라인을 직접 표시하며 자동으로 갱신됩니다. 임시 휴무, 품절 메뉴와 채용 상태는 바뀔 수 있으므로 게시물과 매장 공지를 확인해 주세요.",
        action: "최신 소식 보기",
      },
      careers: {
        eyebrow: "채용",
        title: "매장 팀에서 일하고 싶다면 최신 채용 공지를 확인해 주세요.",
        body:
          "家岑譽餐飲有限公司의 1111 공식 채용 동기화 페이지에서 有籽義麵, 芝麻有籽, 芝麻柚子의 현재 공고를 확인할 수 있습니다. 104, yes123과 有好多籽 공식 Facebook 링크도 제공합니다.",
        action: "채용 소식 보기",
      },
      contact: {
        eyebrow: "문의",
        title: "예약, 메뉴, 영업 관련 문의는 매장에 직접 연락하는 것이 가장 빠릅니다.",
        body:
          "매장 페이지에서 주소와 전화번호를 확인할 수 있습니다. 메뉴, 공휴일 영업 및 임시 변경은 공식 웹사이트나 Facebook을 이용해 주세요. 회사 연락처는 확인 후 게시합니다.",
        action: "매장 안내 보기",
      },
      privacy: {
        eyebrow: "개인정보 안내",
        title: "현재 이 사이트는 회원 기능이나 양식 없이 브랜드와 매장 정보를 제공합니다.",
        body:
          "회원 가입, 문의 양식, 온라인 예약 또는 결제 기능이 없습니다. 홈과 소식 페이지는 공식 Facebook 타임라인을, 채용 페이지는 1111 공식 채용 목록을 불러오므로 브라우저가 Meta와 1111에 직접 연결됩니다.",
        action: "홈으로 돌아가기",
      },
      notFound: {
        eyebrow: "404",
        title: "페이지를 찾을 수 없습니다.",
        body: "주소가 변경되었거나 잘못 입력되었을 수 있습니다. 홈으로 돌아가 주세요.",
        action: "홈으로 돌아가기",
      },
    },
    brands: {
      "youzi-pasta": {
        name: "有籽義麵",
        category: "수프 파스타",
        summary: "파스타를 국물 요리로 즐기며 카레, 디저트, 음료도 선택할 수 있습니다.",
        description:
          "이탈리아 풍미와 대만의 국물 음식 문화를 결합해 크림, 바질, 토마토 등 다양한 수프 파스타와 카레, 디저트, 음료를 제공합니다.",
        features: ["수프 파스타", "카레", "디저트·음료"],
        mediaAlt: "有籽義麵의 수프 파스타와 요리",
      },
      zhimayouzi: {
        name: "芝麻有籽（芝麻柚子）",
        category: "일본식 돈가스",
        summary: "주문 후 조리하는 일본식 돈가스, 단품 메뉴, 포장 도시락.",
        description:
          "계절 한정, 엄선, 기본 정식과 단품 메뉴, 포장 도시락을 제공합니다. 주문 후 조리하며 공식 메뉴는 10~30분의 준비 시간을 안내합니다.",
        features: ["주문 후 조리", "돈가스 정식·단품", "포장 도시락"],
        mediaAlt: "芝麻有籽의 일본식 돈가스 정식",
      },
      youhaoduozhi: {
        name: "有好多籽",
        category: "가족 친화형 레스토랑",
        summary: "식사부터 디저트까지 선택할 수 있으며 공식 소개에서는 가족 친화형으로 안내합니다.",
        description:
          "공식 소개에 따르면 바삭한 카레 돈가스, 따뜻한 우동, 한국식 치킨, 沐吉麻糬燒, 아이스크림을 제공합니다.",
        features: ["카레 돈가스·우동", "한국식 치킨", "麻糬燒·아이스크림"],
        mediaAlt: "有好多籽의 카레 돈가스",
      },
    },
    locations: {
      "youzi-wenxin": { displayName: "有籽義麵｜주베이 원신점" },
      "youzi-changchun": { displayName: "有籽義麵｜신주 창춘점" },
      "youzi-yangmei": { displayName: "有籽義麵｜양메이점" },
      "zhimayouzi-zhubei": { displayName: "芝麻柚子 일본식 돈가스 레스토랑｜주베이점" },
      "zhimayouzi-taoyuan": { displayName: "芝麻有籽 일본식 돈가스 레스토랑｜타오위안점" },
      "youhaoduozhi-xinfeng": { displayName: "有好多籽｜신펑점" },
    },
    updates: {
      "youzi-opening": {
        category: "영업 안내",
        title: "有籽義麵 3개 매장 7월 11일 정상 영업",
        summary:
          "주베이 원신점, 신주 창춘점, 양메이점은 7월 11일 정상 영업한다고 안내했습니다. 이후 임시 변경은 각 매장의 최신 공지를 확인해 주세요.",
        linkLabel: "有籽義麵 원문 보기",
      },
      "zhimayouzi-weather": {
        category: "영업 안내",
        title: "芝麻柚子 7월 11일 태풍으로 인한 영업 조정",
        summary:
          "주베이점은 하루 휴업하고 타오위안점은 정상 영업했습니다. 7월 11일 당시 공지이며 현재 영업 정보는 최신 게시물을 확인해 주세요.",
        linkLabel: "芝麻柚子 원문 보기",
      },
      "normal-opening": {
        category: "영업 안내",
        title: "有好多籽 신펑점 7월 11일 정상 영업",
        summary:
          "신펑점은 7월 11일 정상 영업하고 사전 예약도 받는다고 안내했습니다. 이후 임시 변경은 최신 Facebook 게시물을 확인해 주세요.",
        linkLabel: "有好多籽 원문 보기",
      },
      recruitment: {
        category: "채용 정보",
        title: "家岑譽餐飲 계열 매장 직원 채용",
        summary:
          "1111 공식 동기화 페이지에서 有籽義麵, 芝麻有籽, 芝麻柚子의 정규직과 시간제 공고를 확인할 수 있습니다. 有好多籽는 104 또는 공식 Facebook에서 최신 내용을 확인해 주세요.",
        linkLabel: "家岑譽 전체 채용 보기",
      },
    },
  },

  vi: {
    meta: {
      title: "國宸餐飲｜Thương hiệu và cửa hàng",
      description:
        "Khám phá món ăn, cửa hàng, giờ hoạt động và thông tin chính thức của 有籽義麵, 芝麻有籽 và 有好多籽.",
    },
    nav: {
      home: "Trang chủ",
      about: "Về công ty",
      brands: "Thương hiệu",
      locations: "Cửa hàng",
      news: "Thông tin mới",
      careers: "Tuyển dụng",
      contact: "Liên hệ",
      privacy: "Quyền riêng tư",
    },
    ui: {
      skipToContent: "Đi đến nội dung chính",
      openMenu: "Mở trình đơn",
      closeMenu: "Đóng trình đơn",
      changeLanguage: "Đổi ngôn ngữ",
      backToTop: "Về đầu trang",
      learnMore: "Tìm hiểu thêm",
      visitWebsite: "Truy cập website chính thức",
      viewMenu: "Xem thực đơn",
      officialFacebook: "Facebook chính thức",
      callStore: "Gọi cửa hàng",
      openMap: "Mở bản đồ",
      allBrands: "Tất cả thương hiệu",
      allRegions: "Tất cả khu vực",
      address: "Địa chỉ",
      phone: "Điện thoại",
      hours: "Giờ mở cửa",
      publishedOn: "Ngày đăng",
      evergreen: "Thông tin thường xuyên",
      latestInformation: "Xem thông tin mới nhất",
      openingNotice: "Thông báo hoạt động",
      recruitment: "Tuyển dụng",
      menuGuide: "Gợi ý thực đơn",
      temporaryChangeNotice: "Vui lòng xem thông báo mới nhất của thương hiệu nếu giờ hoạt động thay đổi tạm thời.",
      jobChangeNotice: "Vị trí và trạng thái tuyển dụng có thể thay đổi; vui lòng kiểm tra lại trước khi ứng tuyển.",
      hoursDaily: "Hằng ngày {periods}",
      hoursWeekday: "Thứ Hai đến thứ Sáu {periods}",
      hoursWeekendHoliday: "Thứ Bảy, Chủ nhật và ngày lễ {periods}",
      hoursFacebook: "Giờ hoạt động theo thông báo trên Facebook chính thức",
    },
    metricLabels: {
      brands: "Thương hiệu đang hoạt động",
      locations: "Cửa hàng đang hoạt động",
      regions: "Tỉnh và thành phố",
      officialWebsites: "Website thương hiệu",
    },
    pages: {
      home: {
        eyebrow: "Nhà hàng tại Hsinchu và Taoyuan",
        title: "Mì Ý trong nước dùng, thịt heo chiên xù kiểu Nhật hay một tô udon nóng cho hôm nay?",
        body:
          "國宸餐飲 vận hành {brandCount} thương hiệu và {locationCount} cửa hàng tại thành phố Hsinchu, huyện Hsinchu và thành phố Taoyuan. Tại đây bạn có thể xem món ăn, tìm cửa hàng gần nhất và kiểm tra thông báo chính thức trước khi đến.",
        primaryAction: "Khám phá thương hiệu",
        secondaryAction: "Tìm cửa hàng",
        brandsHeading: "{brandCount} lựa chọn ẩm thực khác nhau",
        locationsHeading: "Tìm cửa hàng gần bạn tại Hsinchu và Taoyuan",
        newsHeading: "Thông báo cửa hàng và thực đơn",
      },
      about: {
        eyebrow: "Về công ty",
        title: "Từ mì Ý trong nước dùng, thịt heo chiên xù Nhật Bản đến nhà hàng thân thiện với gia đình tại Xinfeng.",
        body:
          "Chúng tôi vận hành 有籽義麵, 芝麻有籽 và 有好多籽, với {locationCount} cửa hàng tại {regionCount} tỉnh và thành phố. Từ mì Ý trong nước dùng, tonkatsu đến món ăn gia đình, mỗi thương hiệu đều có thực đơn riêng rõ ràng.",
        action: "Xem thương hiệu",
      },
      brands: {
        eyebrow: "Thương hiệu",
        title: "Hãy bắt đầu từ món bạn muốn ăn hôm nay.",
        body:
          "有籽義麵 phục vụ mì Ý trong nước dùng, cà ri, món tráng miệng và đồ uống. 芝麻有籽 chuyên thịt heo chiên xù kiểu Nhật chế biến sau khi gọi món. 有好多籽 có thịt heo chiên xù cà ri, udon, gà rán kiểu Hàn và món tráng miệng.",
        action: "Xem thương hiệu và món ăn",
      },
      locations: {
        eyebrow: "Cửa hàng",
        title: "Tìm cửa hàng gần bạn.",
        body:
          "Lọc {locationCount} cửa hàng theo thương hiệu hoặc khu vực, sau đó xem địa chỉ, điện thoại và giờ hoạt động thông thường. Vào ngày lễ hoặc thời tiết xấu, hãy kiểm tra thông báo mới nhất trước khi đi.",
        action: "Xem tất cả cửa hàng",
      },
      news: {
        eyebrow: "Thông tin mới",
        title: "Thông báo hoạt động, gợi ý thực đơn và tuyển dụng.",
        body:
          "Dòng thời gian Facebook chính thức của từng thương hiệu được hiển thị trực tiếp và tự động cập nhật. Ngày nghỉ, món hết và trạng thái tuyển dụng vẫn có thể thay đổi; vui lòng xem bài đăng và thông báo cửa hàng.",
        action: "Xem thông tin mới",
      },
      careers: {
        eyebrow: "Tuyển dụng",
        title: "Muốn gia nhập đội ngũ cửa hàng? Hãy xem thông báo tuyển dụng mới nhất.",
        body:
          "Trang đồng bộ chính thức của 1111 dành cho 家岑譽餐飲有限公司 hiển thị vị trí tại 有籽義麵, 芝麻有籽 và 芝麻柚子. Trang cũng liên kết 104, yes123 và Facebook chính thức của 有好多籽.",
        action: "Xem thông tin tuyển dụng",
      },
      contact: {
        eyebrow: "Liên hệ",
        title: "Đối với đặt chỗ, món ăn và giờ mở cửa, liên hệ trực tiếp cửa hàng là nhanh nhất.",
        body:
          "Trang cửa hàng có địa chỉ và điện thoại của từng nơi. Thực đơn, lịch hoạt động ngày lễ và thay đổi tạm thời được cập nhật trên website hoặc Facebook chính thức. Thông tin liên hệ công ty sẽ được thêm sau khi xác nhận.",
        action: "Đến trang cửa hàng",
      },
      privacy: {
        eyebrow: "Quyền riêng tư",
        title: "Website hiện cung cấp thông tin thương hiệu và cửa hàng, không có tài khoản hoặc biểu mẫu.",
        body:
          "Website không có tài khoản, biểu mẫu liên hệ, đặt chỗ hay thanh toán. Trang chủ và tin tức tải dòng thời gian Facebook chính thức; trang tuyển dụng tải việc làm 1111, nên trình duyệt kết nối trực tiếp tới Meta và 1111.",
        action: "Về trang chủ",
      },
      notFound: {
        eyebrow: "404",
        title: "Không tìm thấy trang.",
        body: "Địa chỉ có thể đã thay đổi hoặc được nhập sai. Vui lòng trở về trang chủ.",
        action: "Về trang chủ",
      },
    },
    brands: {
      "youzi-pasta": {
        name: "有籽義麵 Yoozi Pasta",
        category: "Mì Ý trong nước dùng",
        summary: "Thưởng thức pasta theo cách có nước dùng, kèm cà ri, món tráng miệng và đồ uống.",
        description:
          "Thương hiệu kết hợp hương vị Ý với văn hóa món súp của Đài Loan, gồm mì Ý sốt kem, pesto, cà chua và các vị khác trong nước dùng, cùng cà ri, món tráng miệng và đồ uống.",
        features: ["Mì Ý trong nước dùng", "Cà ri", "Món tráng miệng và đồ uống"],
        mediaAlt: "Mì Ý trong nước dùng và món ăn của 有籽義麵",
      },
      zhimayouzi: {
        name: "芝麻有籽（芝麻柚子）",
        category: "Thịt heo chiên xù kiểu Nhật",
        summary: "Thịt heo chiên xù kiểu Nhật chế biến sau khi gọi món, món gọi lẻ và cơm hộp mang đi.",
        description:
          "Thực đơn có suất theo mùa, tuyển chọn và cơ bản, món gọi lẻ cùng cơm hộp mang đi. Món ăn được chế biến sau khi gọi; thực đơn chính thức khuyên dành khoảng 10 đến 30 phút chờ đợi.",
        features: ["Chế biến sau khi gọi", "Suất ăn và món gọi lẻ", "Cơm hộp mang đi"],
        mediaAlt: "Suất thịt heo chiên xù kiểu Nhật của 芝麻有籽",
      },
      youhaoduozhi: {
        name: "有好多籽",
        category: "Nhà hàng thân thiện với gia đình",
        summary: "Có món mặn lẫn món ngọt và được giới thiệu chính thức là thân thiện với gia đình có trẻ em.",
        description:
          "Giới thiệu chính thức gồm thịt heo chiên xù cà ri giòn, udon nóng, gà rán kiểu Hàn, 沐吉麻糬燒 và kem.",
        features: ["Thịt heo chiên xù cà ri và udon", "Gà rán kiểu Hàn", "Bánh mochi nướng và kem"],
        mediaAlt: "Thịt heo chiên xù cà ri của 有好多籽",
      },
    },
    locations: {
      "youzi-wenxin": { displayName: "有籽義麵｜Cửa hàng Zhubei Wenxin" },
      "youzi-changchun": { displayName: "有籽義麵｜Cửa hàng Hsinchu Changchun" },
      "youzi-yangmei": { displayName: "有籽義麵｜Cửa hàng Yangmei" },
      "zhimayouzi-zhubei": { displayName: "芝麻柚子｜Nhà hàng tonkatsu Zhubei" },
      "zhimayouzi-taoyuan": { displayName: "芝麻有籽｜Nhà hàng tonkatsu Taoyuan" },
      "youhaoduozhi-xinfeng": { displayName: "有好多籽｜Cửa hàng Xinfeng" },
    },
    updates: {
      "youzi-opening": {
        category: "Thông báo hoạt động",
        title: "Ba cửa hàng 有籽義麵 hoạt động bình thường ngày 11 tháng 7",
        summary:
          "Các cửa hàng Zhubei Wenxin, Hsinchu Changchun và Yangmei thông báo hoạt động bình thường ngày 11 tháng 7. Hãy xem thông báo mới nhất nếu có thay đổi tạm thời sau đó.",
        linkLabel: "Xem bài đăng gốc của 有籽義麵",
      },
      "zhimayouzi-weather": {
        category: "Thông báo hoạt động",
        title: "芝麻柚子 điều chỉnh hoạt động ngày 11 tháng 7 do bão",
        summary:
          "Cửa hàng Zhubei nghỉ một ngày, còn cửa hàng Taoyuan hoạt động bình thường. Đây là thông báo ngày 11 tháng 7; hãy xem bài mới nhất để biết thông tin hiện tại.",
        linkLabel: "Xem bài đăng gốc của 芝麻柚子",
      },
      "normal-opening": {
        category: "Thông báo hoạt động",
        title: "有好多籽 Xinfeng hoạt động bình thường ngày 11 tháng 7",
        summary:
          "Cửa hàng Xinfeng thông báo hoạt động bình thường và nhận đặt chỗ trước ngày 11 tháng 7. Hãy xem Facebook mới nhất nếu có thay đổi tạm thời sau đó.",
        linkLabel: "Xem bài đăng gốc của 有好多籽",
      },
      recruitment: {
        category: "Tuyển dụng",
        title: "Tuyển nhân viên cửa hàng trong hệ thống 家岑譽餐飲",
        summary:
          "Trang đồng bộ chính thức của 1111 hiện có vị trí toàn thời gian và bán thời gian tại 有籽義麵, 芝麻有籽 và 芝麻柚子. Với 有好多籽, hãy xem 104 hoặc Facebook chính thức trước khi ứng tuyển.",
        linkLabel: "Xem tất cả việc làm 家岑譽",
      },
    },
  },

  id: {
    meta: {
      title: "國宸餐飲｜Merek dan gerai restoran",
      description:
        "Jelajahi makanan, gerai, jam operasional, dan informasi resmi 有籽義麵, 芝麻有籽, dan 有好多籽.",
    },
    nav: {
      home: "Beranda",
      about: "Tentang kami",
      brands: "Merek",
      locations: "Gerai",
      news: "Informasi terbaru",
      careers: "Karier",
      contact: "Kontak",
      privacy: "Privasi",
    },
    ui: {
      skipToContent: "Langsung ke konten utama",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      changeLanguage: "Ganti bahasa",
      backToTop: "Kembali ke atas",
      learnMore: "Pelajari selengkapnya",
      visitWebsite: "Kunjungi situs resmi",
      viewMenu: "Lihat menu",
      officialFacebook: "Facebook resmi",
      callStore: "Hubungi gerai",
      openMap: "Buka peta",
      allBrands: "Semua merek",
      allRegions: "Semua wilayah",
      address: "Alamat",
      phone: "Telepon",
      hours: "Jam operasional",
      publishedOn: "Tanggal terbit",
      evergreen: "Informasi tetap",
      latestInformation: "Lihat informasi terbaru",
      openingNotice: "Pengumuman operasional",
      recruitment: "Rekrutmen",
      menuGuide: "Panduan menu",
      temporaryChangeNotice: "Periksa pengumuman terbaru dari merek untuk perubahan operasional sementara.",
      jobChangeNotice: "Isi dan status lowongan dapat berubah; periksa kembali sebelum melamar.",
      hoursDaily: "Setiap hari {periods}",
      hoursWeekday: "Senin sampai Jumat {periods}",
      hoursWeekendHoliday: "Sabtu, Minggu, dan hari libur {periods}",
      hoursFacebook: "Jam operasional mengikuti pengumuman Facebook resmi",
    },
    metricLabels: {
      brands: "Merek restoran",
      locations: "Gerai aktif",
      regions: "Kota dan kabupaten",
      officialWebsites: "Situs resmi merek",
    },
    pages: {
      home: {
        eyebrow: "Restoran di Hsinchu dan Taoyuan",
        title: "Pasta berkuah, tonkatsu Jepang, atau semangkuk udon hangat untuk hari ini?",
        body:
          "國宸餐飲 mengoperasikan {brandCount} merek dan {locationCount} gerai di Kota Hsinchu, Kabupaten Hsinchu, dan Kota Taoyuan. Lihat pilihan makanan, temukan gerai terdekat, atau periksa pengumuman resmi sebelum berkunjung.",
        primaryAction: "Kenali merek kami",
        secondaryAction: "Temukan gerai",
        brandsHeading: "{brandCount} pilihan bersantap yang berbeda",
        locationsHeading: "Temukan gerai terdekat di Hsinchu dan Taoyuan",
        newsHeading: "Pengumuman gerai dan informasi menu",
      },
      about: {
        eyebrow: "Tentang kami",
        title: "Dari pasta berkuah dan tonkatsu Jepang hingga restoran ramah keluarga di Xinfeng.",
        body:
          "Kami mengoperasikan 有籽義麵, 芝麻有籽, dan 有好多籽, dengan {locationCount} gerai di {regionCount} kota dan kabupaten. Dari pasta berkuah dan tonkatsu hingga hidangan keluarga, setiap merek memiliki menu yang jelas dan khas.",
        action: "Lihat merek",
      },
      brands: {
        eyebrow: "Merek",
        title: "Mulailah dari makanan yang ingin Anda nikmati hari ini.",
        body:
          "有籽義麵 menyajikan pasta berkuah, kari, hidangan penutup, dan minuman. 芝麻有籽 berfokus pada tonkatsu Jepang yang dimasak setelah dipesan. 有好多籽 menawarkan tonkatsu kari, udon, ayam goreng Korea, dan hidangan penutup.",
        action: "Lihat merek dan makanan",
      },
      locations: {
        eyebrow: "Gerai",
        title: "Temukan gerai terdekat.",
        body:
          "Saring {locationCount} gerai berdasarkan merek atau wilayah, lalu lihat alamat, telepon, dan informasi operasional reguler. Saat hari libur atau cuaca buruk, periksa pengumuman terbaru sebelum berangkat.",
        action: "Lihat semua gerai",
      },
      news: {
        eyebrow: "Informasi terbaru",
        title: "Pengumuman operasional, pilihan menu, dan rekrutmen.",
        body:
          "Linimasa Facebook resmi setiap merek ditampilkan langsung dan diperbarui otomatis. Penutupan sementara, menu habis, dan status rekrutmen dapat berubah; periksa unggahan dan pemberitahuan gerai.",
        action: "Lihat informasi terbaru",
      },
      careers: {
        eyebrow: "Karier",
        title: "Ingin bergabung dengan tim gerai? Mulailah dari pengumuman rekrutmen terbaru.",
        body:
          "Halaman sinkronisasi resmi 1111 untuk 家岑譽餐飲有限公司 menampilkan lowongan aktif di 有籽義麵, 芝麻有籽, dan 芝麻柚子. Tautan 104, yes123, dan Facebook resmi 有好多籽 juga tersedia.",
        action: "Lihat informasi rekrutmen",
      },
      contact: {
        eyebrow: "Kontak",
        title: "Untuk reservasi, menu, dan jam operasional, cara tercepat adalah menghubungi gerai langsung.",
        body:
          "Halaman gerai memuat alamat dan nomor telepon. Untuk menu, operasional hari libur, dan perubahan sementara, gunakan situs resmi atau Facebook. Kontak perusahaan akan ditambahkan setelah dikonfirmasi.",
        action: "Buka halaman gerai",
      },
      privacy: {
        eyebrow: "Privasi",
        title: "Situs ini saat ini menyajikan informasi merek dan gerai tanpa akun atau formulir.",
        body:
          "Situs ini tidak memiliki akun, formulir kontak, reservasi, atau pembayaran. Beranda dan kabar memuat linimasa resmi Facebook; halaman karier memuat lowongan resmi 1111, sehingga browser terhubung langsung ke Meta dan 1111.",
        action: "Kembali ke beranda",
      },
      notFound: {
        eyebrow: "404",
        title: "Halaman tidak ditemukan.",
        body: "Alamat mungkin telah berubah atau salah dimasukkan. Silakan kembali ke beranda.",
        action: "Kembali ke beranda",
      },
    },
    brands: {
      "youzi-pasta": {
        name: "有籽義麵 Yoozi Pasta",
        category: "Pasta berkuah ala Italia",
        summary: "Nikmati pasta dalam sajian berkuah, bersama kari, hidangan penutup, dan minuman.",
        description:
          "Merek ini memadukan cita rasa Italia dengan budaya sajian berkuah Taiwan, dari pasta krim, pesto, tomat, dan rasa lain hingga kari, hidangan penutup, dan minuman.",
        features: ["Pasta berkuah", "Kari", "Hidangan penutup dan minuman"],
        mediaAlt: "Pasta berkuah dan hidangan 有籽義麵",
      },
      zhimayouzi: {
        name: "芝麻有籽（芝麻柚子）",
        category: "Tonkatsu Jepang",
        summary: "Tonkatsu Jepang yang dimasak setelah dipesan, menu satuan, dan bento bawa pulang.",
        description:
          "Menu mencakup paket musiman, pilihan, dan klasik, menu satuan, serta bento bawa pulang. Hidangan dimasak setelah dipesan; menu resmi menyarankan waktu persiapan 10 hingga 30 menit.",
        features: ["Dimasak setelah dipesan", "Paket tonkatsu dan menu satuan", "Bento bawa pulang"],
        mediaAlt: "Paket tonkatsu Jepang dari 芝麻有籽",
      },
      youhaoduozhi: {
        name: "有好多籽",
        category: "Restoran ramah keluarga",
        summary: "Pilihan makanan gurih hingga hidangan penutup, dan secara resmi diperkenalkan sebagai ramah keluarga.",
        description:
          "Perkenalan resminya mencantumkan tonkatsu kari renyah, udon hangat, ayam goreng Korea, 沐吉麻糬燒, dan es krim.",
        features: ["Tonkatsu kari dan udon", "Ayam goreng Korea", "Mochi panggang dan es krim"],
        mediaAlt: "Tonkatsu kari dari 有好多籽",
      },
    },
    locations: {
      "youzi-wenxin": { displayName: "有籽義麵｜Gerai Zhubei Wenxin" },
      "youzi-changchun": { displayName: "有籽義麵｜Gerai Hsinchu Changchun" },
      "youzi-yangmei": { displayName: "有籽義麵｜Gerai Yangmei" },
      "zhimayouzi-zhubei": { displayName: "芝麻柚子｜Restoran tonkatsu Zhubei" },
      "zhimayouzi-taoyuan": { displayName: "芝麻有籽｜Restoran tonkatsu Taoyuan" },
      "youhaoduozhi-xinfeng": { displayName: "有好多籽｜Gerai Xinfeng" },
    },
    updates: {
      "youzi-opening": {
        category: "Pengumuman operasional",
        title: "Tiga gerai 有籽義麵 beroperasi normal pada 11 Juli",
        summary:
          "Gerai Zhubei Wenxin, Hsinchu Changchun, dan Yangmei mengumumkan operasional normal pada 11 Juli. Periksa pengumuman terbaru untuk perubahan sementara setelahnya.",
        linkLabel: "Lihat unggahan asli 有籽義麵",
      },
      "zhimayouzi-weather": {
        category: "Pengumuman operasional",
        title: "芝麻柚子 menyesuaikan operasional 11 Juli karena topan",
        summary:
          "Gerai Zhubei tutup satu hari, sedangkan gerai Taoyuan beroperasi normal. Ini adalah pengumuman 11 Juli; periksa unggahan terbaru untuk informasi saat ini.",
        linkLabel: "Lihat unggahan asli 芝麻柚子",
      },
      "normal-opening": {
        category: "Pengumuman operasional",
        title: "有好多籽 Xinfeng beroperasi normal pada 11 Juli",
        summary:
          "Gerai Xinfeng mengumumkan operasional normal dan menerima reservasi awal pada 11 Juli. Periksa Facebook terbaru untuk perubahan sementara setelahnya.",
        linkLabel: "Lihat unggahan asli 有好多籽",
      },
      recruitment: {
        category: "Rekrutmen",
        title: "Rekrutmen staf gerai di jaringan 家岑譽餐飲",
        summary:
          "Halaman sinkronisasi resmi 1111 saat ini memuat posisi penuh waktu dan paruh waktu di 有籽義麵, 芝麻有籽, dan 芝麻柚子. Untuk 有好多籽, periksa 104 atau Facebook resminya sebelum melamar.",
        linkLabel: "Lihat semua lowongan 家岑譽",
      },
    },
  },
};

const resolveMetricTokens = (value) => {
  if (typeof value === "string") {
    return value.replace(/\{(brandCount|locationCount|regionCount|officialWebsiteCount|updateCount)\}/g, (token, key) =>
      String(siteMetrics[key] ?? token),
    );
  }

  if (Array.isArray(value)) return value.map(resolveMetricTokens);

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [key, resolveMetricTokens(nestedValue)]),
    );
  }

  return value;
};

export const copyByLocale = Object.freeze(
  Object.fromEntries(
    Object.entries(rawCopyByLocale).map(([locale, dictionary]) => [locale, resolveMetricTokens(dictionary)]),
  ),
);

export const getCopy = (locale = "zh-TW") => copyByLocale[locale] ?? copyByLocale["zh-TW"];

export const getLocalizedNavigation = (locale = "zh-TW") => {
  const labels = getCopy(locale).nav;
  return navigation.map((item) => ({ ...item, label: labels[item.id] }));
};

export const getBrandLocations = (brandId) =>
  locations.filter((location) => location.brandId === brandId);

export const getLocalizedBrands = (locale = "zh-TW") => {
  const dictionary = getCopy(locale);
  return brands.map((brand) => ({ ...brand, ...dictionary.brands[brand.id] }));
};

const formatPeriods = (periods) =>
  periods.map(({ open, close }) => `${open}–${close}`).join(" / ");

export const formatLocationHours = (location, locale = "zh-TW") => {
  const { ui } = getCopy(locale);
  if (location.hours.kind === "official-notice") return [ui.hoursFacebook];

  if (location.hours.kind === "daily") {
    return [ui.hoursDaily.replace("{periods}", formatPeriods(location.hours.periods))];
  }

  return location.hours.schedules.map((schedule) => {
    const template = schedule.id === "weekday" ? ui.hoursWeekday : ui.hoursWeekendHoliday;
    return template.replace("{periods}", formatPeriods(schedule.periods));
  });
};

export const getLocalizedLocations = (locale = "zh-TW") => {
  const dictionary = getCopy(locale);
  return locations.map((location) => ({
    ...location,
    ...dictionary.locations[location.id],
    formattedHours: formatLocationHours(location, locale),
  }));
};

export const formatUpdateDate = (update, locale = "zh-TW") => {
  if (!update.date) return getCopy(locale).ui.evergreen;

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Taipei",
  }).format(new Date(`${update.date}T00:00:00+08:00`));
};

export const getLocalizedUpdates = (locale = "zh-TW") => {
  const dictionary = getCopy(locale);
  return updates.map((update) => ({
    ...update,
    ...dictionary.updates[update.id],
    displayDate: formatUpdateDate(update, locale),
  }));
};

export const getMetricCards = (locale = "zh-TW") => {
  const labels = getCopy(locale).metricLabels;
  return [
    { id: "brands", value: siteMetrics.brandCount, label: labels.brands },
    { id: "locations", value: siteMetrics.locationCount, label: labels.locations },
    { id: "regions", value: siteMetrics.regionCount, label: labels.regions },
    {
      id: "official-websites",
      value: siteMetrics.officialWebsiteCount,
      label: labels.officialWebsites,
    },
  ];
};

export const redesignContent = Object.freeze({
  defaultLocale: "zh-TW",
  company,
  locales,
  navigation,
  officialLinks,
  brands,
  menuProfiles,
  pageVisuals,
  locations,
  updates,
  metrics: siteMetrics,
  copy: copyByLocale,
});

export default redesignContent;
