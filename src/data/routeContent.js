const externalUrls = {
  youziWebsite: "https://yoozipasta.com",
  zhimayouziWebsite: "https://zhimayouzi.com",
  youziHsinchuFacebook:
    "https://www.facebook.com/p/有籽義麵-義式湯麵專賣店-61556839517593/",
  youziWenxinFacebook:
    "https://www.facebook.com/profile.php?id=61569370244646",
  youziYangmeiFacebook:
    "https://www.facebook.com/profile.php?id=61581159484491",
  zhimayouziFacebook:
    "https://www.facebook.com/profile.php?id=100063979874063",
  youhaoduozhiFacebook:
    "https://www.facebook.com/profile.php?id=61589190224345",
};

export const routeContent = {
  "zh-TW": {
    nav: {
      home: "首頁",
      about: "關於我們",
      brands: "旗下品牌",
      locations: "據點資訊",
      news: "最新消息",
      careers: "人才招募",
      contact: "聯絡我們",
      privacy: "隱私權說明",
    },
    home: {
      heroTitle: "把每一餐，做成值得再來一次的日常。",
      heroBody:
        "餐飲有限公司串連有籽義麵、芝麻有籽與有好多籽三個營運品牌，從餐點、服務到門市日常，逐步整理每個品牌的清楚入口。",
      primaryCta: { label: "認識旗下品牌", to: "/brands" },
      secondaryCta: { label: "查看據點資訊", to: "/locations" },
      ticker: ["三個品牌皆已營運", "五個已整理據點", "兩個品牌官網"],
      brandsTitle: "三個品牌，各自把一件事做好。",
      brandsBody:
        "有籽義麵與芝麻有籽已有獨立官網；有好多籽已開始營運並提供官方 Facebook，品牌影像與完整資料將在取得後補上。",
      facts: [
        { value: 3, label: "營運品牌" },
        { value: 5, label: "已整理據點" },
        { value: 2, label: "品牌官網" },
      ],
      newsTitle: "品牌近況與官方入口",
      closingTitle: "下一餐，從離你最近的品牌開始。",
      closingBody:
        "查看已整理的門市資訊；實際營業時間、菜單與臨時公告，請再以品牌官網、官方 Facebook 或門市電話為準。",
    },
    pageIntro: {
      about: {
        kicker: "關於我們",
        title: "把三個營運品牌，整理成一個清楚的集團入口。",
        body:
          "公司名稱目前暫以「餐飲有限公司」呈現。正式名稱、公司沿革與組織資料會在確認後更新，不以未核實內容填補空白。",
      },
      brands: {
        kicker: "旗下品牌",
        title: "從義式湯麵、日式豬排，到持續營運的新品牌。",
        body:
          "三個品牌皆已開始營運。官網、社群與現有影像依品牌資料完整度分別呈現，尚未取得的資訊會直接標示待補。",
      },
      locations: {
        kicker: "據點資訊",
        title: "先選品牌，再找到適合前往的門市。",
        body:
          "目前整理五個門市據點。地址與電話以已提供資料呈現，出發前請向品牌官方管道確認當日營業狀況。",
      },
      news: {
        kicker: "最新消息",
        title: "不編造日期，只整理能被確認的品牌近況。",
        body:
          "這裡先提供各品牌的官方網站、Facebook 與資料更新狀態；新品、營業異動與門市公告請以品牌發布內容為準。",
      },
      careers: {
        kicker: "人才招募",
        title: "餐廳的每一天，需要前場、廚房與管理一起完成。",
        body:
          "目前先說明可能的工作方向。實際職缺、地點、薪資與應徵方式，待公司確認後才會正式發布。",
      },
      contact: {
        kicker: "聯絡我們",
        title: "公司資料待確認，品牌問題可先從官方入口開始。",
        body:
          "總公司電話、信箱與地址尚未提供。門市、菜單或營業問題，請優先使用下方品牌官網、Facebook 或門市電話。",
      },
      privacy: {
        kicker: "隱私權說明",
        title: "只說明這個網站目前實際涉及的資料處理。",
        body:
          "本站目前是提供公司、品牌與門市資訊的靜態網站，沒有表單、會員、追蹤分析或社群嵌入功能。",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "官方入口持續更新",
        title: "三個門市 Facebook 入口已整理",
        summary:
          "可依所在區域前往新竹、竹北文信與楊梅的 Facebook，查看門市自行發布的最新消息。",
        links: [
          { label: "新竹 Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "竹北文信 Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "楊梅 Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻有籽（芝麻柚子）",
        status: "官方入口持續更新",
        title: "品牌官網與 Facebook 可直接前往",
        summary:
          "菜單、門市服務與品牌公告可先至官網或官方 Facebook 查詢，實際資訊以品牌發布內容為準。",
        links: [
          { label: "芝麻有籽官網", href: externalUrls.zhimayouziWebsite },
          { label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽",
        status: "官方 Facebook 已提供",
        title: "官方 Facebook 已上線，網站與影像資料持續補齊",
        summary:
          "品牌已開始營運，可先由官方 Facebook 查看品牌發布內容；獨立官網、品牌影像與完整介紹仍待確認資料後補上。",
        links: [
          { label: "有好多籽 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "待公司確認",
      fields: {
        companyName: "公司名稱",
        email: "公司電子郵件",
        phone: "公司電話",
        address: "總公司地址",
        hours: "聯絡服務時間",
      },
      brandWebsitesLabel: "品牌官網",
      socialTitle: "品牌官方 Facebook",
      socialIntro: "以下為目前已確認的品牌社群入口，連結將另開新視窗。",
      externalLinkNote:
        "外部網站的內容與資料處理方式，依各平台自己的規範辦理。",
      brandWebsites: [
        { label: "有籽義麵官網", href: externalUrls.youziWebsite },
        { label: "芝麻有籽官網", href: externalUrls.zhimayouziWebsite },
      ],
      socials: [
        { brandId: "youzi-pasta", label: "有籽義麵・新竹 Facebook", href: externalUrls.youziHsinchuFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵・竹北文信 Facebook", href: externalUrls.youziWenxinFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵・楊梅 Facebook", href: externalUrls.youziYangmeiFacebook },
        { brandId: "zhimayouzi", label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        { brandId: "youhaoduozhi", label: "有好多籽 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "適用於目前網站版本",
      intro:
        "本說明僅涵蓋餐飲有限公司官方網站目前實際提供的功能；若日後增加表單、會員、分析工具或其他資料功能，會先更新本頁內容。",
      sections: [
        {
          title: "本站目前不主動蒐集的資料",
          body:
            "本站目前沒有聯絡表單、會員帳號、線上訂位或付款功能，也未安裝網站分析、廣告像素或社群追蹤程式。網站程式不會自行使用 Cookie 或 localStorage 儲存訪客資料。",
        },
        {
          title: "服務運作可能產生的技術紀錄",
          body:
            "網站由 Render 等網路服務提供運作與傳輸。主機或網路服務的標準紀錄可能包含 IP 位址、瀏覽器或裝置類型、請求時間、瀏覽網址與回應狀態，用於維持服務、安全防護與故障排查；此類紀錄由相關服務依其政策管理。",
        },
        {
          title: "外部連結",
          body:
            "本站僅以一般連結導向品牌官網、Facebook 與 Google 地圖，不在頁面中嵌入 Facebook 外掛。離開本站後，外部服務可能依其隱私權政策處理資料，本站無法控制其內容或設定。",
        },
        {
          title: "資料安全與後續更新",
          body:
            "本站不會販售訪客資料。若未來新增需要蒐集資料的功能，將說明蒐集目的、資料類別、使用方式、保存期間與聯絡窗口，並同步更新本頁。",
        },
      ],
      contactNote:
        "隱私相關聯絡方式將在公司電子郵件確認後補上；目前本站不接受或保存透過網站送出的個人資料。",
    },
    notFound: {
      title: "找不到這個頁面",
      body: "網址可能已變更，或頁面尚未建立。請回到首頁重新選擇內容。",
      backHome: "回到首頁",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      brands: "Brands",
      locations: "Locations",
      news: "News",
      careers: "Careers",
      contact: "Contact",
      privacy: "Privacy",
    },
    home: {
      heroTitle: "Make every meal part of a day worth returning to.",
      heroBody:
        "餐飲有限公司 brings together three operating brands—Yoozi Pasta, Zhimayouzi, and Youhaoduozhi—and provides a clear route to their food, service, and restaurant information.",
      primaryCta: { label: "Explore our brands", to: "/brands" },
      secondaryCta: { label: "Find a location", to: "/locations" },
      ticker: ["3 operating brands", "5 listed locations", "2 brand websites"],
      brandsTitle: "Three brands, each focused on doing one thing well.",
      brandsBody:
        "Yoozi Pasta and Zhimayouzi have dedicated websites. Youhaoduozhi is operating and now has an official Facebook page; its official images and full profile are still being prepared.",
      facts: [
        { value: 3, label: "Operating brands" },
        { value: 5, label: "Listed locations" },
        { value: 2, label: "Brand websites" },
      ],
      newsTitle: "Brand updates and official channels",
      closingTitle: "Start your next meal with the brand nearest you.",
      closingBody:
        "Browse the locations currently listed here. For same-day hours, menus, and temporary notices, confirm with the brand website, official Facebook page, or restaurant directly.",
    },
    pageIntro: {
      about: {
        kicker: "About",
        title: "One clear group entry point for three operating brands.",
        body:
          "The company name is temporarily displayed as 餐飲有限公司. The legal name, history, and organisation details will be added only after they have been confirmed.",
      },
      brands: {
        kicker: "Our brands",
        title: "From soup pasta and Japanese pork cutlets to a growing third brand.",
        body:
          "All three brands are operating. Websites, social channels, and imagery are shown according to the material currently available; missing details are marked plainly.",
      },
      locations: {
        kicker: "Locations",
        title: "Choose a brand, then find the restaurant that suits your visit.",
        body:
          "Five locations are currently listed. Addresses and telephone numbers reflect the material supplied; check the brand’s official channels before travelling.",
      },
      news: {
        kicker: "News",
        title: "Confirmed brand updates, without invented dates.",
        body:
          "This page first brings together official websites, Facebook pages, and publication status. Product and opening-hour notices remain with each brand.",
      },
      careers: {
        kicker: "Careers",
        title: "Every service depends on front of house, kitchen, and management working together.",
        body:
          "We currently describe possible areas of work only. Vacancies, workplace, pay, and application details will be published after company confirmation.",
      },
      contact: {
        kicker: "Contact",
        title: "Company details are pending; brand questions can start with an official channel.",
        body:
          "A headquarters telephone number, email address, and street address have not yet been supplied. For restaurant questions, use the links and restaurant numbers below.",
      },
      privacy: {
        kicker: "Privacy",
        title: "A description of the data handling this website actually uses.",
        body:
          "This is currently a static information website with no forms, member accounts, analytics, advertising pixels, or embedded social widgets.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "Yoozi Pasta",
        status: "Official channels updated as available",
        title: "Facebook links for three restaurant areas",
        summary:
          "Visit the Hsinchu, Zhubei Wenxin, or Yangmei Facebook page for updates published by the relevant restaurant.",
        links: [
          { label: "Hsinchu Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "Zhubei Wenxin Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "Yangmei Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "Zhimayouzi (芝麻有籽 / 芝麻柚子)",
        status: "Official channels updated as available",
        title: "The brand website and Facebook page are available",
        summary:
          "Use the website or official Facebook page for menus, restaurant services, and brand notices. The brand’s own publication is the current source.",
        links: [
          { label: "Zhimayouzi website", href: externalUrls.zhimayouziWebsite },
          { label: "Zhimayouzi Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "Youhaoduozhi (有好多籽)",
        status: "Official Facebook available",
        title: "Official Facebook is available; website and imagery are still pending",
        summary:
          "The brand is operating, and its official Facebook page is now available for published updates. A dedicated website, official imagery, and a full profile will be added after confirmation.",
        links: [
          { label: "Youhaoduozhi Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "Pending company confirmation",
      fields: {
        companyName: "Company name",
        email: "Company email",
        phone: "Company telephone",
        address: "Headquarters address",
        hours: "Contact hours",
      },
      brandWebsitesLabel: "Brand websites",
      socialTitle: "Official brand Facebook pages",
      socialIntro: "These are the currently confirmed social links. They open in a new window.",
      externalLinkNote: "External sites manage their content and data under their own policies.",
      brandWebsites: [
        { label: "Yoozi Pasta website", href: externalUrls.youziWebsite },
        { label: "Zhimayouzi website", href: externalUrls.zhimayouziWebsite },
      ],
      socials: [
        { brandId: "youzi-pasta", label: "Yoozi Pasta · Hsinchu Facebook", href: externalUrls.youziHsinchuFacebook },
        { brandId: "youzi-pasta", label: "Yoozi Pasta · Zhubei Wenxin Facebook", href: externalUrls.youziWenxinFacebook },
        { brandId: "youzi-pasta", label: "Yoozi Pasta · Yangmei Facebook", href: externalUrls.youziYangmeiFacebook },
        { brandId: "zhimayouzi", label: "Zhimayouzi Facebook", href: externalUrls.zhimayouziFacebook },
        { brandId: "youhaoduozhi", label: "Youhaoduozhi Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "Applies to the current version of this website",
      intro:
        "This notice covers only the features currently provided by the 餐飲有限公司 corporate website. It will be updated before forms, accounts, analytics, or other data features are introduced.",
      sections: [
        {
          title: "Information this website does not actively collect",
          body:
            "There is currently no contact form, member account, online reservation, or payment function. No analytics service, advertising pixel, or social tracking script has been installed. The site code does not use cookies or localStorage to store visitor information.",
        },
        {
          title: "Technical records that may be generated in service operation",
          body:
            "The website is delivered through hosting and network services including Render. Standard server or network logs may contain an IP address, browser or device type, request time, requested URL, and response status for service operation, security, and fault diagnosis. Those records are managed by the relevant provider under its policy.",
        },
        {
          title: "External links",
          body:
            "This site uses ordinary links to brand websites, Facebook, and Google Maps; it does not embed a Facebook plugin. Once you leave this site, the external service may handle data under its own privacy policy, which this site cannot control.",
        },
        {
          title: "Security and future updates",
          body:
            "This site does not sell visitor information. Before any future feature collects information, this page will explain the purpose, categories, use, retention period, and contact route.",
        },
      ],
      contactNote:
        "A privacy contact will be added after the company email address is confirmed. This website currently accepts and stores no personal information submitted through the site.",
    },
    notFound: {
      title: "Page not found",
      body: "The address may have changed, or the page may not exist yet. Return home to choose another section.",
      backHome: "Back to home",
    },
  },

  ja: {
    nav: {
      home: "ホーム",
      about: "会社情報",
      brands: "ブランド",
      locations: "店舗情報",
      news: "お知らせ",
      careers: "採用情報",
      contact: "お問い合わせ",
      privacy: "プライバシー",
    },
    home: {
      heroTitle: "一食一食を、また来たくなる日常に。",
      heroBody:
        "餐飲有限公司は、有籽義麵、芝麻有籽、有好多籽の運営中の3ブランドをつなぎ、料理、サービス、店舗情報へのわかりやすい入口を整えています。",
      primaryCta: { label: "ブランドを見る", to: "/brands" },
      secondaryCta: { label: "店舗を探す", to: "/locations" },
      ticker: ["運営中の3ブランド", "掲載中の5店舗", "2つのブランドサイト"],
      brandsTitle: "3つのブランド、それぞれが一つのことを丁寧に。",
      brandsBody:
        "有籽義麵と芝麻有籽には公式サイトがあります。有好多籽も営業中で、公式Facebookを公開しています。公式写真と詳しいブランド情報は確認後に追加します。",
      facts: [
        { value: 3, label: "運営ブランド" },
        { value: 5, label: "掲載店舗" },
        { value: 2, label: "ブランドサイト" },
      ],
      newsTitle: "ブランドの近況と公式窓口",
      closingTitle: "次の一食は、いちばん近いブランドから。",
      closingBody:
        "現在掲載中の店舗情報をご覧ください。当日の営業時間、メニュー、臨時のお知らせは、ブランドサイト、公式Facebook、または店舗へご確認ください。",
    },
    pageIntro: {
      about: {
        kicker: "会社情報",
        title: "運営中の3ブランドを、一つのわかりやすい入口に。",
        body:
          "会社名は現在、仮称の「餐飲有限公司」で表示しています。正式名称、沿革、組織情報は、確認が取れたものから追加します。",
      },
      brands: {
        kicker: "ブランド",
        title: "スープパスタ、日本式とんかつ、そして営業を続ける第3のブランド。",
        body:
          "3ブランドはいずれも営業中です。公式サイト、SNS、写真は現在提供できる資料に合わせて掲載し、未確認の情報は明確に示します。",
      },
      locations: {
        kicker: "店舗情報",
        title: "ブランドを選び、行きたい店舗を探す。",
        body:
          "現在5店舗を掲載しています。住所と電話番号は提供済みの資料に基づきます。ご来店前にブランドの公式窓口で営業状況をご確認ください。",
      },
      news: {
        kicker: "お知らせ",
        title: "架空の日付を置かず、確認できる近況だけを。",
        body:
          "まずは公式サイト、Facebook、情報の更新状況をまとめています。新商品や営業時間変更は、各ブランドのお知らせをご確認ください。",
      },
      careers: {
        kicker: "採用情報",
        title: "毎日の営業は、ホール、厨房、運営の連携で成り立ちます。",
        body:
          "現在は想定される仕事分野のみを案内しています。募集職種、勤務地、給与、応募方法は、会社確認後に正式掲載します。",
      },
      contact: {
        kicker: "お問い合わせ",
        title: "会社情報は確認中。ブランドへのご質問は公式窓口から。",
        body:
          "本社の電話番号、メールアドレス、所在地はまだ提供されていません。店舗に関するご質問は、下記の公式リンクまたは店舗電話をご利用ください。",
      },
      privacy: {
        kicker: "プライバシー",
        title: "このサイトで実際に行われるデータ処理だけをご説明します。",
        body:
          "現在は会社、ブランド、店舗情報を提供する静的サイトで、フォーム、会員機能、アクセス解析、広告ピクセル、SNS埋め込みはありません。",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "公式窓口を随時更新",
        title: "3つの店舗エリアのFacebookを掲載",
        summary:
          "新竹、竹北文信、楊梅の各Facebookから、それぞれの店舗が発信する最新情報をご確認いただけます。",
        links: [
          { label: "新竹 Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "竹北文信 Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "楊梅 Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻有籽（芝麻柚子）",
        status: "公式窓口を随時更新",
        title: "ブランドサイトとFacebookをご利用いただけます",
        summary:
          "メニュー、店舗サービス、ブランドのお知らせは、公式サイトまたはFacebookをご確認ください。最新情報はブランド発信を優先します。",
        links: [
          { label: "芝麻有籽 公式サイト", href: externalUrls.zhimayouziWebsite },
          { label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽",
        status: "公式Facebook公開中",
        title: "公式Facebookを公開、公式サイトと写真資料は準備中",
        summary:
          "ブランドは営業中です。最新の発信は公式Facebookでご確認いただけます。公式サイト、ブランド写真、詳しい紹介は確認後に追加します。",
        links: [
          { label: "有好多籽 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "会社確認中",
      fields: {
        companyName: "会社名",
        email: "会社メールアドレス",
        phone: "会社電話番号",
        address: "本社所在地",
        hours: "お問い合わせ対応時間",
      },
      brandWebsitesLabel: "ブランド公式サイト",
      socialTitle: "ブランド公式Facebook",
      socialIntro: "現在確認済みの公式SNSです。リンクは別ウィンドウで開きます。",
      externalLinkNote: "外部サイトの内容とデータ処理は、各サービスの規約に従います。",
      brandWebsites: [
        { label: "有籽義麵 公式サイト", href: externalUrls.youziWebsite },
        { label: "芝麻有籽 公式サイト", href: externalUrls.zhimayouziWebsite },
      ],
      socials: [
        { brandId: "youzi-pasta", label: "有籽義麵・新竹 Facebook", href: externalUrls.youziHsinchuFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵・竹北文信 Facebook", href: externalUrls.youziWenxinFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵・楊梅 Facebook", href: externalUrls.youziYangmeiFacebook },
        { brandId: "zhimayouzi", label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        { brandId: "youhaoduozhi", label: "有好多籽 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "現在のサイト版に適用",
      intro:
        "本説明は、餐飲有限公司の公式サイトが現在提供している機能のみを対象とします。今後フォーム、会員機能、解析ツールなどを追加する場合は、導入前に内容を更新します。",
      sections: [
        {
          title: "現在、当サイトが積極的に収集しない情報",
          body:
            "お問い合わせフォーム、会員アカウント、オンライン予約、決済機能はありません。アクセス解析、広告ピクセル、SNS追跡スクリプトも導入していません。サイトのプログラムは、訪問者情報を保存するためにCookieまたはlocalStorageを使用しません。",
        },
        {
          title: "サービス運用で生成される可能性がある技術記録",
          body:
            "サイトはRenderなどのホスティング・通信サービスを通じて配信されます。標準的なサーバーまたはネットワークログには、IPアドレス、ブラウザや端末の種類、リクエスト時刻、閲覧URL、応答状態が、運用、安全対策、障害調査のために記録される場合があります。各記録は該当事業者の方針に従って管理されます。",
        },
        {
          title: "外部リンク",
          body:
            "当サイトはブランドサイト、Facebook、Googleマップへ通常のリンクで案内し、Facebookプラグインは埋め込みません。外部サイトへ移動した後は、各サービスがそのプライバシーポリシーに従ってデータを処理する場合があります。",
        },
        {
          title: "安全管理と今後の更新",
          body:
            "当サイトが訪問者情報を販売することはありません。将来、情報を収集する機能を追加する場合は、目的、情報の種類、利用方法、保存期間、連絡先を本ページで説明します。",
        },
      ],
      contactNote:
        "会社メールアドレスの確認後、プライバシーに関する連絡先を追加します。現在、当サイトを通じて送信された個人情報を受け付けたり保存したりする機能はありません。",
    },
    notFound: {
      title: "ページが見つかりません",
      body: "URLが変更されたか、ページがまだ作成されていない可能性があります。ホームへ戻ってお選びください。",
      backHome: "ホームへ戻る",
    },
  },

  ko: {
    nav: {
      home: "홈",
      about: "회사 소개",
      brands: "브랜드",
      locations: "매장 안내",
      news: "소식",
      careers: "채용",
      contact: "문의",
      privacy: "개인정보 안내",
    },
    home: {
      heroTitle: "매 끼니를, 다시 찾고 싶은 일상으로.",
      heroBody:
        "餐飲有限公司는 현재 운영 중인 有籽義麵, 芝麻有籽, 有好多籽 세 브랜드를 연결하고 음식, 서비스, 매장 정보로 이어지는 명확한 길을 제공합니다.",
      primaryCta: { label: "브랜드 살펴보기", to: "/brands" },
      secondaryCta: { label: "매장 찾기", to: "/locations" },
      ticker: ["운영 중인 브랜드 3개", "안내 중인 매장 5곳", "브랜드 웹사이트 2개"],
      brandsTitle: "세 개의 브랜드, 저마다 한 가지를 제대로.",
      brandsBody:
        "有籽義麵와 芝麻有籽는 별도 웹사이트를 운영합니다. 有好多籽도 영업 중이며 공식 Facebook을 운영합니다. 공식 이미지와 상세 정보는 확인 후 추가합니다.",
      facts: [
        { value: 3, label: "운영 브랜드" },
        { value: 5, label: "안내 중인 매장" },
        { value: 2, label: "브랜드 웹사이트" },
      ],
      newsTitle: "브랜드 근황과 공식 채널",
      closingTitle: "다음 식사는 가장 가까운 브랜드에서 시작해 보세요.",
      closingBody:
        "현재 정리된 매장 정보를 확인하세요. 당일 영업시간, 메뉴, 임시 공지는 브랜드 웹사이트, 공식 Facebook 또는 매장에 다시 확인해 주세요.",
    },
    pageIntro: {
      about: {
        kicker: "회사 소개",
        title: "운영 중인 세 브랜드를 하나의 명확한 입구로 연결합니다.",
        body:
          "회사명은 현재 임시 명칭인 ‘餐飲有限公司’로 표시합니다. 정식 명칭, 연혁, 조직 정보는 확인된 뒤에만 추가합니다.",
      },
      brands: {
        kicker: "브랜드",
        title: "수프 파스타와 일식 돈가스, 그리고 운영을 이어 가는 세 번째 브랜드.",
        body:
          "세 브랜드 모두 영업 중입니다. 공식 웹사이트, 소셜 채널, 이미지는 현재 확보된 자료에 맞춰 제공하며 누락된 내용은 분명하게 표시합니다.",
      },
      locations: {
        kicker: "매장 안내",
        title: "브랜드를 고른 뒤 방문하기 좋은 매장을 찾아보세요.",
        body:
          "현재 매장 5곳을 안내합니다. 주소와 전화번호는 제공받은 자료를 기준으로 하며, 방문 전 브랜드 공식 채널에서 영업 여부를 확인해 주세요.",
      },
      news: {
        kicker: "소식",
        title: "임의의 날짜 없이 확인된 브랜드 근황만 전합니다.",
        body:
          "공식 웹사이트와 Facebook, 정보 업데이트 상태를 먼저 모았습니다. 신메뉴와 영업 변경은 각 브랜드의 공식 공지를 확인해 주세요.",
      },
      careers: {
        kicker: "채용",
        title: "매일의 영업은 홀, 주방, 운영이 함께 완성합니다.",
        body:
          "현재는 예상 직무 분야만 안내합니다. 실제 채용 직무, 근무지, 급여, 지원 방법은 회사 확인 후 정식으로 게시합니다.",
      },
      contact: {
        kicker: "문의",
        title: "회사 정보는 확인 중이며, 브랜드 문의는 공식 채널에서 시작할 수 있습니다.",
        body:
          "본사 전화번호, 이메일, 주소는 아직 제공되지 않았습니다. 매장 관련 문의는 아래 공식 링크 또는 매장 전화번호를 이용해 주세요.",
      },
      privacy: {
        kicker: "개인정보 안내",
        title: "이 웹사이트가 실제로 처리하는 데이터만 설명합니다.",
        body:
          "현재 회사, 브랜드, 매장 정보를 제공하는 정적 웹사이트이며 양식, 회원 기능, 분석 도구, 광고 픽셀, 소셜 미디어 삽입 기능은 없습니다.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "공식 채널 수시 업데이트",
        title: "세 매장 지역의 Facebook 링크 안내",
        summary:
          "신주, 주베이 원신, 양메이 Facebook에서 해당 매장이 직접 게시하는 최신 소식을 확인할 수 있습니다.",
        links: [
          { label: "신주 Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "주베이 원신 Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "양메이 Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻有籽(芝麻柚子)",
        status: "공식 채널 수시 업데이트",
        title: "브랜드 웹사이트와 Facebook 이용 가능",
        summary:
          "메뉴, 매장 서비스, 브랜드 공지는 공식 웹사이트 또는 Facebook에서 확인하세요. 최신 정보는 브랜드 게시물을 기준으로 합니다.",
        links: [
          { label: "芝麻有籽 웹사이트", href: externalUrls.zhimayouziWebsite },
          { label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽",
        status: "공식 Facebook 운영 중",
        title: "공식 Facebook 공개, 웹사이트와 이미지 자료는 보완 예정",
        summary:
          "브랜드는 현재 영업 중이며 공식 Facebook에서 게시물을 확인할 수 있습니다. 공식 웹사이트, 브랜드 이미지, 상세 소개는 확인 후 추가합니다.",
        links: [
          { label: "有好多籽 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "회사 확인 대기",
      fields: {
        companyName: "회사명",
        email: "회사 이메일",
        phone: "회사 전화번호",
        address: "본사 주소",
        hours: "문의 가능 시간",
      },
      brandWebsitesLabel: "브랜드 웹사이트",
      socialTitle: "브랜드 공식 Facebook",
      socialIntro: "현재 확인된 공식 소셜 채널이며 링크는 새 창에서 열립니다.",
      externalLinkNote: "외부 사이트의 콘텐츠와 데이터 처리는 각 서비스 정책을 따릅니다.",
      brandWebsites: [
        { label: "有籽義麵 웹사이트", href: externalUrls.youziWebsite },
        { label: "芝麻有籽 웹사이트", href: externalUrls.zhimayouziWebsite },
      ],
      socials: [
        { brandId: "youzi-pasta", label: "有籽義麵 · 신주 Facebook", href: externalUrls.youziHsinchuFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵 · 주베이 원신 Facebook", href: externalUrls.youziWenxinFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵 · 양메이 Facebook", href: externalUrls.youziYangmeiFacebook },
        { brandId: "zhimayouzi", label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        { brandId: "youhaoduozhi", label: "有好多籽 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "현재 웹사이트 버전에 적용",
      intro:
        "이 안내는 餐飲有限公司 공식 웹사이트가 현재 제공하는 기능만 다룹니다. 향후 양식, 회원 기능, 분석 도구 등 데이터 기능을 추가하기 전 본 내용을 먼저 갱신합니다.",
      sections: [
        {
          title: "현재 웹사이트가 능동적으로 수집하지 않는 정보",
          body:
            "문의 양식, 회원 계정, 온라인 예약 또는 결제 기능이 없습니다. 방문 분석, 광고 픽셀, 소셜 추적 스크립트도 설치하지 않았습니다. 웹사이트 프로그램은 방문자 정보를 저장하기 위해 쿠키나 localStorage를 사용하지 않습니다.",
        },
        {
          title: "서비스 운영 중 생성될 수 있는 기술 기록",
          body:
            "웹사이트는 Render 등의 호스팅 및 네트워크 서비스를 통해 제공됩니다. 일반적인 서버 또는 네트워크 로그에는 서비스 운영, 보안, 장애 확인을 위해 IP 주소, 브라우저나 기기 유형, 요청 시각, 방문 URL, 응답 상태가 기록될 수 있습니다. 이러한 기록은 해당 서비스 제공자의 정책에 따라 관리됩니다.",
        },
        {
          title: "외부 링크",
          body:
            "이 웹사이트는 브랜드 웹사이트, Facebook, Google 지도에 일반 링크로 연결하며 Facebook 플러그인을 삽입하지 않습니다. 외부 사이트로 이동한 뒤에는 해당 서비스가 자체 개인정보 처리방침에 따라 데이터를 처리할 수 있습니다.",
        },
        {
          title: "보안 및 향후 갱신",
          body:
            "이 웹사이트는 방문자 정보를 판매하지 않습니다. 향후 정보를 수집하는 기능을 추가할 경우 수집 목적, 정보 종류, 이용 방법, 보관 기간, 문의 방법을 본 페이지에 안내합니다.",
        },
      ],
      contactNote:
        "회사 이메일이 확인되면 개인정보 관련 연락처를 추가합니다. 현재 이 웹사이트에는 사이트를 통해 제출된 개인정보를 받거나 보관하는 기능이 없습니다.",
    },
    notFound: {
      title: "페이지를 찾을 수 없습니다",
      body: "주소가 변경되었거나 아직 페이지가 만들어지지 않았을 수 있습니다. 홈으로 돌아가 다른 내용을 선택해 주세요.",
      backHome: "홈으로 돌아가기",
    },
  },

  vi: {
    nav: {
      home: "Trang chủ",
      about: "Về chúng tôi",
      brands: "Thương hiệu",
      locations: "Địa điểm",
      news: "Tin tức",
      careers: "Tuyển dụng",
      contact: "Liên hệ",
      privacy: "Quyền riêng tư",
    },
    home: {
      heroTitle: "Biến mỗi bữa ăn thành một phần đời thường đáng để quay lại.",
      heroBody:
        "餐飲有限公司 kết nối ba thương hiệu đang hoạt động—有籽義麵, 芝麻有籽 và 有好多籽—đồng thời tạo lối đi rõ ràng đến thông tin món ăn, dịch vụ và cửa hàng.",
      primaryCta: { label: "Khám phá thương hiệu", to: "/brands" },
      secondaryCta: { label: "Tìm địa điểm", to: "/locations" },
      ticker: ["3 thương hiệu đang hoạt động", "5 địa điểm đã cập nhật", "2 website thương hiệu"],
      brandsTitle: "Ba thương hiệu, mỗi thương hiệu làm tốt một điều riêng.",
      brandsBody:
        "有籽義麵 và 芝麻有籽 có website riêng. 有好多籽 cũng đang hoạt động và đã có Facebook chính thức; hình ảnh cùng hồ sơ đầy đủ sẽ được bổ sung sau khi xác nhận.",
      facts: [
        { value: 3, label: "Thương hiệu hoạt động" },
        { value: 5, label: "Địa điểm đã cập nhật" },
        { value: 2, label: "Website thương hiệu" },
      ],
      newsTitle: "Tình hình thương hiệu và kênh chính thức",
      closingTitle: "Bắt đầu bữa ăn tiếp theo từ thương hiệu gần bạn nhất.",
      closingBody:
        "Xem các địa điểm hiện đã được tổng hợp. Vui lòng kiểm tra giờ mở cửa trong ngày, thực đơn và thông báo tạm thời qua website, Facebook chính thức hoặc trực tiếp với cửa hàng.",
    },
    pageIntro: {
      about: {
        kicker: "Về chúng tôi",
        title: "Một điểm truy cập rõ ràng cho ba thương hiệu đang hoạt động.",
        body:
          "Tên công ty hiện được hiển thị tạm thời là “餐飲有限公司”. Tên pháp lý, lịch sử và cơ cấu tổ chức chỉ được bổ sung sau khi xác nhận.",
      },
      brands: {
        kicker: "Thương hiệu",
        title: "Từ mì Ý súp, thịt heo chiên kiểu Nhật đến thương hiệu thứ ba đang hoạt động.",
        body:
          "Cả ba thương hiệu đều đang hoạt động. Website, kênh mạng xã hội và hình ảnh được hiển thị theo tài liệu hiện có; thông tin còn thiếu sẽ được ghi rõ.",
      },
      locations: {
        kicker: "Địa điểm",
        title: "Chọn thương hiệu rồi tìm cửa hàng phù hợp với chuyến đi của bạn.",
        body:
          "Hiện có năm địa điểm được tổng hợp. Địa chỉ và số điện thoại dựa trên tài liệu đã cung cấp; hãy kiểm tra tình trạng hoạt động qua kênh chính thức trước khi đến.",
      },
      news: {
        kicker: "Tin tức",
        title: "Chỉ đăng tình hình đã xác nhận, không tự tạo ngày tháng.",
        body:
          "Trang này trước hết tổng hợp website, Facebook chính thức và trạng thái cập nhật dữ liệu. Thông báo món mới và thay đổi giờ mở cửa do từng thương hiệu công bố.",
      },
      careers: {
        kicker: "Tuyển dụng",
        title: "Mỗi ngày vận hành cần sự phối hợp của phục vụ, bếp và quản lý.",
        body:
          "Hiện tại chúng tôi chỉ giới thiệu các nhóm công việc dự kiến. Vị trí, nơi làm việc, lương và cách ứng tuyển sẽ được đăng sau khi công ty xác nhận.",
      },
      contact: {
        kicker: "Liên hệ",
        title: "Thông tin công ty đang được xác nhận; câu hỏi về thương hiệu có thể bắt đầu từ kênh chính thức.",
        body:
          "Số điện thoại, email và địa chỉ trụ sở chưa được cung cấp. Với câu hỏi về cửa hàng, vui lòng dùng liên kết chính thức hoặc số điện thoại cửa hàng bên dưới.",
      },
      privacy: {
        kicker: "Quyền riêng tư",
        title: "Chỉ mô tả việc xử lý dữ liệu thực tế của website này.",
        body:
          "Hiện đây là website tĩnh cung cấp thông tin công ty, thương hiệu và cửa hàng, không có biểu mẫu, tài khoản thành viên, phân tích, pixel quảng cáo hay tiện ích mạng xã hội nhúng.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "Kênh chính thức được cập nhật khi có thông tin",
        title: "Đã tổng hợp Facebook cho ba khu vực cửa hàng",
        summary:
          "Bạn có thể vào Facebook của Tân Trúc, Zhubei Wenxin hoặc Dương Mai để xem thông tin mới do cửa hàng tương ứng đăng tải.",
        links: [
          { label: "Facebook Tân Trúc", href: externalUrls.youziHsinchuFacebook },
          { label: "Facebook Zhubei Wenxin", href: externalUrls.youziWenxinFacebook },
          { label: "Facebook Dương Mai", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻有籽 (芝麻柚子)",
        status: "Kênh chính thức được cập nhật khi có thông tin",
        title: "Có thể truy cập website thương hiệu và Facebook",
        summary:
          "Xem thực đơn, dịch vụ cửa hàng và thông báo thương hiệu trên website hoặc Facebook chính thức. Nội dung do thương hiệu đăng là nguồn hiện hành.",
        links: [
          { label: "Website 芝麻有籽", href: externalUrls.zhimayouziWebsite },
          { label: "Facebook 芝麻有籽", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽",
        status: "Đã có Facebook chính thức",
        title: "Facebook chính thức đã hoạt động; website và hình ảnh đang được bổ sung",
        summary:
          "Thương hiệu đang hoạt động và có thể theo dõi nội dung trên Facebook chính thức. Website riêng, hình ảnh thương hiệu và hồ sơ đầy đủ sẽ được bổ sung sau khi xác nhận.",
        links: [
          { label: "Facebook 有好多籽", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "Chờ công ty xác nhận",
      fields: {
        companyName: "Tên công ty",
        email: "Email công ty",
        phone: "Điện thoại công ty",
        address: "Địa chỉ trụ sở",
        hours: "Giờ liên hệ",
      },
      brandWebsitesLabel: "Website thương hiệu",
      socialTitle: "Facebook chính thức của thương hiệu",
      socialIntro: "Đây là các kênh đã được xác nhận; liên kết sẽ mở trong cửa sổ mới.",
      externalLinkNote: "Website bên ngoài quản lý nội dung và dữ liệu theo chính sách riêng.",
      brandWebsites: [
        { label: "Website 有籽義麵", href: externalUrls.youziWebsite },
        { label: "Website 芝麻有籽", href: externalUrls.zhimayouziWebsite },
      ],
      socials: [
        { brandId: "youzi-pasta", label: "有籽義麵 · Facebook Tân Trúc", href: externalUrls.youziHsinchuFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵 · Facebook Zhubei Wenxin", href: externalUrls.youziWenxinFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵 · Facebook Dương Mai", href: externalUrls.youziYangmeiFacebook },
        { brandId: "zhimayouzi", label: "Facebook 芝麻有籽", href: externalUrls.zhimayouziFacebook },
        { brandId: "youhaoduozhi", label: "Facebook 有好多籽", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "Áp dụng cho phiên bản website hiện tại",
      intro:
        "Thông báo này chỉ áp dụng cho các chức năng hiện có trên website chính thức của 餐飲有限公司. Nội dung sẽ được cập nhật trước khi bổ sung biểu mẫu, tài khoản, công cụ phân tích hoặc chức năng dữ liệu khác.",
      sections: [
        {
          title: "Thông tin website hiện không chủ động thu thập",
          body:
            "Hiện không có biểu mẫu liên hệ, tài khoản thành viên, đặt chỗ hoặc thanh toán trực tuyến. Website không cài công cụ phân tích, pixel quảng cáo hay mã theo dõi mạng xã hội. Mã nguồn website không dùng cookie hoặc localStorage để lưu thông tin khách truy cập.",
        },
        {
          title: "Bản ghi kỹ thuật có thể phát sinh khi vận hành dịch vụ",
          body:
            "Website được phân phối qua các dịch vụ lưu trữ và mạng như Render. Bản ghi máy chủ hoặc mạng tiêu chuẩn có thể chứa địa chỉ IP, loại trình duyệt hoặc thiết bị, thời điểm yêu cầu, URL được truy cập và trạng thái phản hồi để duy trì dịch vụ, bảo mật và xử lý sự cố. Các bản ghi này do nhà cung cấp liên quan quản lý theo chính sách của họ.",
        },
        {
          title: "Liên kết bên ngoài",
          body:
            "Website chỉ dùng liên kết thông thường đến website thương hiệu, Facebook và Google Maps, không nhúng tiện ích Facebook. Sau khi rời website này, dịch vụ bên ngoài có thể xử lý dữ liệu theo chính sách quyền riêng tư riêng mà website này không kiểm soát.",
        },
        {
          title: "Bảo mật và cập nhật sau này",
          body:
            "Website không bán thông tin khách truy cập. Trước khi bổ sung chức năng thu thập thông tin, trang này sẽ nêu rõ mục đích, loại dữ liệu, cách sử dụng, thời gian lưu giữ và kênh liên hệ.",
        },
      ],
      contactNote:
        "Kênh liên hệ về quyền riêng tư sẽ được bổ sung sau khi email công ty được xác nhận. Hiện website không có chức năng nhận hoặc lưu dữ liệu cá nhân gửi qua trang web.",
    },
    notFound: {
      title: "Không tìm thấy trang",
      body: "Địa chỉ có thể đã thay đổi hoặc trang chưa được tạo. Hãy quay lại trang chủ để chọn nội dung khác.",
      backHome: "Về trang chủ",
    },
  },

  id: {
    nav: {
      home: "Beranda",
      about: "Tentang kami",
      brands: "Merek",
      locations: "Lokasi",
      news: "Berita",
      careers: "Karier",
      contact: "Kontak",
      privacy: "Privasi",
    },
    home: {
      heroTitle: "Jadikan setiap hidangan bagian dari keseharian yang ingin didatangi kembali.",
      heroBody:
        "餐飲有限公司 menghubungkan tiga merek yang telah beroperasi—有籽義麵, 芝麻有籽, dan 有好多籽—serta menyediakan jalur yang jelas menuju informasi hidangan, layanan, dan gerai.",
      primaryCta: { label: "Jelajahi merek", to: "/brands" },
      secondaryCta: { label: "Cari lokasi", to: "/locations" },
      ticker: ["3 merek beroperasi", "5 lokasi terdaftar", "2 situs web merek"],
      brandsTitle: "Tiga merek, masing-masing berfokus melakukan satu hal dengan baik.",
      brandsBody:
        "有籽義麵 dan 芝麻有籽 memiliki situs web tersendiri. 有好多籽 juga telah beroperasi dan memiliki Facebook resmi; foto serta profil lengkap akan ditambahkan setelah dikonfirmasi.",
      facts: [
        { value: 3, label: "Merek beroperasi" },
        { value: 5, label: "Lokasi terdaftar" },
        { value: 2, label: "Situs web merek" },
      ],
      newsTitle: "Kabar merek dan kanal resmi",
      closingTitle: "Mulai santapan berikutnya dari merek terdekat.",
      closingBody:
        "Lihat lokasi yang saat ini terdaftar. Untuk jam buka hari ini, menu, dan pengumuman sementara, periksa situs merek, Facebook resmi, atau hubungi gerai secara langsung.",
    },
    pageIntro: {
      about: {
        kicker: "Tentang kami",
        title: "Satu pintu masuk yang jelas untuk tiga merek yang telah beroperasi.",
        body:
          "Nama perusahaan saat ini ditampilkan sementara sebagai ‘餐飲有限公司’. Nama resmi, riwayat, dan informasi organisasi hanya akan ditambahkan setelah dikonfirmasi.",
      },
      brands: {
        kicker: "Merek",
        title: "Dari pasta berkuah dan tonkatsu Jepang hingga merek ketiga yang terus beroperasi.",
        body:
          "Ketiga merek telah beroperasi. Situs web, kanal sosial, dan foto ditampilkan sesuai materi yang tersedia; informasi yang belum ada akan diberi keterangan dengan jelas.",
      },
      locations: {
        kicker: "Lokasi",
        title: "Pilih merek, lalu temukan gerai yang sesuai untuk dikunjungi.",
        body:
          "Saat ini ada lima lokasi yang terdaftar. Alamat dan nomor telepon mengikuti materi yang diberikan; periksa kanal resmi merek sebelum berangkat.",
      },
      news: {
        kicker: "Berita",
        title: "Hanya kabar yang dapat dikonfirmasi, tanpa tanggal buatan.",
        body:
          "Halaman ini terlebih dahulu menghimpun situs web resmi, Facebook, dan status pembaruan informasi. Pengumuman produk dan jam buka tetap mengikuti publikasi tiap merek.",
      },
      careers: {
        kicker: "Karier",
        title: "Setiap hari operasional diselesaikan bersama oleh tim layanan, dapur, dan manajemen.",
        body:
          "Saat ini kami hanya menjelaskan kemungkinan bidang pekerjaan. Lowongan, lokasi kerja, gaji, dan cara melamar akan dipublikasikan setelah dikonfirmasi perusahaan.",
      },
      contact: {
        kicker: "Kontak",
        title: "Data perusahaan masih dikonfirmasi; pertanyaan merek dapat dimulai dari kanal resmi.",
        body:
          "Nomor telepon, email, dan alamat kantor pusat belum diberikan. Untuk pertanyaan mengenai gerai, gunakan tautan resmi atau nomor telepon gerai di bawah ini.",
      },
      privacy: {
        kicker: "Privasi",
        title: "Hanya menjelaskan pemrosesan data yang benar-benar digunakan situs ini.",
        body:
          "Saat ini situs ini merupakan situs informasi statis tentang perusahaan, merek, dan gerai, tanpa formulir, akun anggota, analitik, piksel iklan, atau widget sosial tertanam.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "Kanal resmi diperbarui jika tersedia",
        title: "Tautan Facebook untuk tiga area gerai",
        summary:
          "Kunjungi Facebook Hsinchu, Zhubei Wenxin, atau Yangmei untuk melihat kabar terbaru yang diterbitkan oleh gerai terkait.",
        links: [
          { label: "Facebook Hsinchu", href: externalUrls.youziHsinchuFacebook },
          { label: "Facebook Zhubei Wenxin", href: externalUrls.youziWenxinFacebook },
          { label: "Facebook Yangmei", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻有籽 (芝麻柚子)",
        status: "Kanal resmi diperbarui jika tersedia",
        title: "Situs web merek dan Facebook dapat dikunjungi",
        summary:
          "Periksa menu, layanan gerai, dan pengumuman merek melalui situs web atau Facebook resmi. Publikasi merek menjadi sumber terbaru.",
        links: [
          { label: "Situs 芝麻有籽", href: externalUrls.zhimayouziWebsite },
          { label: "Facebook 芝麻有籽", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽",
        status: "Facebook resmi tersedia",
        title: "Facebook resmi tersedia; situs web dan materi visual menyusul",
        summary:
          "Merek telah beroperasi dan publikasinya dapat dilihat melalui Facebook resmi. Situs khusus, materi visual, dan profil lengkap akan ditambahkan setelah dikonfirmasi.",
        links: [
          { label: "Facebook 有好多籽", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "Menunggu konfirmasi perusahaan",
      fields: {
        companyName: "Nama perusahaan",
        email: "Email perusahaan",
        phone: "Telepon perusahaan",
        address: "Alamat kantor pusat",
        hours: "Jam layanan kontak",
      },
      brandWebsitesLabel: "Situs web merek",
      socialTitle: "Facebook resmi merek",
      socialIntro: "Berikut adalah kanal resmi yang telah dikonfirmasi; tautan dibuka di jendela baru.",
      externalLinkNote: "Situs eksternal mengelola konten dan data berdasarkan kebijakannya sendiri.",
      brandWebsites: [
        { label: "Situs 有籽義麵", href: externalUrls.youziWebsite },
        { label: "Situs 芝麻有籽", href: externalUrls.zhimayouziWebsite },
      ],
      socials: [
        { brandId: "youzi-pasta", label: "有籽義麵 · Facebook Hsinchu", href: externalUrls.youziHsinchuFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵 · Facebook Zhubei Wenxin", href: externalUrls.youziWenxinFacebook },
        { brandId: "youzi-pasta", label: "有籽義麵 · Facebook Yangmei", href: externalUrls.youziYangmeiFacebook },
        { brandId: "zhimayouzi", label: "Facebook 芝麻有籽", href: externalUrls.zhimayouziFacebook },
        { brandId: "youhaoduozhi", label: "Facebook 有好多籽", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "Berlaku untuk versi situs saat ini",
      intro:
        "Pemberitahuan ini hanya mencakup fungsi yang saat ini tersedia di situs resmi 餐飲有限公司. Isinya akan diperbarui sebelum formulir, akun, alat analitik, atau fungsi data lainnya ditambahkan.",
      sections: [
        {
          title: "Informasi yang saat ini tidak dikumpulkan secara aktif",
          body:
            "Saat ini tidak ada formulir kontak, akun anggota, reservasi daring, atau fungsi pembayaran. Situs tidak memasang analitik, piksel iklan, atau skrip pelacakan sosial. Program situs tidak menggunakan cookie atau localStorage untuk menyimpan informasi pengunjung.",
        },
        {
          title: "Catatan teknis yang mungkin timbul saat layanan berjalan",
          body:
            "Situs disediakan melalui layanan hosting dan jaringan seperti Render. Log server atau jaringan standar dapat memuat alamat IP, jenis peramban atau perangkat, waktu permintaan, URL yang diminta, dan status respons untuk operasional layanan, keamanan, dan pemeriksaan gangguan. Catatan tersebut dikelola oleh penyedia terkait sesuai kebijakannya.",
        },
        {
          title: "Tautan eksternal",
          body:
            "Situs ini hanya menggunakan tautan biasa menuju situs merek, Facebook, dan Google Maps serta tidak menyematkan plugin Facebook. Setelah meninggalkan situs ini, layanan eksternal dapat memproses data berdasarkan kebijakan privasinya sendiri yang tidak dapat dikendalikan oleh situs ini.",
        },
        {
          title: "Keamanan dan pembaruan mendatang",
          body:
            "Situs ini tidak menjual informasi pengunjung. Sebelum menambahkan fungsi yang mengumpulkan informasi, halaman ini akan menjelaskan tujuan, jenis data, cara penggunaan, masa penyimpanan, dan saluran kontak.",
        },
      ],
      contactNote:
        "Kontak terkait privasi akan ditambahkan setelah email perusahaan dikonfirmasi. Saat ini situs tidak memiliki fungsi untuk menerima atau menyimpan data pribadi yang dikirim melalui situs.",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      body: "Alamat mungkin telah berubah atau halaman belum dibuat. Kembali ke beranda untuk memilih bagian lain.",
      backHome: "Kembali ke beranda",
    },
  },
};
