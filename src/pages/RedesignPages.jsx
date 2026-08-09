import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { EditorialPageHero } from "../components/EditorialPageHero";
import { MenuShowcase } from "../components/MenuShowcase";
import { CountUp, Reveal } from "../components/Motion";
import { RedesignMap } from "../components/RedesignMap";
import { menuProfiles, pageVisuals } from "../data/redesignContent";

const experienceText = Object.freeze({
  "zh-TW": {
    heroTitle: "想吃義麵，還是現炸豬排？",
    heroTitleLines: ["想吃義麵，", "還是現炸豬排？"],
    heroBody: "有籽義麵 × 芝麻有籽 × 有好多籽",
    heroLink: "看看品牌",
    heroStoreLink: "找最近的店",
    heroPromise: "有籽的堅持，家常的美味",
    brandHeading: "一桌，三種好味道。",
    brandIntro: "從一個人的熱湯，到一家人的酥脆分享，選一個今天最想靠近的味道。",
    brandDetail: "認識品牌",
    brandGroupLabel: "旗下品牌",
    categoriesHeading: "餐點方向",
    findStore: "找門市",
    officialFacebook: "官方 Facebook",
    officialMenu: "官方菜單",
    visitWebsite: "品牌官網",
    recentHeading: "品牌動態",
    recentIntro: "從新店營業資訊、菜單更新到人才招募，整理旗下品牌近期消息。",
    liveFeedNote: "以下內容由 Facebook 官方動態嵌入自動更新；載入後，瀏覽器會直接連線至 Meta。",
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
    missionHeading: "我們相信，好吃來自每一次不省略。",
    missionBody: "現點製作、真材實料、把溫度送到桌邊。從一人食到一家人分享，都有剛剛好的選擇。",
    missionLink: "關於國宸餐飲",
    locationHeadingNew: "下一餐，從哪一間開始？",
    updatesHeadingNew: "餐桌上的近況",
    updatesBodyNew: "新菜色、門市消息與招募動態，都從這裡開始。",
    menuShowcaseHeading: "從招牌口味開始選",
    menuShowcaseIntro: "三個品牌依序展開；餐點供應與完整內容，請由各段連到官方菜單或官方 Facebook 確認。",
    menuShowcaseNavigation: "前往各品牌菜單介紹",
    storyVisualLabel: "三個餐飲品牌與芝麻有籽餐桌",
    menuVisualLabel: "有籽義麵與芝麻有籽招牌餐點",
    serviceRegionsLabel: "服務地區",
    locationsVisualLabel: "門市分布地圖與餐廳空間",
    newsVisualLabel: "品牌焦點消息與近期公告",
    workAreaLabel: "工作地區",
    jobTypesLabel: "職缺類型",
    jobTypesValue: "正職・兼職",
    careersVisualLabel: "有籽義麵與芝麻有籽廚房工作場景",
  },
  en: {
    heroTitle: "From a warm bowl and a crisp cutlet to a meal worth returning to.",
    heroBody: "Our brands bring together soup pasta, Japanese tonkatsu and family-friendly dishes for different dining moments.",
    heroLink: "Explore our brands",
    brandHeading: "What would you like today?",
    brandIntro: "Three distinct menus for different appetites and dining moments.",
    brandDetail: "Brand story",
    brandGroupLabel: "Our brands",
    categoriesHeading: "Menu highlights",
    findStore: "Find a location",
    officialFacebook: "Official Facebook",
    officialMenu: "Official menu",
    visitWebsite: "Brand website",
    recentHeading: "What is happening in our restaurants",
    recentIntro: "Store openings, menu updates and recruitment news from our restaurant brands.",
    liveFeedNote: "These official Facebook timelines update automatically. Loading them connects your browser directly to Meta.",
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
    menuShowcaseHeading: "Start with the flavor you want",
    menuShowcaseIntro: "Browse all three brands, then use each official menu or Facebook page to confirm current offerings.",
    menuShowcaseNavigation: "Jump to a brand menu",
    storyVisualLabel: "Three restaurant brands and a Zhimayouzi dining table",
    menuVisualLabel: "Signature dishes from Yoozi Pasta and Zhimayouzi",
    serviceRegionsLabel: "Service area",
    locationsVisualLabel: "Restaurant map and dining space",
    newsVisualLabel: "Featured brand update and recent notices",
    workAreaLabel: "Work area",
    jobTypesLabel: "Roles",
    jobTypesValue: "Full-time · Part-time",
    careersVisualLabel: "Kitchen work scenes from Yoozi Pasta and Zhimayouzi",
  },
  ja: {
    heroTitle: "温かな一杯と揚げたての食感を、また来たくなる一食へ。",
    heroBody: "スープパスタ、とんかつ、家族で楽しめる料理を通して、一回一回の食事を丁寧につくります。",
    heroLink: "ブランドを見る",
    brandHeading: "今日は何を食べますか？",
    brandIntro: "料理も過ごし方も異なる3つのブランドから、今日に合う一軒を。",
    brandDetail: "ブランド紹介",
    brandGroupLabel: "ブランド一覧",
    categoriesHeading: "料理の特徴",
    findStore: "店舗を探す",
    officialFacebook: "公式Facebook",
    officialMenu: "公式メニュー",
    visitWebsite: "ブランド公式サイト",
    recentHeading: "お店からのお知らせ",
    recentIntro: "新店舗の営業、メニュー更新、採用情報など、各ブランドの最新情報をお届けします。",
    liveFeedNote: "以下のFacebook公式タイムラインは自動更新されます。読み込み時にブラウザーからMetaへ直接接続します。",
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
    menuShowcaseHeading: "食べたい味から選ぶ",
    menuShowcaseIntro: "3つのブランドを順にご覧いただけます。現在の提供内容は各公式メニューまたはFacebookでご確認ください。",
    menuShowcaseNavigation: "ブランド別メニュー紹介へ移動",
    storyVisualLabel: "3つのレストランブランドと芝麻有籽の食卓",
    menuVisualLabel: "有籽義麵と芝麻有籽の看板料理",
    serviceRegionsLabel: "営業エリア",
    locationsVisualLabel: "店舗分布図と店内空間",
    newsVisualLabel: "注目のお知らせと最近の更新",
    workAreaLabel: "勤務地",
    jobTypesLabel: "雇用形態",
    jobTypesValue: "正社員・アルバイト",
    careersVisualLabel: "有籽義麵と芝麻有籽の厨房風景",
  },
  ko: {
    heroTitle: "따뜻한 한 그릇과 바삭한 한입을, 다시 찾고 싶은 한 끼로 만듭니다.",
    heroBody: "수프 파스타와 일본식 돈가스, 가족 친화 메뉴까지 매 순간의 식사를 정성껏 준비합니다.",
    heroLink: "브랜드 보기",
    brandHeading: "오늘은 무엇을 드시겠어요?",
    brandIntro: "서로 다른 메뉴와 식사 순간에 맞춘 세 브랜드를 만나보세요.",
    brandDetail: "브랜드 소개",
    brandGroupLabel: "브랜드 목록",
    categoriesHeading: "메뉴 특징",
    findStore: "매장 찾기",
    officialFacebook: "공식 Facebook",
    officialMenu: "공식 메뉴",
    visitWebsite: "브랜드 웹사이트",
    recentHeading: "매장의 최근 소식",
    recentIntro: "신규 매장 영업, 메뉴 업데이트, 채용 등 브랜드의 최근 소식을 전합니다.",
    liveFeedNote: "아래 공식 Facebook 타임라인은 자동으로 갱신됩니다. 로드하면 브라우저가 Meta에 직접 연결됩니다.",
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
    menuShowcaseHeading: "원하는 맛부터 골라보세요",
    menuShowcaseIntro: "세 브랜드를 차례로 살펴보고, 현재 제공 메뉴는 각 공식 메뉴 또는 Facebook에서 확인하세요.",
    menuShowcaseNavigation: "브랜드별 메뉴 소개로 이동",
    storyVisualLabel: "세 레스토랑 브랜드와 芝麻有籽의 식탁",
    menuVisualLabel: "有籽義麵와 芝麻有籽의 대표 메뉴",
    serviceRegionsLabel: "운영 지역",
    locationsVisualLabel: "매장 지도와 식사 공간",
    newsVisualLabel: "주요 브랜드 소식과 최근 공지",
    workAreaLabel: "근무 지역",
    jobTypesLabel: "고용 형태",
    jobTypesValue: "정규직・파트타임",
    careersVisualLabel: "有籽義麵와 芝麻有籽의 주방 현장",
  },
  vi: {
    heroTitle: "Từ tô súp ấm và miếng thịt giòn đến bữa ăn khiến mọi người muốn quay lại.",
    heroBody: "Chúng tôi chăm chút từng bữa ăn, từ mì Ý trong nước dùng, tonkatsu Nhật đến món ăn thân thiện với gia đình.",
    heroLink: "Khám phá thương hiệu",
    brandHeading: "Hôm nay bạn muốn ăn gì?",
    brandIntro: "Ba thương hiệu với thực đơn và khoảnh khắc dùng bữa riêng.",
    brandDetail: "Giới thiệu thương hiệu",
    brandGroupLabel: "Các thương hiệu",
    categoriesHeading: "Điểm nổi bật của thực đơn",
    findStore: "Tìm cửa hàng",
    officialFacebook: "Facebook chính thức",
    officialMenu: "Thực đơn chính thức",
    visitWebsite: "Trang web thương hiệu",
    recentHeading: "Chuyện mới ở cửa hàng",
    recentIntro: "Tin mới về cửa hàng, cập nhật thực đơn và tuyển dụng từ các thương hiệu của chúng tôi.",
    liveFeedNote: "Các dòng thời gian Facebook chính thức bên dưới tự động cập nhật. Khi tải, trình duyệt kết nối trực tiếp tới Meta.",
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
    menuShowcaseHeading: "Bắt đầu từ hương vị bạn muốn",
    menuShowcaseIntro: "Khám phá lần lượt ba thương hiệu và kiểm tra món đang phục vụ trên thực đơn hoặc Facebook chính thức.",
    menuShowcaseNavigation: "Đi đến thực đơn theo thương hiệu",
    storyVisualLabel: "Ba thương hiệu nhà hàng và bàn ăn của Zhimayouzi",
    menuVisualLabel: "Món đặc trưng của Yoozi Pasta và Zhimayouzi",
    serviceRegionsLabel: "Khu vực phục vụ",
    locationsVisualLabel: "Bản đồ cửa hàng và không gian dùng bữa",
    newsVisualLabel: "Tin nổi bật và thông báo gần đây",
    workAreaLabel: "Khu vực làm việc",
    jobTypesLabel: "Hình thức làm việc",
    jobTypesValue: "Toàn thời gian・Bán thời gian",
    careersVisualLabel: "Không gian làm việc trong bếp của Yoozi Pasta và Zhimayouzi",
  },
  id: {
    heroTitle: "Dari semangkuk hangat dan gigitan renyah menjadi santapan yang ingin dinikmati kembali.",
    heroBody: "Kami menyiapkan setiap santapan dengan cermat, dari pasta berkuah dan tonkatsu hingga menu ramah keluarga.",
    heroLink: "Kenali merek kami",
    brandHeading: "Mau makan apa hari ini?",
    brandIntro: "Tiga merek dengan menu dan suasana bersantap yang berbeda.",
    brandDetail: "Tentang merek",
    brandGroupLabel: "Merek kami",
    categoriesHeading: "Pilihan menu",
    findStore: "Cari gerai",
    officialFacebook: "Facebook resmi",
    officialMenu: "Menu resmi",
    visitWebsite: "Situs merek",
    recentHeading: "Kabar terbaru dari gerai",
    recentIntro: "Kabar terbaru tentang gerai, pembaruan menu, dan rekrutmen dari merek kami.",
    liveFeedNote: "Linimasa Facebook resmi berikut diperbarui otomatis. Saat dimuat, browser terhubung langsung ke Meta.",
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
    menuShowcaseHeading: "Mulai dari rasa yang Anda inginkan",
    menuShowcaseIntro: "Jelajahi ketiga merek, lalu periksa menu yang tersedia melalui menu resmi atau Facebook masing-masing.",
    menuShowcaseNavigation: "Buka menu berdasarkan merek",
    storyVisualLabel: "Tiga merek restoran dan meja makan Zhimayouzi",
    menuVisualLabel: "Hidangan khas Yoozi Pasta dan Zhimayouzi",
    serviceRegionsLabel: "Area layanan",
    locationsVisualLabel: "Peta gerai dan ruang makan",
    newsVisualLabel: "Kabar utama dan pengumuman terbaru",
    workAreaLabel: "Area kerja",
    jobTypesLabel: "Jenis pekerjaan",
    jobTypesValue: "Penuh waktu・Paruh waktu",
    careersVisualLabel: "Suasana kerja dapur Yoozi Pasta dan Zhimayouzi",
  },
});

const careerSourceText = Object.freeze({
  "zh-TW": {
    syncEyebrow: "即時職缺",
    syncHeading: "家岑譽餐飲體系目前開放職缺",
    syncBody:
      "以下職缺由 1111 人力銀行官方同步頁即時提供；職稱、地點、待遇與更新日期以人力平台內容為準。",
    openAll: "前往 1111 查看全部職缺",
    otherHeading: "其他徵才平台",
    employerLabel: "刊登公司",
    brandsLabel: "相關品牌",
    openPlatform: "查看平台職缺",
    relationNote:
      "104 上的相關品牌職缺目前由「永緹商行」刊登；此處只依公開徵才頁呈現招募關聯，不作公司法律關係判定。",
    embeddedLanguage: "職缺同步內容由 1111 人力銀行提供，以原始中文顯示。",
    iframeTitle: "家岑譽餐飲有限公司在 1111 人力銀行的即時職缺",
  },
  en: {
    syncEyebrow: "Live openings",
    syncHeading: "Current openings across the Jia Cen Yu restaurant group",
    syncBody:
      "The listings below are provided live through 1111 Job Bank's official job-sync page. Titles, locations, pay and update dates are controlled by the platform.",
    openAll: "View all jobs on 1111",
    otherHeading: "Other recruitment platforms",
    employerLabel: "Listed by",
    brandsLabel: "Related brands",
    openPlatform: "View platform listings",
    relationNote:
      "Related brand openings on 104 are currently listed by 永緹商行. This page reports the public recruitment connection and does not assert a legal relationship between companies.",
    embeddedLanguage: "The live 1111 listings are displayed in their original Chinese.",
    iframeTitle: "Live 1111 Job Bank openings for 家岑譽餐飲有限公司",
  },
  ja: {
    syncEyebrow: "募集中の求人",
    syncHeading: "家岑譽餐飲グループの現在の求人",
    syncBody:
      "以下は1111人力銀行の公式求人同期ページからリアルタイムで表示されます。職種、勤務地、給与、更新日は求人サイトの情報をご確認ください。",
    openAll: "1111ですべての求人を見る",
    otherHeading: "その他の求人サイト",
    employerLabel: "掲載企業",
    brandsLabel: "関連ブランド",
    openPlatform: "求人を見る",
    relationNote:
      "104の関連ブランド求人は現在「永緹商行」名義で掲載されています。ここでは公開求人上の関連のみを示し、企業間の法的関係を断定しません。",
    embeddedLanguage: "1111の同期求人は原文の中国語で表示されます。",
    iframeTitle: "家岑譽餐飲有限公司の1111人力銀行リアルタイム求人",
  },
  ko: {
    syncEyebrow: "실시간 채용",
    syncHeading: "家岑譽餐飲 계열의 현재 채용 공고",
    syncBody:
      "아래 공고는 1111 인력은행의 공식 채용 동기화 페이지에서 실시간으로 제공됩니다. 직무, 지역, 급여와 갱신일은 해당 플랫폼 정보를 기준으로 합니다.",
    openAll: "1111에서 전체 채용 보기",
    otherHeading: "다른 채용 플랫폼",
    employerLabel: "등록 회사",
    brandsLabel: "관련 브랜드",
    openPlatform: "플랫폼 채용 보기",
    relationNote:
      "104의 관련 브랜드 채용은 현재 「永緹商行」 명의로 등록되어 있습니다. 이 페이지는 공개 채용상의 연관성만 안내하며 회사 간 법적 관계를 단정하지 않습니다.",
    embeddedLanguage: "1111의 실시간 채용 내용은 원문 중국어로 표시됩니다.",
    iframeTitle: "家岑譽餐飲有限公司의 1111 인력은행 실시간 채용",
  },
  vi: {
    syncEyebrow: "Vị trí đang tuyển",
    syncHeading: "Các vị trí hiện mở trong hệ thống nhà hàng 家岑譽餐飲",
    syncBody:
      "Danh sách bên dưới được cập nhật trực tiếp qua trang đồng bộ việc làm chính thức của 1111. Chức danh, địa điểm, lương và ngày cập nhật do nền tảng quản lý.",
    openAll: "Xem tất cả việc làm trên 1111",
    otherHeading: "Nền tảng tuyển dụng khác",
    employerLabel: "Đơn vị đăng tuyển",
    brandsLabel: "Thương hiệu liên quan",
    openPlatform: "Xem việc làm",
    relationNote:
      "Các vị trí thương hiệu liên quan trên 104 hiện do 永緹商行 đăng. Trang này chỉ trình bày mối liên hệ tuyển dụng công khai và không khẳng định quan hệ pháp lý giữa các công ty.",
    embeddedLanguage: "Danh sách trực tiếp từ 1111 được hiển thị bằng tiếng Trung gốc.",
    iframeTitle: "Việc làm trực tiếp của 家岑譽餐飲有限公司 trên 1111",
  },
  id: {
    syncEyebrow: "Lowongan aktif",
    syncHeading: "Lowongan terkini di jaringan restoran 家岑譽餐飲",
    syncBody:
      "Daftar berikut diperbarui langsung melalui halaman sinkronisasi resmi 1111 Job Bank. Jabatan, lokasi, gaji, dan tanggal pembaruan mengikuti informasi platform.",
    openAll: "Lihat semua lowongan di 1111",
    otherHeading: "Platform rekrutmen lain",
    employerLabel: "Perusahaan pemasang",
    brandsLabel: "Merek terkait",
    openPlatform: "Lihat lowongan",
    relationNote:
      "Lowongan merek terkait di 104 saat ini dipasang oleh 永緹商行. Halaman ini hanya menunjukkan hubungan rekrutmen publik dan tidak menyatakan hubungan hukum antarbadan usaha.",
    embeddedLanguage: "Daftar langsung dari 1111 ditampilkan dalam bahasa Tionghoa aslinya.",
    iframeTitle: "Lowongan langsung 家岑譽餐飲有限公司 di 1111 Job Bank",
  },
});

const privacyDetails = Object.freeze({
  "zh-TW": [
    { title: "本站目前提供的功能", body: "本站提供公司、品牌、門市及公開消息資訊，不設會員系統、聯絡表單、線上訂位、購物車或付款功能。" },
    { title: "主機與技術紀錄", body: "網站由 Render 提供靜態網頁服務。為傳送頁面、維持服務與資安防護，主機服務可能處理 IP 位址、瀏覽器類型、請求時間與錯誤紀錄等必要技術資料。" },
    { title: "外部連結與即時內容", body: "首頁與最新消息頁會載入 Facebook 官方動態，人才招募頁會載入 1111 人力銀行官方職缺同步頁；瀏覽器因此會直接連線至 Meta 與 1111，並依各服務的隱私權政策處理資料。" },
    { title: "內容更新", body: "本說明會依網站功能與實際使用服務調整。若未來新增表單、分析工具、訂位或付款功能，將先更新相應的資料處理說明。" },
  ],
  en: [
    { title: "Current site features", body: "This site provides company, brand, location and public update information. It has no accounts, contact forms, online booking, shopping cart or payment features." },
    { title: "Hosting and technical logs", body: "The site is served as a static website by Render. Its hosting service may process IP addresses, browser type, request time and error logs required to deliver and protect the service." },
    { title: "External links and live content", body: "The home and news pages load official Facebook timelines, while the careers page loads 1111 Job Bank’s official live-listings frame. Your browser therefore connects directly to Meta and 1111 under each service’s privacy policy." },
    { title: "Updates to this notice", body: "This notice will be updated when site features or services change. Any future forms, analytics, booking or payment features will be described before they are introduced." },
  ],
  ja: [
    { title: "現在のサイト機能", body: "会社、ブランド、店舗、公開情報を掲載しています。会員機能、問い合わせフォーム、オンライン予約、カート、決済機能はありません。" },
    { title: "ホスティングと技術記録", body: "Renderの静的サイトとして提供しています。配信と安全管理に必要なIPアドレス、ブラウザー種別、アクセス時刻、エラー記録が処理される場合があります。" },
    { title: "外部リンクとライブコンテンツ", body: "ホームとお知らせページはFacebook公式タイムラインを、採用ページは1111人力銀行の公式求人同期ページを読み込みます。ブラウザーからMetaと1111へ直接接続し、各サービスのプライバシーポリシーが適用されます。" },
    { title: "本説明の更新", body: "機能や利用サービスの変更に合わせて更新します。フォーム、アクセス解析、予約、決済を追加する場合は、事前に該当するデータ処理を説明します。" },
  ],
  ko: [
    { title: "현재 제공 기능", body: "회사, 브랜드, 매장 및 공개 소식을 안내하며 회원, 문의 양식, 온라인 예약, 장바구니 또는 결제 기능은 제공하지 않습니다." },
    { title: "호스팅과 기술 기록", body: "Render 정적 웹사이트로 제공됩니다. 서비스 전송과 보안을 위해 IP 주소, 브라우저 유형, 요청 시간, 오류 기록 등 필요한 기술 정보가 처리될 수 있습니다." },
    { title: "외부 링크 및 실시간 콘텐츠", body: "홈과 소식 페이지는 공식 Facebook 타임라인을, 채용 페이지는 1111 인력은행의 공식 실시간 채용 프레임을 불러옵니다. 브라우저가 Meta와 1111에 직접 연결되며 각 서비스의 개인정보 처리방침이 적용됩니다." },
    { title: "안내 업데이트", body: "사이트 기능이나 사용 서비스가 바뀌면 이 안내도 갱신됩니다. 양식, 분석, 예약 또는 결제를 추가하기 전에 관련 데이터 처리 내용을 안내합니다." },
  ],
  vi: [
    { title: "Chức năng hiện có", body: "Website cung cấp thông tin công ty, thương hiệu, cửa hàng và tin công khai; không có tài khoản, biểu mẫu liên hệ, đặt chỗ trực tuyến, giỏ hàng hoặc thanh toán." },
    { title: "Lưu trữ và nhật ký kỹ thuật", body: "Website tĩnh được cung cấp qua Render. Dịch vụ lưu trữ có thể xử lý địa chỉ IP, loại trình duyệt, thời gian yêu cầu và nhật ký lỗi cần thiết để phân phối và bảo vệ dịch vụ." },
    { title: "Liên kết ngoài và nội dung trực tiếp", body: "Trang chủ và tin tức tải dòng thời gian Facebook chính thức, còn trang tuyển dụng tải khung việc làm chính thức của 1111. Trình duyệt kết nối trực tiếp tới Meta và 1111 theo chính sách riêng của từng dịch vụ." },
    { title: "Cập nhật thông báo", body: "Thông báo sẽ được cập nhật khi chức năng hoặc dịch vụ thay đổi. Biểu mẫu, phân tích, đặt chỗ hoặc thanh toán trong tương lai sẽ được mô tả trước khi triển khai." },
  ],
  id: [
    { title: "Fitur yang tersedia", body: "Situs ini menyediakan informasi perusahaan, merek, gerai, dan kabar publik; tidak menyediakan akun, formulir kontak, reservasi online, keranjang belanja, atau pembayaran." },
    { title: "Hosting dan catatan teknis", body: "Situs statis ini dilayani melalui Render. Layanan hosting dapat memproses alamat IP, jenis browser, waktu permintaan, dan catatan kesalahan yang diperlukan untuk mengirim dan melindungi layanan." },
    { title: "Tautan eksternal dan konten aktif", body: "Beranda dan kabar memuat linimasa resmi Facebook, sedangkan halaman karier memuat bingkai lowongan resmi 1111. Browser terhubung langsung ke Meta dan 1111 sesuai kebijakan privasi masing-masing layanan." },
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

function LocationPin() {
  return (
    <svg aria-hidden="true" className="rd-location-pin" viewBox="0 0 24 24">
      <path d="M12 21s7-5.7 7-12A7 7 0 0 0 5 9c0 6.3 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

function TextLink({ children, className = "", external = false, leadingIcon = null, to }) {
  const classes = `rd-text-link${className ? ` ${className}` : ""}`;
  if (external) {
    return (
      <a className={classes} href={to} rel="noreferrer" target="_blank">
        {leadingIcon}<span>{children}</span><Arrow />
      </a>
    );
  }

  return (
    <Link className={classes} to={to}>
      {leadingIcon}<span>{children}</span><Arrow />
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

function BrandStory({ brand, index, locations, presentation = "catalog", text }) {
  const branchCount = locations.filter((location) => location.brandId === brand.id).length;
  const isShowcase = presentation === "showcase";
  const storyImage = isShowcase
    ? (brand.media.showcase ?? brand.media.feature ?? brand.media.hero)
    : (brand.media.feature ?? brand.media.hero);

  return (
    <Reveal
      as="article"
      className={`rd-brand-story rd-brand-story--${index + 1} rd-brand-story--${brand.id}${isShowcase ? " rd-brand-story--showcase" : ""}`}
      variant="media"
    >
      <Link className="rd-brand-story__media" to={`/brands/${brand.id}`}>
        <img alt={brand.mediaAlt} decoding="async" loading="lazy" src={storyImage} />
        {isShowcase ? null : <span>{brand.name}</span>}
      </Link>
      <div className="rd-brand-story__content">
        {isShowcase || brand.id !== "youzi-pasta" ? (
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
    const facebookLinks = brand.socialLinks.filter((socialLink) => socialLink.platform === "facebook");
    return facebookLinks.map((socialLink) => {
      const linkedLocations = locations.filter((location) => location.facebook === socialLink.url);
      const label = facebookLinks.length > 1 && linkedLocations.length === 1
        ? linkedLocations[0].displayName
        : brand.name;
      return {
        id: `${brand.id}-${socialLink.id}`,
        label,
        pluginUrl: getFacebookPluginUrl(socialLink.url),
        url: socialLink.url,
      };
    });
  });
}

function FacebookLiveFeeds({ brands, locations, officialFacebookLabel, text }) {
  const feeds = getFacebookFeeds(brands, locations);

  return (
    <section className="rd-social-feeds rd-section">
      <div className="rd-shell">
        <Reveal>
          <SectionHeading intro={text.recentIntro}>{text.recentHeading}</SectionHeading>
          <p className="rd-social-feeds__note">{text.liveFeedNote}</p>
        </Reveal>
        <div aria-label={text.recentHeading} className="rd-social-feeds__rail">
          {feeds.map((feed, index) => (
            <Reveal as="article" className="rd-social-feed-card" delay={index * 70} key={feed.id} variant="media">
              <h3>{feed.label}</h3>
              <iframe
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                src={feed.pluginUrl}
                title={`${officialFacebookLabel}：${feed.label}`}
              />
              <TextLink external to={feed.url}>{officialFacebookLabel}</TextLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrganicBackdrop({ variant = "home" }) {
  if (variant === "home") {
    return (
      <>
        <svg
          aria-hidden="true"
          className="rd-organic-backdrop rd-organic-backdrop--home rd-organic-backdrop--desktop"
          preserveAspectRatio="none"
          viewBox="0 0 1536 1024"
        >
          <rect className="rd-patch rd-patch--tomato" height="1024" width="1536" />
          <path className="rd-patch rd-patch--cream" d="M-30-24H990c-38 125-58 218-70 322-11 95-34 164-18 215 18 57-80 120-202 162-108 32-221 45-341 50-128 10-246 0-389 23Z" />
          <path className="rd-patch rd-patch--cream-warm" d="M236-24H906V361c-147-13-276-61-392-145C393 128 300 48 236-24Z" />
          <path className="rd-patch rd-patch--yolk" d="M842-24h714v714c-142-47-270-55-388-18-130 41-232 28-322-13-74-34-101-91-80-167 31-111 40-207 37-299-3-86 9-158 39-217Z" />
          <path className="rd-patch rd-patch--leaf" d="M1536 83c-49 16-81 32-114 83-38 58-17 133 10 185 34 68-7 126-62 182-35 35-45 79-46 120l212-33Z" />
          <path className="rd-patch rd-patch--tomato" d="M241-10h525c-33 46-89 50-146 43-105-12-184-20-243 5-23 9-39 17-55 23-29-24-56-47-81-71Z" />
        </svg>
        <svg
          aria-hidden="true"
          className="rd-organic-backdrop rd-organic-backdrop--home rd-organic-backdrop--mobile"
          preserveAspectRatio="none"
          viewBox="0 0 430 1120"
        >
          <rect className="rd-patch rd-patch--tomato" height="1120" width="430" />
          <path className="rd-patch rd-patch--cream" d="M0 0h430v335c-40 28-79 39-122 32-54-8-83 17-99 73-21 76-63 121-126 137-29 7-55 12-77 17Z" />
          <path className="rd-patch rd-patch--cream-warm" d="M108 0h322v126c-47-10-90-6-132 14-45 21-88 8-125-33-26-28-47-64-65-107Z" />
          <path className="rd-patch rd-patch--yolk" d="M312 0h118v878c-43-18-88-19-134-7-62 16-104-8-122-72-17-61 4-126 20-192 21-87 11-165 28-256C241 249 270 132 312 0Z" />
          <path className="rd-patch rd-patch--leaf" d="M430 178c-43 15-72 42-83 82-15 53 15 96 21 144 7 52-27 92-53 137-22 38-25 83-8 132l123 29Z" />
          <path className="rd-patch rd-patch--tomato" d="M76-8h242c-22 50-65 67-112 55-58-15-90 16-130-55Z" />
        </svg>
      </>
    );
  }

  return (
    <>
      <svg
        aria-hidden="true"
        className={`rd-organic-backdrop rd-organic-backdrop--${variant} rd-organic-backdrop--desktop`}
        preserveAspectRatio="none"
        viewBox="0 0 1600 1024"
      >
        <path className="rd-patch rd-patch--yolk" d="M767-42h890v629c-163 72-307 38-448 89-155 57-276 22-420-39-89-38-122-150-92-256 40-143 6-267 70-423Z" />
        <path className="rd-patch rd-patch--cream" d="M-40-40h833c-46 149-11 270-61 393-44 108 40 204 49 312 10 122-55 222-178 258-193 56-421 11-643 101Z" />
        <path className="rd-patch rd-patch--tomato" d="M233-44h574c-58 60-131 99-230 99-126 0-219-12-344-99ZM-28 780c221-80 399-8 573-62 153-48 243-16 363 58 104 63 174 96 324 59 154-38 258-31 396 13v229H-28Z" />
        <path className="rd-patch rd-patch--leaf" d="M1458 121c104-63 172-64 221-39v664c-104 34-196 16-246-71-47-82-11-155 37-223 54-76-70-113-58-207 6-52 19-91 46-124Z" />
        <path className="rd-patch rd-patch--orange" d="M1187 628c142-49 315-36 493-111v387c-137 25-296 9-429-48-99-43-169-75-247-61 38-80 94-137 183-167Z" />
      </svg>
      <svg
        aria-hidden="true"
        className={`rd-organic-backdrop rd-organic-backdrop--${variant} rd-organic-backdrop--mobile`}
        preserveAspectRatio="none"
        viewBox="0 0 430 900"
      >
        <rect className="rd-patch rd-patch--yolk" height="900" width="430" />
        <path className="rd-patch rd-patch--cream" d="M0 0h430v394c-43 32-90 46-141 37-59-11-90 15-107 69-20 66-69 101-140 114L0 621Z" />
        <path className="rd-patch rd-patch--cream-warm" d="M0 0h316c-22 57-60 86-113 86-77 0-132-31-203-86Z" />
        <path className="rd-patch rd-patch--tomato" d="M89-8h264c-34 59-82 74-145 54-51-16-86-11-119-54Z" />
        <path className="rd-patch rd-patch--leaf" d="M430 354c-50 17-82 50-85 99-4 58 37 89 18 143-13 37-39 71-28 116l95 24Z" />
        <path className="rd-patch rd-patch--orange" d="M0 708c86-35 156-25 217 4 76 36 139 26 213-4v192H0Z" />
      </svg>
    </>
  );
}

function DoodleRays({ side }) {
  const paths = side === "left"
    ? ["M4 5c3 2 7 5 11 9", "M2 20c6-1 11 2 18 1", "M7 36c3-5 7-7 11-10"]
    : ["M21 7c-4 2-7 5-10 8", "M23 20c-7 1-12-2-18 2", "M18 35c-2-4-6-5-11-7"];
  return (
    <svg aria-hidden="true" className={`rd-doodle-rays rd-doodle-rays--${side}`} viewBox="0 0 24 40">
      {paths.map((path) => <path d={path} key={path} />)}
    </svg>
  );
}

function HeroBrandLine({ value }) {
  const names = value.split(" × ");
  if (names.length === 1) return <p className="rd-hero__brand-list">{value}</p>;

  return (
    <p aria-label={value} className="rd-hero__brand-list">
      {names.map((name, index) => (
        <span aria-hidden="true" key={name}>
          {index > 0 ? <i>×</i> : null}
          {name}
        </span>
      ))}
    </p>
  );
}

function GroupHero({ brands, text }) {
  const pastaBrand = brands.find((brand) => brand.id === "youzi-pasta");
  const tonkatsuBrand = brands.find((brand) => brand.id === "zhimayouzi");

  return (
    <section className="rd-hero">
      <OrganicBackdrop variant="home" />
      <div className="rd-hero__food-stage">
        {pastaBrand ? (
          <figure className="rd-hero__dish rd-hero__dish--pasta">
            <img
              alt={pastaBrand.mediaAlt}
              decoding="async"
              loading="eager"
              src={pastaBrand.media.homeHero ?? pastaBrand.media.hero}
              width={pastaBrand.media.homeHeroWidth}
              height={pastaBrand.media.homeHeroHeight}
            />
          </figure>
        ) : null}
        {tonkatsuBrand ? (
          <figure className="rd-hero__dish rd-hero__dish--tonkatsu">
            <img
              alt={tonkatsuBrand.mediaAlt}
              decoding="async"
              fetchPriority="high"
              loading="eager"
              src={tonkatsuBrand.media.homeHero ?? tonkatsuBrand.media.hero}
              width={tonkatsuBrand.media.homeHeroWidth}
              height={tonkatsuBrand.media.homeHeroHeight}
            />
          </figure>
        ) : null}
      </div>
      <Reveal className="rd-hero__copy" delay={140} variant="fade">
        <h1>
          {text.heroTitleLines
            ? text.heroTitleLines.map((line) => <span key={line}>{line}</span>)
            : text.heroTitle}
        </h1>
        <HeroBrandLine value={text.heroBody} />
        <div className="rd-hero__actions rd-hero__actions--single">
          <TextLink className="rd-text-link--ghost" leadingIcon={<LocationPin />} to="/locations">
            {text.heroStoreLink ?? text.findStore}
          </TextLink>
        </div>
      </Reveal>
      <div className="rd-hero__bridge">
        <svg aria-hidden="true" className="rd-hero__bridge-shape" preserveAspectRatio="none" viewBox="0 0 1500 210">
          <path d="M0 210V96C0 48 37 26 98 20c108-11 201 25 320 7 126-19 230-14 340 16 120 32 226-26 366-18 140 8 236-17 376 17v168Z" />
        </svg>
        <div className="rd-hero__bridge-content">
          <DoodleRays side="left" />
          <p>{text.heroPromise ?? text.brandHeading}</p>
          <DoodleRays side="right" />
        </div>
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <section aria-hidden="true" className="rd-hero-preview">
      <div className="rd-hero-preview__media rd-hero-preview__media--left">
        <img
          alt=""
          decoding="async"
          height="1064"
          loading="lazy"
          src="/assets/brand-media/youzi-branch-wenxin-full.jpg"
          width="1600"
        />
      </div>
      <div className="rd-hero-preview__media rd-hero-preview__media--right">
        <img
          alt=""
          decoding="async"
          height="1572"
          loading="lazy"
          src="/assets/brand-media/zhi-store.jpeg"
          width="1180"
        />
      </div>
    </section>
  );
}

function MissionBand({ text }) {
  return (
    <section className="rd-mission-band">
      <Reveal className="rd-mission-band__media" variant="media">
        <img alt="炸物下鍋的現點製作過程" loading="lazy" src="/assets/brand-media/zhi-frying-detail.jpg" />
      </Reveal>
      <Reveal className="rd-mission-band__copy" variant="right">
        <h2>{text.missionHeading ?? text.serviceFootprint}</h2>
        <p>{text.missionBody ?? text.brandIntro}</p>
        <TextLink to="/about">{text.missionLink ?? text.brandDetail}</TextLink>
      </Reveal>
    </section>
  );
}

function DiningLocator({ brands, locations, text }) {
  const [activeCity, setActiveCity] = useState("all");
  const cityOptions = [
    { id: "all", label: "全部" },
    { id: "新竹", label: "新竹" },
    { id: "桃園", label: "桃園" },
  ];
  const visibleLocations = activeCity === "all"
    ? locations
    : locations.filter((location) => location.city.includes(activeCity));
  const brandNames = new Map(brands.map((brand) => [brand.id, brand.name]));

  return (
    <section className="rd-home-locations rd-section">
      <div className="rd-shell">
        <div className="rd-home-locations__heading">
          <Reveal><h2>{text.locationHeadingNew ?? text.locationHeading}</h2></Reveal>
          <div aria-label="城市篩選" className="rd-home-locations__filters" role="group">
            {cityOptions.map((option) => (
              <button
                aria-pressed={activeCity === option.id}
                className={activeCity === option.id ? "is-active" : undefined}
                key={option.id}
                onClick={() => setActiveCity(option.id)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
          <TextLink to="/locations">{text.viewLocations}</TextLink>
        </div>
        <div aria-live="polite" className="rd-home-locations__rows">
          {visibleLocations.map((location) => (
            <Link className="rd-home-location" key={location.id} to={`/locations#${location.id}`}>
              <span className="rd-home-location__dot" />
              <strong>{brandNames.get(location.brandId)}</strong>
              <span>{location.displayName}</span>
              <span>{location.address}</span>
              <Arrow />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeUpdates({ text, updates }) {
  return (
    <section className="rd-home-updates">
      <div className="rd-shell rd-home-updates__inner">
        <Reveal>
          <h2>{text.updatesHeadingNew ?? text.recentHeading}</h2>
          <p>{text.updatesBodyNew ?? text.recentIntro}</p>
        </Reveal>
        <Reveal className="rd-home-updates__rail" delay={80} variant="media">
          {updates.slice(0, 3).map((update) => (
            <a href={update.source?.url} key={update.id} rel="noreferrer" target="_blank">
              <span>{update.category}</span>
              <strong>{update.title}</strong>
              <Arrow />
            </a>
          ))}
        </Reveal>
        <Reveal delay={140}>
          <TextLink to="/news">{text.viewAllUpdates}</TextLink>
        </Reveal>
      </div>
    </section>
  );
}

export function HomePage({ content }) {
  const { brands, locale, locations, updates } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];

  return (
    <main id="main-content" tabIndex={-1}>
      <GroupHero brands={brands} text={text} />
      <HeroPreview />

      <section className="rd-brand-choice rd-section">
        <div className="rd-shell">
          <Reveal>
            <SectionHeading intro={text.brandIntro}>{text.brandHeading}</SectionHeading>
          </Reveal>
          <div className="rd-brand-stories">
            {brands.map((brand, index) => (
              <BrandStory
                brand={brand}
                index={index}
                key={brand.id}
                locations={locations}
                presentation="showcase"
                text={text}
              />
            ))}
          </div>
        </div>
      </section>

      <MissionBand text={text} />
      <DiningLocator brands={brands} locations={locations} text={text} />
      <HomeUpdates text={text} updates={updates} />
    </main>
  );
}

function PageHero({ action = null, children, className = "", eyebrow, image = null, imageAlt = "", logo = null, title, tone = "yolk" }) {
  return (
    <section className={`rd-page-hero rd-page-hero--${tone}${image ? " rd-page-hero--with-media" : ""}${className ? ` ${className}` : ""}`}>
      <OrganicBackdrop variant={`page-${tone}`} />
      <Reveal className="rd-page-hero__copy" variant="left">
        <p className="rd-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
        {action}
      </Reveal>
      {image ? (
        <Reveal className="rd-page-hero__media" variant="media">
          <img alt={imageAlt} fetchPriority="high" src={image} />
          {logo ? <img alt="" aria-hidden="true" className="rd-page-hero__logo" src={logo} /> : null}
        </Reveal>
      ) : null}
    </section>
  );
}

function EditorialPicture({ alt, className = "", eager = false, visual }) {
  if (!visual?.src) return null;

  return (
    <img
      alt={alt ?? visual.alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      height={visual.height}
      loading={eager ? "eager" : "lazy"}
      sizes="(max-width: 760px) 100vw, (max-width: 1200px) 58vw, 52vw"
      src={visual.src}
      width={visual.width}
    />
  );
}

function StoryHeroVisual({ brands, label }) {
  return (
    <div className="rd-story-hero-visual">
      <figure className="rd-story-hero-visual__photo">
        <EditorialPicture alt="" eager visual={pageVisuals.about} />
      </figure>
      <div aria-label={label} className="rd-story-hero-visual__brands">
        {brands.map((brand) => <span key={brand.id}>{brand.name}</span>)}
      </div>
    </div>
  );
}

function MenuHeroVisual({ brands }) {
  const pastaBrand = brands.find((brand) => brand.id === "youzi-pasta");
  const tonkatsuBrand = brands.find((brand) => brand.id === "zhimayouzi");

  return (
    <div className="rd-menu-hero-visual">
      {pastaBrand ? (
        <img
          alt={pastaBrand.mediaAlt}
          className="rd-menu-hero-visual__pasta"
          decoding="async"
          fetchPriority="high"
          height={pastaBrand.media.homeHeroHeight}
          loading="eager"
          src={pastaBrand.media.homeHero}
          width={pastaBrand.media.homeHeroWidth}
        />
      ) : null}
      {tonkatsuBrand ? (
        <img
          alt={tonkatsuBrand.mediaAlt}
          className="rd-menu-hero-visual__tonkatsu"
          decoding="async"
          fetchPriority="high"
          height={tonkatsuBrand.media.homeHeroHeight}
          loading="eager"
          src={tonkatsuBrand.media.homeHero}
          width={tonkatsuBrand.media.homeHeroWidth}
        />
      ) : null}
    </div>
  );
}

function LocationsHeroVisual({ brands, locations }) {
  return (
    <div className="rd-locations-hero-visual">
      <figure className="rd-locations-hero-visual__photo">
        <EditorialPicture alt="" eager visual={pageVisuals.locations} />
      </figure>
      <div className="rd-locations-hero-visual__map">
        <RedesignMap brands={brands} compact locations={locations} />
      </div>
      <div className="rd-locations-hero-visual__list">
        {locations.slice(0, 3).map((location) => (
          <a href={`#${location.id}`} key={location.id}>
            <span>{location.city}</span>
            <strong>{location.displayName}</strong>
          </a>
        ))}
      </div>
    </div>
  );
}

function NewsHeroVisual({ updates }) {
  const [featured, ...recent] = updates;
  if (!featured) return null;

  return (
    <div className="rd-news-hero-visual">
      <a
        className="rd-news-hero-visual__feature"
        href={featured.source?.url}
        rel="noreferrer"
        target="_blank"
      >
        <img alt="" aria-hidden="true" decoding="async" fetchPriority="high" src={featured.media} />
        <span>{featured.date}・{featured.category}</span>
        <strong>{featured.title}</strong>
      </a>
      <div className="rd-news-hero-visual__recent">
        {recent.slice(0, 3).map((update) => (
          <a href={update.source?.url} key={update.id} rel="noreferrer" target="_blank">
            <span>{update.date}</span>
            <strong>{update.title}</strong>
            <Arrow />
          </a>
        ))}
      </div>
    </div>
  );
}

function CareersHeroVisual() {
  return (
    <div className="rd-careers-hero-visual">
      <figure className="rd-careers-hero-visual__main">
        <img
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          height="1883"
          loading="eager"
          src="/assets/brand-media/zhi-frying-detail.jpg"
          width="1256"
        />
      </figure>
      <figure className="rd-careers-hero-visual__detail">
        <EditorialPicture alt="" visual={pageVisuals.careers} />
      </figure>
    </div>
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
      <EditorialPageHero
        actions={[{ label: copy.pages.about.action, to: "/brands" }]}
        body={copy.pages.about.body}
        eyebrow={copy.pages.about.eyebrow}
        facts={metricItems}
        title={copy.pages.about.title}
        tone="tomato"
        variant="story"
        visual={<StoryHeroVisual brands={brands} label={text.brandGroupLabel} />}
        visualLabel={text.storyVisualLabel}
      />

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
                <p>{brand.category}</p>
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
  const localizedMenuProfiles = useMemo(() => {
    if (locale === "zh-TW") return menuProfiles;

    return menuProfiles.map((profile) => {
      const brand = brands.find((item) => item.id === profile.brandId);
      return {
        brandId: profile.brandId,
        id: profile.id,
        image: {
          ...profile.image,
          alt: brand?.mediaAlt ?? "",
        },
      };
    });
  }, [brands, locale]);

  return (
    <main id="main-content" tabIndex={-1}>
      <EditorialPageHero
        actions={[{ href: "#menu-showcase", label: copy.pages.brands.action }]}
        body={copy.pages.brands.body}
        eyebrow={copy.pages.brands.eyebrow}
        title={copy.pages.brands.title}
        tone="yolk"
        variant="menu"
        visual={<MenuHeroVisual brands={brands} />}
        visualLabel={text.menuVisualLabel}
      />
      <MenuShowcase
        brands={brands}
        locations={locations}
        profiles={localizedMenuProfiles}
        text={{
          brandDetail: text.brandDetail,
          categoriesHeading: text.categoriesHeading,
          heading: text.menuShowcaseHeading,
          intro: text.menuShowcaseIntro,
          navigationLabel: text.menuShowcaseNavigation,
          officialFacebook: text.officialFacebook,
          officialMenu: text.officialMenu,
          storeUnit: text.storeUnit,
          visitWebsite: text.visitWebsite,
        }}
      />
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
  const brandTone = brand.id === "youzi-pasta" ? "tomato" : brand.id === "zhimayouzi" ? "yolk" : "leaf";

  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero
        action={<TextLink external to={officialUrl}>{brand.website ? copy.ui.visitWebsite : copy.ui.officialFacebook}</TextLink>}
        className={`rd-page-hero--brand rd-page-hero--brand-${brand.id}`}
        eyebrow={brand.category}
        image={brand.media.hero}
        imageAlt={brand.mediaAlt}
        logo={brand.id !== "youzi-pasta" ? brand.media.logo : null}
        title={brand.name}
        tone={brandTone}
      >
        <p>{brand.description}</p>
      </PageHero>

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
      <EditorialPageHero
        actions={[{ href: "#store-directory", label: copy.pages.locations.action }]}
        body={copy.pages.locations.body}
        eyebrow={copy.pages.locations.eyebrow}
        facts={[
          { label: text.storeUnit, value: locations.length },
          { label: text.serviceRegionsLabel, value: text.locationEyebrow },
        ]}
        title={copy.pages.locations.title}
        tone="leaf"
        variant="locations"
        visual={<LocationsHeroVisual brands={brands} locations={locations} />}
        visualLabel={text.locationsVisualLabel}
      />

      <section className="rd-directory rd-section" id="store-directory">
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
  const { brands, copy, locale, locations, updates } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];

  return (
    <main id="main-content" tabIndex={-1}>
      <EditorialPageHero
        actions={[{ href: "#official-updates", label: copy.pages.news.action }]}
        body={copy.pages.news.body}
        eyebrow={copy.pages.news.eyebrow}
        title={copy.pages.news.title}
        tone="tomato"
        variant="news"
        visual={<NewsHeroVisual updates={updates} />}
        visualLabel={text.newsVisualLabel}
      />

      <div id="official-updates">
        <FacebookLiveFeeds
          brands={brands}
          locations={locations}
          officialFacebookLabel={copy.ui.officialFacebook}
          text={text}
        />
      </div>
    </main>
  );
}

export function CareersPage({ content }) {
  const { brands, copy, locale, recruitmentSources, updates } = content;
  const text = experienceText[locale] ?? experienceText["zh-TW"];
  const sourceText = careerSourceText[locale] ?? careerSourceText["zh-TW"];
  const recruitment = updates.find((item) => item.type === "recruitment");
  const liveSource = recruitmentSources.find((source) => source.embedUrl);
  const otherSources = recruitmentSources.filter((source) => !source.embedUrl);
  const getSourceBrands = (source) =>
    source.brandIds
      .map((brandId) => brands.find((brand) => brand.id === brandId)?.name)
      .filter(Boolean)
      .join("、");
  const youhaoduozhi = brands.find((brand) => brand.id === "youhaoduozhi");

  return (
    <main id="main-content" tabIndex={-1}>
      <EditorialPageHero
        actions={[{ href: "#current-openings", label: copy.pages.careers.action }]}
        body={copy.pages.careers.body}
        eyebrow={copy.pages.careers.eyebrow}
        facts={[
          { label: text.workAreaLabel, value: text.locationEyebrow },
          { label: text.jobTypesLabel, value: text.jobTypesValue },
        ]}
        title={copy.pages.careers.title}
        tone="orange"
        variant="careers"
        visual={<CareersHeroVisual />}
        visualLabel={text.careersVisualLabel}
      />
      <section className="rd-career-source rd-section" id="current-openings">
        <div className="rd-shell">
          <div className="rd-career-source__layout">
            <Reveal>
              <UpdateMeta update={recruitment} />
              <h2>{recruitment.title}</h2>
              <p>{recruitment.summary}</p>
              <p className="rd-source-note">{copy.ui.jobChangeNotice}</p>
            </Reveal>
            <Reveal className="rd-career-source__links" variant="right">
              {recruitmentSources.map((source) => (
                <TextLink external key={source.id} to={source.url}>{source.platform}</TextLink>
              ))}
              {youhaoduozhi?.socialLinks[0] ? (
                <TextLink external to={youhaoduozhi.socialLinks[0].url}>
                  {youhaoduozhi.name}・{copy.ui.officialFacebook}
                </TextLink>
              ) : null}
            </Reveal>
          </div>

          {liveSource ? (
            <Reveal as="section" className="rd-career-live" variant="media">
              <div className="rd-career-live__heading">
                <div>
                  <p className="rd-eyebrow">{sourceText.syncEyebrow}</p>
                  <h2>{sourceText.syncHeading}</h2>
                  <p>{sourceText.syncBody}</p>
                </div>
                <TextLink external to={liveSource.url}>{sourceText.openAll}</TextLink>
              </div>
              <div className="rd-career-live__frame">
                <iframe
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={liveSource.embedUrl}
                  title={sourceText.iframeTitle}
                />
              </div>
              <p className="rd-source-note">{sourceText.embeddedLanguage}</p>
            </Reveal>
          ) : null}

          <section className="rd-career-platforms">
            <Reveal>
              <h2>{sourceText.otherHeading}</h2>
              <p className="rd-source-note">{sourceText.relationNote}</p>
            </Reveal>
            <div className="rd-career-platforms__rows">
              {otherSources.map((source, index) => (
                <Reveal as="article" className="rd-career-platform-row" delay={index * 80} key={source.id}>
                  <div>
                    <p>{source.platform}</p>
                    <h3>{source.employer}</h3>
                  </div>
                  <dl>
                    <div>
                      <dt>{sourceText.employerLabel}</dt>
                      <dd>{source.employer}</dd>
                    </div>
                    <div>
                      <dt>{sourceText.brandsLabel}</dt>
                      <dd>{getSourceBrands(source)}</dd>
                    </div>
                  </dl>
                  <TextLink external to={source.url}>{sourceText.openPlatform}</TextLink>
                </Reveal>
              ))}
            </div>
          </section>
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
      <PageHero
        className="rd-page-hero--privacy"
        eyebrow={copy.pages.privacy.eyebrow}
        title={copy.pages.privacy.title}
        tone="orange"
      >
        <p>{copy.pages.privacy.body}</p>
      </PageHero>
      <article className="rd-legal rd-shell rd-section">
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
    <main id="main-content" tabIndex={-1}>
      <PageHero
        action={<TextLink to="/">{copy.pages.notFound.action}</TextLink>}
        className="rd-page-hero--not-found"
        eyebrow={copy.pages.notFound.eyebrow}
        title={copy.pages.notFound.title}
        tone="leaf"
      >
        <p>{copy.pages.notFound.body}</p>
      </PageHero>
    </main>
  );
}
