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
      news: "品牌資訊",
      careers: "人才招募",
      contact: "聯絡我們",
      privacy: "隱私權說明",
    },
    home: {
      heroTitle: "義式湯麵、日式豬排，從新竹到桃園的三個餐飲品牌。",
      heroBody:
        "餐飲有限公司旗下有籽義麵、芝麻有籽與有好多籽，目前共有六處營運門市，分布於新竹市、新竹縣與桃園市。",
      primaryCta: { label: "認識旗下品牌", to: "/brands" },
      secondaryCta: { label: "查看據點資訊", to: "/locations" },
      ticker: ["3 個餐飲品牌", "6 處營運門市", "5 處完整據點資料"],
      brandsTitle: "有籽義麵、芝麻有籽、有好多籽",
      brandsBody:
        "有籽義麵供應義式湯麵、甜點、飲品與咖哩；芝麻有籽主打現點現做的日式豬排；有好多籽－新豐店供應咖哩豬排、烏龍麵與韓式炸雞，官方 Facebook 標示為親子友善餐廳。",
      facts: [
        { value: 3, label: "營運品牌" },
        { value: 6, label: "營運門市" },
        { value: 2, label: "品牌官網" },
      ],
      newsTitle: "菜單、門市與品牌官方資訊",
      closingTitle: "查看門市地址、電話與營業時間",
      closingBody:
        "據點頁列出五處可核對完整地址與電話的門市；有好多籽－新豐店請由官方 Facebook 查看店務資訊。臨時營業異動以各品牌公告為準。",
    },
    pageIntro: {
      about: {
        kicker: "關於我們",
        title: "三個品牌、六處營運門市，分布於新竹與桃園。",
        body:
          "有籽義麵設有三處門市，芝麻有籽設有兩處門市，有好多籽－新豐店則由官方 Facebook 發布品牌與店務資訊。",
      },
      brands: {
        kicker: "旗下品牌",
        title: "從義式湯麵、日式豬排，到有好多籽－新豐店。",
        body:
          "有籽義麵供應義式湯麵、甜點、飲品與咖哩；芝麻有籽供應現點現做的日式豬排；有好多籽－新豐店供應咖哩豬排、烏龍麵、韓式炸雞、沐吉麻糬燒與冰淇淋。",
      },
      locations: {
        kicker: "據點資訊",
        title: "五處門市的地址、電話與營業時間。",
        body:
          "據點頁列出有籽義麵三處門市與芝麻有籽兩處門市，可依品牌篩選；有好多籽－新豐店資訊請見官方 Facebook。",
      },
      news: {
        kicker: "品牌資訊",
        title: "從官方網站與 Facebook 查看菜單、門市與公告。",
        body:
          "有籽義麵與芝麻有籽設有品牌官網；三個品牌的 Facebook 連結也集中於此，方便查看各店發布的資訊。",
      },
      careers: {
        kicker: "人才招募",
        title: "品牌門市的工作與應徵資訊。",
        body:
          "職缺、工作地點與應徵條件，請由有籽義麵、芝麻有籽與有好多籽的官網或官方 Facebook 查詢。",
      },
      contact: {
        kicker: "聯絡我們",
        title: "品牌官網、Facebook 與門市電話。",
        body:
          "門市地址、電話與營業時間請見據點頁；菜單、臨時營業異動與其他品牌資訊請使用各品牌官方管道。",
      },
      privacy: {
        kicker: "隱私權說明",
        title: "網站隱私權說明",
        body:
          "本站目前是提供公司、品牌與門市資訊的靜態網站，沒有表單、會員、追蹤分析或社群嵌入功能。",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "品牌資訊",
        title: "有籽義麵：義式湯麵、甜點、飲品與咖哩",
        summary:
          "有籽義麵以義式風味結合台灣湯食文化，目前在新竹市、新竹縣竹北與桃園楊梅設有三處門市。",
        links: [
          { label: "有籽義麵官網", href: externalUrls.youziWebsite },
          { label: "新竹 Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "竹北文信 Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "楊梅 Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻柚子・芝麻有籽",
        status: "品牌資訊",
        title: "芝麻有籽：現點現做的日式豬排套餐",
        summary:
          "品牌供應日式豬排與套餐料理，餐點現點現做；新竹縣竹北為芝麻柚子，桃園市門市為芝麻有籽。",
        links: [
          { label: "芝麻有籽官網", href: externalUrls.zhimayouziWebsite },
          { label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽－新豐店",
        status: "官方 Facebook",
        title: "有好多籽－新豐店官方 Facebook",
        summary:
          "親子友善餐廳，供應咖哩豬排、烏龍麵、韓式炸雞、沐吉麻糬燒與冰淇淋；品牌與店務資訊由官方 Facebook 發布。",
        links: [
          { label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "品牌官方管道",
      fields: {
        companyName: "公司名稱",
        email: "公司電子郵件",
        phone: "公司電話",
        address: "總公司地址",
        hours: "聯絡服務時間",
      },
      brandWebsitesLabel: "品牌官網",
      socialTitle: "品牌官方 Facebook",
      socialIntro: "以下為三個品牌的 Facebook 入口，連結將另開新視窗。",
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
        { brandId: "youhaoduozhi", label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "適用於目前網站版本",
      intro:
        "本說明適用於餐飲有限公司官方網站目前提供的靜態內容、品牌外部連結與門市地圖連結。",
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
          title: "資料安全",
          body:
            "本站不會販售訪客資料。網站本身未提供表單、會員、線上訂位或付款功能，也不會透過本站要求訪客輸入這些資料。",
        },
      ],
      contactNote:
        "本站未提供聯絡表單，因此不會接收或保存訪客透過本站送出的個人資料；品牌與門市事項請使用聯絡頁所列官方管道。",
    },
    notFound: {
      title: "找不到這個頁面",
      body: "網址可能已變更或輸入有誤，請回到首頁重新選擇內容。",
      backHome: "回到首頁",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      brands: "Brands",
      locations: "Locations",
      news: "Brand information",
      careers: "Careers",
      contact: "Contact",
      privacy: "Privacy",
    },
    home: {
      heroTitle: "Soup pasta and Japanese pork cutlets, served by three brands across Hsinchu and Taoyuan.",
      heroBody:
        "餐飲有限公司 operates Yoozi Pasta, Zhimayouzi, and 有好多籽, with six restaurants across Hsinchu City, Hsinchu County, and Taoyuan City.",
      primaryCta: { label: "Explore our brands", to: "/brands" },
      secondaryCta: { label: "Find a location", to: "/locations" },
      ticker: ["3 restaurant brands", "6 operating restaurants", "5 detailed location listings"],
      brandsTitle: "Yoozi Pasta, Zhimayouzi, and 有好多籽",
      brandsBody:
        "Yoozi Pasta serves soup pasta, desserts, drinks, and curry. Zhimayouzi specialises in made-to-order Japanese pork cutlets. 有好多籽－新豐店 serves curry pork cutlets, udon, Korean fried chicken, and desserts; its official Facebook page identifies it as family-friendly.",
      facts: [
        { value: 3, label: "Operating brands" },
        { value: 6, label: "Operating restaurants" },
        { value: 2, label: "Brand websites" },
      ],
      newsTitle: "Menus, locations, and official brand information",
      closingTitle: "Find restaurant addresses, telephone numbers, and opening hours",
      closingBody:
        "The locations page lists five restaurants with verified addresses and telephone numbers. For 有好多籽－新豐店, use the official Facebook page. Temporary opening changes are announced by each brand.",
    },
    pageIntro: {
      about: {
        kicker: "About",
        title: "Three brands and six operating restaurants across Hsinchu and Taoyuan.",
        body:
          "Yoozi Pasta has three restaurants, Zhimayouzi has two, and 有好多籽－新豐店 publishes restaurant information through its official Facebook page.",
      },
      brands: {
        kicker: "Our brands",
        title: "Soup pasta, Japanese pork cutlets, and 有好多籽－新豐店.",
        body:
          "Yoozi Pasta serves soup pasta, desserts, drinks, and curry. Zhimayouzi serves made-to-order Japanese pork cutlets. 有好多籽－新豐店 serves curry pork cutlets, udon, Korean fried chicken, 沐吉麻糬燒, and ice cream.",
      },
      locations: {
        kicker: "Locations",
        title: "Addresses, telephone numbers, and opening hours for five restaurants.",
        body:
          "The directory covers three Yoozi Pasta restaurants and two Zhimayouzi restaurants, with filters by brand. See official Facebook for 有好多籽－新豐店.",
      },
      news: {
        kicker: "Brand information",
        title: "Menus, restaurants, and notices from official websites and Facebook pages.",
        body:
          "Yoozi Pasta and Zhimayouzi have dedicated websites. Official Facebook links for all three brands are collected here for restaurant information and announcements.",
      },
      careers: {
        kicker: "Careers",
        title: "Restaurant jobs and application information.",
        body:
          "For vacancies, work locations, and application requirements, consult the official websites or Facebook pages of Yoozi Pasta, Zhimayouzi, and 有好多籽.",
      },
      contact: {
        kicker: "Contact",
        title: "Brand websites, Facebook pages, and restaurant telephone numbers.",
        body:
          "See the locations page for restaurant addresses, numbers, and hours. For menus, temporary opening changes, and brand information, use each brand’s official channel.",
      },
      privacy: {
        kicker: "Privacy",
        title: "Website privacy notice",
        body:
          "This is currently a static information website with no forms, member accounts, analytics, advertising pixels, or embedded social widgets.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "Yoozi Pasta",
        status: "Brand information",
        title: "Yoozi Pasta: soup pasta, desserts, drinks, and curry",
        summary:
          "Yoozi Pasta combines Italian flavours with Taiwan’s soup traditions and operates in Hsinchu City, Zhubei, and Yangmei.",
        links: [
          { label: "Yoozi Pasta website", href: externalUrls.youziWebsite },
          { label: "Hsinchu Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "Zhubei Wenxin Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "Yangmei Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻柚子・芝麻有籽",
        status: "Brand information",
        title: "Zhimayouzi: made-to-order Japanese pork cutlet sets",
        summary:
          "The brand serves made-to-order Japanese pork cutlets and set meals. Its Zhubei restaurant is 芝麻柚子, while the Taoyuan restaurant is 芝麻有籽.",
        links: [
          { label: "Zhimayouzi website", href: externalUrls.zhimayouziWebsite },
          { label: "Zhimayouzi Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽－新豐店",
        status: "Official Facebook",
        title: "Official Facebook for 有好多籽－新豐店",
        summary:
          "This family-friendly restaurant serves curry pork cutlets, udon, Korean fried chicken, 沐吉麻糬燒, and ice cream; restaurant information is published on official Facebook.",
        links: [
          { label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "Official brand channel",
      fields: {
        companyName: "Company name",
        email: "Company email",
        phone: "Company telephone",
        address: "Headquarters address",
        hours: "Contact hours",
      },
      brandWebsitesLabel: "Brand websites",
      socialTitle: "Official brand Facebook pages",
      socialIntro: "These are the Facebook pages for the three brands. Links open in a new window.",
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
        { brandId: "youhaoduozhi", label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "Applies to the current version of this website",
      intro:
        "This notice applies to the static content, external brand links, and restaurant map links currently provided by the 餐飲有限公司 corporate website.",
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
          title: "Data security",
          body:
            "This site does not sell visitor information. It has no form, member account, online reservation, or payment function and does not ask visitors to enter such information on this site.",
        },
      ],
      contactNote:
        "This site has no contact form and therefore does not receive or store personal information submitted through it. For brand and restaurant matters, use the official channels on the contact page.",
    },
    notFound: {
      title: "Page not found",
      body: "The address may have changed or been entered incorrectly. Return home to choose another section.",
      backHome: "Back to home",
    },
  },

  ja: {
    nav: {
      home: "ホーム",
      about: "会社情報",
      brands: "ブランド",
      locations: "店舗情報",
      news: "ブランド情報",
      careers: "採用情報",
      contact: "お問い合わせ",
      privacy: "プライバシー",
    },
    home: {
      heroTitle: "スープパスタととんかつ。新竹・桃園で展開する3ブランド。",
      heroBody:
        "餐飲有限公司は、有籽義麵、芝麻有籽、有好多籽の3ブランドを運営し、新竹市・新竹県・桃園市に計6店舗を展開しています。",
      primaryCta: { label: "ブランドを見る", to: "/brands" },
      secondaryCta: { label: "店舗を探す", to: "/locations" },
      ticker: ["飲食ブランド 3", "営業店舗 6", "詳細掲載店舗 5"],
      brandsTitle: "有籽義麵、芝麻有籽、有好多籽",
      brandsBody:
        "有籽義麵はスープパスタ、デザート、ドリンク、カレーを提供。芝麻有籽は注文を受けてから調理するとんかつが中心です。有好多籽－新豐店はカレーとんかつ、うどん、韓国風フライドチキンを提供し、公式Facebookでは親子連れにやさしいレストランとして紹介されています。",
      facts: [
        { value: 3, label: "運営ブランド" },
        { value: 6, label: "営業店舗" },
        { value: 2, label: "ブランドサイト" },
      ],
      newsTitle: "メニュー・店舗・ブランド公式情報",
      closingTitle: "店舗の住所・電話番号・営業時間を確認",
      closingBody:
        "店舗ページでは、住所と電話番号を確認できる5店舗を掲載しています。有好多籽－新豐店は公式Facebookをご覧ください。臨時の営業時間変更は各ブランドの告知が優先されます。",
    },
    pageIntro: {
      about: {
        kicker: "会社情報",
        title: "新竹・桃園で3ブランド、計6店舗を運営。",
        body:
          "有籽義麵は3店舗、芝麻有籽は2店舗を展開。有好多籽－新豐店はブランド・店舗情報を公式Facebookで発信しています。",
      },
      brands: {
        kicker: "ブランド",
        title: "スープパスタ、とんかつ、有好多籽－新豐店。",
        body:
          "有籽義麵はスープパスタ、デザート、ドリンク、カレーを提供。芝麻有籽は注文を受けてからとんかつを調理します。有好多籽－新豐店はカレーとんかつ、うどん、韓国風フライドチキン、沐吉麻糬燒、アイスクリームを提供しています。",
      },
      locations: {
        kicker: "店舗情報",
        title: "5店舗の住所・電話番号・営業時間。",
        body:
          "有籽義麵3店舗と芝麻有籽2店舗を、ブランド別に検索できます。有好多籽－新豐店は公式Facebookをご覧ください。",
      },
      news: {
        kicker: "ブランド情報",
        title: "公式サイトとFacebookでメニュー・店舗・告知を確認。",
        body:
          "有籽義麵と芝麻有籽には公式サイトがあります。3ブランドのFacebookもまとめて掲載し、各店舗の情報や告知へ直接移動できます。",
      },
      careers: {
        kicker: "採用情報",
        title: "ブランド店舗の求人・応募情報。",
        body:
          "募集職種、勤務地、応募条件は、有籽義麵、芝麻有籽、有好多籽の公式サイトまたはFacebookでご確認ください。",
      },
      contact: {
        kicker: "お問い合わせ",
        title: "ブランド公式サイト・Facebook・店舗電話番号。",
        body:
          "店舗の住所、電話番号、営業時間は店舗ページに掲載しています。メニュー、臨時の営業時間変更、ブランド情報は各公式窓口をご利用ください。",
      },
      privacy: {
        kicker: "プライバシー",
        title: "ウェブサイトのプライバシーについて",
        body:
          "現在は会社、ブランド、店舗情報を提供する静的サイトで、フォーム、会員機能、アクセス解析、広告ピクセル、SNS埋め込みはありません。",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "ブランド情報",
        title: "有籽義麵：スープパスタ、デザート、ドリンク、カレー",
        summary:
          "イタリアの味わいと台湾のスープ食文化を組み合わせ、新竹市、竹北、楊梅で3店舗を運営しています。",
        links: [
          { label: "有籽義麵 公式サイト", href: externalUrls.youziWebsite },
          { label: "新竹 Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "竹北文信 Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "楊梅 Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻柚子・芝麻有籽",
        status: "ブランド情報",
        title: "芝麻有籽：注文を受けてから調理するとんかつ定食",
        summary:
          "注文を受けてから調理するとんかつと定食を提供。新竹県竹北の店舗名は芝麻柚子、桃園市の店舗名は芝麻有籽です。",
        links: [
          { label: "芝麻有籽 公式サイト", href: externalUrls.zhimayouziWebsite },
          { label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽－新豐店",
        status: "公式Facebook",
        title: "有好多籽－新豐店 公式Facebook",
        summary:
          "公式Facebookで親子連れにやさしいレストランとして紹介され、カレーとんかつ、うどん、韓国風フライドチキン、沐吉麻糬燒、アイスクリームを提供しています。",
        links: [
          { label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "ブランド公式窓口",
      fields: {
        companyName: "会社名",
        email: "会社メールアドレス",
        phone: "会社電話番号",
        address: "本社所在地",
        hours: "お問い合わせ対応時間",
      },
      brandWebsitesLabel: "ブランド公式サイト",
      socialTitle: "ブランド公式Facebook",
      socialIntro: "3ブランドのFacebookです。リンクは別ウィンドウで開きます。",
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
        { brandId: "youhaoduozhi", label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "現在のサイト版に適用",
      intro:
        "本説明は、餐飲有限公司の公式サイトが現在提供している静的コンテンツ、ブランド外部リンク、店舗地図リンクに適用されます。",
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
          title: "安全管理",
          body:
            "当サイトが訪問者情報を販売することはありません。フォーム、会員、オンライン予約、決済の機能はなく、当サイト上でこれらの情報入力を求めることもありません。",
        },
      ],
      contactNote:
        "当サイトにはお問い合わせフォームがないため、サイト経由で送信される個人情報を受信・保存しません。ブランドや店舗については、お問い合わせページの公式窓口をご利用ください。",
    },
    notFound: {
      title: "ページが見つかりません",
      body: "URLが変更されたか、入力が正しくない可能性があります。ホームへ戻ってお選びください。",
      backHome: "ホームへ戻る",
    },
  },

  ko: {
    nav: {
      home: "홈",
      about: "회사 소개",
      brands: "브랜드",
      locations: "매장 안내",
      news: "브랜드 정보",
      careers: "채용",
      contact: "문의",
      privacy: "개인정보 안내",
    },
    home: {
      heroTitle: "수프 파스타와 일본식 돈가스, 신주와 타오위안의 세 외식 브랜드.",
      heroBody:
        "餐飲有限公司는 有籽義麵, 芝麻有籽, 有好多籽 세 브랜드와 신주시, 신주현, 타오위안시에 있는 6개 매장을 운영합니다.",
      primaryCta: { label: "브랜드 살펴보기", to: "/brands" },
      secondaryCta: { label: "매장 찾기", to: "/locations" },
      ticker: ["외식 브랜드 3개", "운영 매장 6곳", "상세 안내 매장 5곳"],
      brandsTitle: "有籽義麵, 芝麻有籽, 有好多籽",
      brandsBody:
        "有籽義麵는 수프 파스타, 디저트, 음료, 카레를 제공합니다. 芝麻有籽는 주문 즉시 조리하는 일본식 돈가스를 선보입니다. 有好多籽－新豐店은 카레 돈가스, 우동, 한국식 치킨을 제공하며 공식 Facebook에서 가족 친화형 레스토랑으로 소개됩니다.",
      facts: [
        { value: 3, label: "운영 브랜드" },
        { value: 6, label: "운영 매장" },
        { value: 2, label: "브랜드 웹사이트" },
      ],
      newsTitle: "메뉴, 매장, 브랜드 공식 정보",
      closingTitle: "매장 주소, 전화번호, 영업시간 확인",
      closingBody:
        "매장 안내 페이지에는 주소와 전화번호를 확인할 수 있는 5곳이 있습니다. 有好多籽－新豐店은 공식 Facebook을 확인해 주세요. 임시 영업 변경은 각 브랜드 공지를 따릅니다.",
    },
    pageIntro: {
      about: {
        kicker: "회사 소개",
        title: "신주와 타오위안에서 세 브랜드, 6개 매장을 운영합니다.",
        body:
          "有籽義麵는 3개 매장, 芝麻有籽는 2개 매장을 운영하며, 有好多籽－新豐店은 브랜드와 매장 정보를 공식 Facebook에 게시합니다.",
      },
      brands: {
        kicker: "브랜드",
        title: "수프 파스타, 일본식 돈가스, 有好多籽－新豐店.",
        body:
          "有籽義麵는 수프 파스타, 디저트, 음료, 카레를 제공합니다. 芝麻有籽는 주문 즉시 돈가스를 조리합니다. 有好多籽－新豐店은 카레 돈가스, 우동, 한국식 치킨, 沐吉麻糬燒, 아이스크림을 제공하며 가족 친화형 레스토랑으로 소개됩니다.",
      },
      locations: {
        kicker: "매장 안내",
        title: "5개 매장의 주소, 전화번호, 영업시간.",
        body:
          "有籽義麵 3개 매장과 芝麻有籽 2개 매장을 브랜드별로 찾을 수 있습니다. 有好多籽－新豐店은 공식 Facebook을 확인해 주세요.",
      },
      news: {
        kicker: "브랜드 정보",
        title: "공식 웹사이트와 Facebook에서 메뉴, 매장, 공지를 확인하세요.",
        body:
          "有籽義麵와 芝麻有籽는 전용 웹사이트를 운영합니다. 세 브랜드의 Facebook 링크도 한곳에서 매장 정보와 공지로 연결됩니다.",
      },
      careers: {
        kicker: "채용",
        title: "브랜드 매장의 채용 및 지원 정보.",
        body:
          "채용 직무, 근무지, 지원 조건은 有籽義麵, 芝麻有籽, 有好多籽의 공식 웹사이트 또는 Facebook에서 확인해 주세요.",
      },
      contact: {
        kicker: "문의",
        title: "브랜드 웹사이트, Facebook, 매장 전화번호.",
        body:
          "매장 주소, 전화번호, 영업시간은 매장 안내 페이지에서 확인할 수 있습니다. 메뉴와 임시 영업 변경은 각 브랜드 공식 채널을 이용해 주세요.",
      },
      privacy: {
        kicker: "개인정보 안내",
        title: "웹사이트 개인정보 안내",
        body:
          "현재 회사, 브랜드, 매장 정보를 제공하는 정적 웹사이트이며 양식, 회원 기능, 분석 도구, 광고 픽셀, 소셜 미디어 삽입 기능은 없습니다.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "브랜드 정보",
        title: "有籽義麵: 수프 파스타, 디저트, 음료, 카레",
        summary:
          "이탈리아 풍미와 대만의 국물 음식 문화를 결합해 신주시, 주베이, 양메이에서 3개 매장을 운영합니다.",
        links: [
          { label: "有籽義麵 웹사이트", href: externalUrls.youziWebsite },
          { label: "신주 Facebook", href: externalUrls.youziHsinchuFacebook },
          { label: "주베이 원신 Facebook", href: externalUrls.youziWenxinFacebook },
          { label: "양메이 Facebook", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻柚子 · 芝麻有籽",
        status: "브랜드 정보",
        title: "芝麻有籽: 주문 즉시 조리하는 일본식 돈가스 정식",
        summary:
          "일본식 돈가스와 정식을 주문 즉시 조리하며 신주현 주베이의 芝麻柚子와 타오위안의 芝麻有籽 두 매장을 운영합니다.",
        links: [
          { label: "芝麻有籽 웹사이트", href: externalUrls.zhimayouziWebsite },
          { label: "芝麻有籽 Facebook", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽－新豐店",
        status: "공식 Facebook",
        title: "有好多籽－新豐店 공식 Facebook",
        summary:
          "공식 Facebook에서 가족 친화형 레스토랑으로 소개되며 카레 돈가스, 우동, 한국식 치킨, 沐吉麻糬燒, 아이스크림을 제공합니다.",
        links: [
          { label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "브랜드 공식 채널",
      fields: {
        companyName: "회사명",
        email: "회사 이메일",
        phone: "회사 전화번호",
        address: "본사 주소",
        hours: "문의 가능 시간",
      },
      brandWebsitesLabel: "브랜드 웹사이트",
      socialTitle: "브랜드 공식 Facebook",
      socialIntro: "세 브랜드의 Facebook 페이지이며 링크는 새 창에서 열립니다.",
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
        { brandId: "youhaoduozhi", label: "有好多籽－新豐店 Facebook", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "현재 웹사이트 버전에 적용",
      intro:
        "이 안내는 餐飲有限公司 공식 웹사이트가 현재 제공하는 정적 콘텐츠, 외부 브랜드 링크, 매장 지도 링크에 적용됩니다.",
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
          title: "데이터 보안",
          body:
            "이 웹사이트는 방문자 정보를 판매하지 않습니다. 문의 양식, 회원, 온라인 예약, 결제 기능이 없으며 사이트에서 해당 정보의 입력을 요구하지 않습니다.",
        },
      ],
      contactNote:
        "이 웹사이트에는 문의 양식이 없어 사이트를 통해 제출되는 개인정보를 받거나 보관하지 않습니다. 브랜드와 매장 관련 사항은 문의 페이지의 공식 채널을 이용해 주세요.",
    },
    notFound: {
      title: "페이지를 찾을 수 없습니다",
      body: "주소가 변경되었거나 잘못 입력되었을 수 있습니다. 홈으로 돌아가 다른 내용을 선택해 주세요.",
      backHome: "홈으로 돌아가기",
    },
  },

  vi: {
    nav: {
      home: "Trang chủ",
      about: "Về chúng tôi",
      brands: "Thương hiệu",
      locations: "Địa điểm",
      news: "Thông tin thương hiệu",
      careers: "Tuyển dụng",
      contact: "Liên hệ",
      privacy: "Quyền riêng tư",
    },
    home: {
      heroTitle: "Mì Ý dạng súp và thịt heo chiên kiểu Nhật từ ba thương hiệu tại Tân Trúc và Đào Viên.",
      heroBody:
        "餐飲有限公司 vận hành ba thương hiệu 有籽義麵, 芝麻有籽 và 有好多籽, với tổng cộng sáu cửa hàng tại thành phố Tân Trúc, huyện Tân Trúc và thành phố Đào Viên.",
      primaryCta: { label: "Khám phá thương hiệu", to: "/brands" },
      secondaryCta: { label: "Tìm địa điểm", to: "/locations" },
      ticker: ["3 thương hiệu ẩm thực", "6 cửa hàng đang hoạt động", "5 cửa hàng có thông tin chi tiết"],
      brandsTitle: "有籽義麵, 芝麻有籽 và 有好多籽",
      brandsBody:
        "有籽義麵 phục vụ mì Ý dạng súp, món tráng miệng, đồ uống và cà ri. 芝麻有籽 chuyên thịt heo chiên kiểu Nhật chế biến sau khi gọi món. 有好多籽－新豐店 phục vụ cà ri thịt heo chiên, udon và gà rán kiểu Hàn; Facebook chính thức giới thiệu đây là nhà hàng thân thiện với gia đình có trẻ em.",
      facts: [
        { value: 3, label: "Thương hiệu hoạt động" },
        { value: 6, label: "Cửa hàng hoạt động" },
        { value: 2, label: "Website thương hiệu" },
      ],
      newsTitle: "Thực đơn, cửa hàng và thông tin chính thức",
      closingTitle: "Xem địa chỉ, số điện thoại và giờ mở cửa",
      closingBody:
        "Trang địa điểm liệt kê năm cửa hàng có địa chỉ và số điện thoại đầy đủ. Với 有好多籽－新豐店, hãy xem Facebook chính thức. Thay đổi giờ mở cửa tạm thời theo thông báo của từng thương hiệu.",
    },
    pageIntro: {
      about: {
        kicker: "Về chúng tôi",
        title: "Ba thương hiệu và sáu cửa hàng tại Tân Trúc và Đào Viên.",
        body:
          "有籽義麵 có ba cửa hàng, 芝麻有籽 có hai cửa hàng, còn 有好多籽－新豐店 đăng thông tin thương hiệu và cửa hàng trên Facebook chính thức.",
      },
      brands: {
        kicker: "Thương hiệu",
        title: "Mì Ý dạng súp, thịt heo chiên kiểu Nhật và 有好多籽－新豐店.",
        body:
          "有籽義麵 phục vụ mì Ý dạng súp, món tráng miệng, đồ uống và cà ri. 芝麻有籽 chế biến thịt heo chiên sau khi gọi món. 有好多籽－新豐店 phục vụ cà ri thịt heo chiên, udon, gà rán kiểu Hàn, 沐吉麻糬燒 và kem; Facebook chính thức giới thiệu đây là nhà hàng thân thiện với gia đình có trẻ em.",
      },
      locations: {
        kicker: "Địa điểm",
        title: "Địa chỉ, số điện thoại và giờ mở cửa của năm cửa hàng.",
        body:
          "Có thể lọc ba cửa hàng 有籽義麵 và hai cửa hàng 芝麻有籽 theo thương hiệu. Thông tin 有好多籽－新豐店 được đăng trên Facebook chính thức.",
      },
      news: {
        kicker: "Thông tin thương hiệu",
        title: "Xem thực đơn, cửa hàng và thông báo trên website và Facebook chính thức.",
        body:
          "有籽義麵 và 芝麻有籽 có website riêng. Liên kết Facebook của cả ba thương hiệu cũng được tập hợp tại đây để xem thông tin cửa hàng và thông báo.",
      },
      careers: {
        kicker: "Tuyển dụng",
        title: "Thông tin việc làm và ứng tuyển tại các cửa hàng.",
        body:
          "Vị trí tuyển dụng, nơi làm việc và điều kiện ứng tuyển được đăng trên website hoặc Facebook chính thức của 有籽義麵, 芝麻有籽 và 有好多籽.",
      },
      contact: {
        kicker: "Liên hệ",
        title: "Website, Facebook và số điện thoại cửa hàng.",
        body:
          "Địa chỉ, số điện thoại và giờ mở cửa nằm trên trang địa điểm. Với thực đơn, thay đổi giờ mở cửa và thông tin thương hiệu, hãy dùng kênh chính thức của từng thương hiệu.",
      },
      privacy: {
        kicker: "Quyền riêng tư",
        title: "Thông báo quyền riêng tư của website",
        body:
          "Hiện đây là website tĩnh cung cấp thông tin công ty, thương hiệu và cửa hàng, không có biểu mẫu, tài khoản thành viên, phân tích, pixel quảng cáo hay tiện ích mạng xã hội nhúng.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "Thông tin thương hiệu",
        title: "有籽義麵: mì Ý dạng súp, món tráng miệng, đồ uống và cà ri",
        summary:
          "Thương hiệu kết hợp hương vị Ý với văn hóa món súp của Đài Loan và có ba cửa hàng tại thành phố Tân Trúc, Zhubei và Dương Mai.",
        links: [
          { label: "Website 有籽義麵", href: externalUrls.youziWebsite },
          { label: "Facebook Tân Trúc", href: externalUrls.youziHsinchuFacebook },
          { label: "Facebook Zhubei Wenxin", href: externalUrls.youziWenxinFacebook },
          { label: "Facebook Dương Mai", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻柚子 · 芝麻有籽",
        status: "Thông tin thương hiệu",
        title: "芝麻有籽: suất thịt heo chiên kiểu Nhật chế biến sau khi gọi món",
        summary:
          "Thương hiệu phục vụ thịt heo chiên và suất ăn kiểu Nhật, với cửa hàng 芝麻柚子 tại Zhubei, huyện Tân Trúc và 芝麻有籽 tại thành phố Đào Viên.",
        links: [
          { label: "Website 芝麻有籽", href: externalUrls.zhimayouziWebsite },
          { label: "Facebook 芝麻有籽", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽－新豐店",
        status: "Facebook chính thức",
        title: "Facebook chính thức của 有好多籽－新豐店",
        summary:
          "Facebook chính thức giới thiệu đây là nhà hàng thân thiện với gia đình có trẻ em; nhà hàng phục vụ cà ri thịt heo chiên, udon, gà rán kiểu Hàn, 沐吉麻糬燒 và kem.",
        links: [
          { label: "Facebook 有好多籽－新豐店", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "Kênh chính thức của thương hiệu",
      fields: {
        companyName: "Tên công ty",
        email: "Email công ty",
        phone: "Điện thoại công ty",
        address: "Địa chỉ trụ sở",
        hours: "Giờ liên hệ",
      },
      brandWebsitesLabel: "Website thương hiệu",
      socialTitle: "Facebook chính thức của thương hiệu",
      socialIntro: "Đây là các trang Facebook của ba thương hiệu; liên kết sẽ mở trong cửa sổ mới.",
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
        { brandId: "youhaoduozhi", label: "Facebook 有好多籽－新豐店", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "Áp dụng cho phiên bản website hiện tại",
      intro:
        "Thông báo này áp dụng cho nội dung tĩnh, liên kết ngoài đến thương hiệu và liên kết bản đồ cửa hàng hiện có trên website chính thức của 餐飲有限公司.",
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
          title: "Bảo mật dữ liệu",
          body:
            "Website không bán thông tin khách truy cập. Website không có biểu mẫu, tài khoản thành viên, đặt chỗ hay thanh toán trực tuyến và không yêu cầu khách nhập các thông tin này trên trang.",
        },
      ],
      contactNote:
        "Website không có biểu mẫu liên hệ nên không nhận hoặc lưu dữ liệu cá nhân gửi qua trang. Với vấn đề về thương hiệu và cửa hàng, hãy dùng kênh chính thức trên trang liên hệ.",
    },
    notFound: {
      title: "Không tìm thấy trang",
      body: "Địa chỉ có thể đã thay đổi hoặc được nhập không đúng. Hãy quay lại trang chủ để chọn nội dung khác.",
      backHome: "Về trang chủ",
    },
  },

  id: {
    nav: {
      home: "Beranda",
      about: "Tentang kami",
      brands: "Merek",
      locations: "Lokasi",
      news: "Informasi merek",
      careers: "Karier",
      contact: "Kontak",
      privacy: "Privasi",
    },
    home: {
      heroTitle: "Pasta berkuah dan tonkatsu Jepang dari tiga merek di Hsinchu dan Taoyuan.",
      heroBody:
        "餐飲有限公司 mengoperasikan tiga merek—有籽義麵, 芝麻有籽, dan 有好多籽—dengan enam gerai di Kota Hsinchu, Kabupaten Hsinchu, dan Kota Taoyuan.",
      primaryCta: { label: "Jelajahi merek", to: "/brands" },
      secondaryCta: { label: "Cari lokasi", to: "/locations" },
      ticker: ["3 merek kuliner", "6 gerai beroperasi", "5 gerai dengan informasi lengkap"],
      brandsTitle: "有籽義麵, 芝麻有籽, dan 有好多籽",
      brandsBody:
        "有籽義麵 menyajikan pasta berkuah, hidangan penutup, minuman, dan kari. 芝麻有籽 berfokus pada tonkatsu Jepang yang dimasak setelah dipesan. 有好多籽－新豐店 menyajikan kari tonkatsu, udon, dan ayam goreng Korea; Facebook resminya memperkenalkan gerai ini sebagai restoran ramah keluarga dan anak.",
      facts: [
        { value: 3, label: "Merek beroperasi" },
        { value: 6, label: "Gerai beroperasi" },
        { value: 2, label: "Situs web merek" },
      ],
      newsTitle: "Menu, gerai, dan informasi resmi merek",
      closingTitle: "Lihat alamat, nomor telepon, dan jam buka gerai",
      closingBody:
        "Halaman lokasi memuat lima gerai dengan alamat dan nomor telepon lengkap. Untuk 有好多籽－新豐店, lihat Facebook resmi. Perubahan jam buka sementara mengikuti pengumuman masing-masing merek.",
    },
    pageIntro: {
      about: {
        kicker: "Tentang kami",
        title: "Tiga merek dan enam gerai di Hsinchu dan Taoyuan.",
        body:
          "有籽義麵 memiliki tiga gerai, 芝麻有籽 memiliki dua gerai, sedangkan 有好多籽－新豐店 menerbitkan informasi merek dan gerai melalui Facebook resmi.",
      },
      brands: {
        kicker: "Merek",
        title: "Pasta berkuah, tonkatsu Jepang, dan 有好多籽－新豐店.",
        body:
          "有籽義麵 menyajikan pasta berkuah, hidangan penutup, minuman, dan kari. 芝麻有籽 menyajikan tonkatsu yang dimasak setelah dipesan. 有好多籽－新豐店 menyajikan kari tonkatsu, udon, ayam goreng Korea, 沐吉麻糬燒, dan es krim; Facebook resminya memperkenalkan gerai ini sebagai restoran ramah keluarga dan anak.",
      },
      locations: {
        kicker: "Lokasi",
        title: "Alamat, nomor telepon, dan jam buka lima gerai.",
        body:
          "Cari tiga gerai 有籽義麵 dan dua gerai 芝麻有籽 berdasarkan merek. Informasi 有好多籽－新豐店 tersedia di Facebook resmi.",
      },
      news: {
        kicker: "Informasi merek",
        title: "Lihat menu, gerai, dan pengumuman melalui situs web dan Facebook resmi.",
        body:
          "有籽義麵 dan 芝麻有籽 memiliki situs web tersendiri. Tautan Facebook ketiga merek juga tersedia di sini untuk informasi dan pengumuman gerai.",
      },
      careers: {
        kicker: "Karier",
        title: "Informasi pekerjaan dan lamaran di gerai merek.",
        body:
          "Lowongan, lokasi kerja, dan persyaratan lamaran dapat dilihat melalui situs web atau Facebook resmi 有籽義麵, 芝麻有籽, dan 有好多籽.",
      },
      contact: {
        kicker: "Kontak",
        title: "Situs web merek, Facebook, dan nomor telepon gerai.",
        body:
          "Alamat, nomor telepon, dan jam buka tersedia di halaman lokasi. Gunakan kanal resmi setiap merek untuk menu, perubahan jam buka, dan informasi merek.",
      },
      privacy: {
        kicker: "Privasi",
        title: "Pemberitahuan privasi situs web",
        body:
          "Saat ini situs ini merupakan situs informasi statis tentang perusahaan, merek, dan gerai, tanpa formulir, akun anggota, analitik, piksel iklan, atau widget sosial tertanam.",
      },
    },
    news: [
      {
        id: "youzi-social-entrances",
        brand: "有籽義麵",
        status: "Informasi merek",
        title: "有籽義麵: pasta berkuah, hidangan penutup, minuman, dan kari",
        summary:
          "Merek ini memadukan cita rasa Italia dengan budaya hidangan berkuah Taiwan dan memiliki tiga gerai di Kota Hsinchu, Zhubei, dan Yangmei.",
        links: [
          { label: "Situs 有籽義麵", href: externalUrls.youziWebsite },
          { label: "Facebook Hsinchu", href: externalUrls.youziHsinchuFacebook },
          { label: "Facebook Zhubei Wenxin", href: externalUrls.youziWenxinFacebook },
          { label: "Facebook Yangmei", href: externalUrls.youziYangmeiFacebook },
        ],
      },
      {
        id: "zhimayouzi-official-entrances",
        brand: "芝麻柚子 · 芝麻有籽",
        status: "Informasi merek",
        title: "芝麻有籽: set tonkatsu Jepang yang dimasak setelah dipesan",
        summary:
          "Merek ini menyajikan tonkatsu dan set hidangan Jepang, dengan gerai 芝麻柚子 di Zhubei, Kabupaten Hsinchu, dan 芝麻有籽 di Kota Taoyuan.",
        links: [
          { label: "Situs 芝麻有籽", href: externalUrls.zhimayouziWebsite },
          { label: "Facebook 芝麻有籽", href: externalUrls.zhimayouziFacebook },
        ],
      },
      {
        id: "youhaoduozhi-status",
        brand: "有好多籽－新豐店",
        status: "Facebook resmi",
        title: "Facebook resmi 有好多籽－新豐店",
        summary:
          "Facebook resminya memperkenalkan gerai ini sebagai restoran ramah keluarga dan anak; gerai menyajikan kari tonkatsu, udon, ayam goreng Korea, 沐吉麻糬燒, dan es krim.",
        links: [
          { label: "Facebook 有好多籽－新豐店", href: externalUrls.youhaoduozhiFacebook },
        ],
      },
    ],
    contact: {
      pendingLabel: "Kanal resmi merek",
      fields: {
        companyName: "Nama perusahaan",
        email: "Email perusahaan",
        phone: "Telepon perusahaan",
        address: "Alamat kantor pusat",
        hours: "Jam layanan kontak",
      },
      brandWebsitesLabel: "Situs web merek",
      socialTitle: "Facebook resmi merek",
      socialIntro: "Berikut adalah halaman Facebook ketiga merek; tautan dibuka di jendela baru.",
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
        { brandId: "youhaoduozhi", label: "Facebook 有好多籽－新豐店", href: externalUrls.youhaoduozhiFacebook },
      ],
    },
    privacy: {
      scopeLabel: "Berlaku untuk versi situs saat ini",
      intro:
        "Pemberitahuan ini berlaku untuk konten statis, tautan eksternal merek, dan tautan peta gerai yang tersedia di situs resmi 餐飲有限公司.",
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
          title: "Keamanan data",
          body:
            "Situs ini tidak menjual informasi pengunjung. Situs tidak memiliki formulir, akun anggota, reservasi daring, atau pembayaran dan tidak meminta pengunjung memasukkan informasi tersebut di situs ini.",
        },
      ],
      contactNote:
        "Situs ini tidak memiliki formulir kontak sehingga tidak menerima atau menyimpan data pribadi yang dikirim melalui situs. Untuk urusan merek dan gerai, gunakan kanal resmi di halaman kontak.",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      body: "Alamat mungkin telah berubah atau dimasukkan secara keliru. Kembali ke beranda untuk memilih bagian lain.",
      backHome: "Kembali ke beranda",
    },
  },
};
