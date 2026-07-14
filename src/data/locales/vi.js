export const viEditorial = {
  hero: {
    title: "Mì Ý trong nước dùng, thịt heo chiên xù kiểu Nhật và ba thương hiệu ẩm thực.",
    description:
      "Có ba cửa hàng 有籽義麵 Yoozi Pasta, hai cửa hàng 芝麻有籽 và một cửa hàng 有好多籽－新豐店 đang hoạt động. Website này tổng hợp website chính thức, Facebook và thông tin cửa hàng của từng thương hiệu.",
    primaryCta: "Khám phá các thương hiệu",
    secondaryCta: "Xem thông tin công ty",
    mediaLabel: "Hình ảnh cửa hàng và món ăn của các thương hiệu",
    stats: [
      { value: "3", label: "thương hiệu đang hoạt động" },
      { value: "6", label: "cửa hàng đang hoạt động" },
      { value: "2", label: "website thương hiệu" },
    ],
    imageAlts: {
      person: "Cửa hàng 有籽義麵 Yoozi Pasta và một thành viên trong đội ngũ",
      pasta: "Món ăn và món kèm của 有籽義麵 Yoozi Pasta",
      tonkatsu: "Suất thịt heo chiên xù kiểu Nhật của 芝麻有籽",
      brand: "Bộ nhận diện thương hiệu 芝麻有籽",
    },
  },
  about: {
    title: "Ba thương hiệu, sáu cửa hàng tại khu vực Hsinchu và Taoyuan.",
    lede:
      "Công ty vận hành ba thương hiệu: 有籽義麵 Yoozi Pasta, 芝麻有籽 và 有好多籽.",
    body:
      "有籽義麵 Yoozi Pasta có ba cửa hàng tại huyện Hsinchu, thành phố Hsinchu và Taoyuan; 芝麻有籽 có hai cửa hàng tại huyện Hsinchu và Taoyuan; 有好多籽－新豐店 đang vận hành một cửa hàng.",
    facts: [
      { term: "3 thương hiệu", description: "有籽義麵 Yoozi Pasta, 芝麻有籽 và 有好多籽" },
      { term: "6 cửa hàng", description: "3 cửa hàng 有籽義麵, 2 cửa hàng 芝麻有籽 và 有好多籽－新豐店" },
      {
        term: "Khu vực cửa hàng",
        description: "Huyện Hsinchu, thành phố Hsinchu và thành phố Taoyuan",
      },
    ],
  },
  brands: {
    title: "有籽義麵, 芝麻有籽 và 有好多籽.",
    intro:
      "有籽義麵 tập trung vào mì Ý trong nước dùng, còn 芝麻有籽 phục vụ thịt heo chiên xù kiểu Nhật. Thông tin của 有好多籽－新豐店 được đăng trên Facebook chính thức.",
    brands: [
      {
        name: "有籽義麵 Yoozi Pasta",
        description:
          "Thương hiệu kết hợp hương vị Ý với văn hóa món súp Đài Loan qua mì Ý trong nước dùng, đồng thời phục vụ món tráng miệng, đồ uống và cà ri. Có ba cửa hàng đang hoạt động.",
        url: "https://yoozipasta.com",
        linkLabel: "Đến website thương hiệu",
        logoAlt: "Logo 有籽義麵 Yoozi Pasta",
        imageAlt: "Mì Ý nóng trong nước dùng của 有籽義麵 Yoozi Pasta",
      },
      {
        name: "芝麻有籽",
        description:
          "Thịt heo chiên xù kiểu Nhật chính thống được chế biến sau khi khách gọi món; thực đơn gồm suất ăn, món lẻ và cơm hộp mang đi. Cửa hàng Zhubei mang tên 芝麻柚子, còn cửa hàng Taoyuan mang tên 芝麻有籽.",
        url: "https://zhimayouzi.com",
        linkLabel: "Đến website thương hiệu",
        logoAlt: "Bộ nhận diện thương hiệu 芝麻有籽",
        imageAlt: "Thịt heo chiên xù kiểu Nhật của 芝麻有籽",
      },
      {
        name: "有好多籽",
        status: "Đang hoạt động · Facebook chính thức",
        description:
          "有好多籽－新豐店 phục vụ thịt heo chiên xù cà ri, mì udon, gà rán kiểu Hàn, 沐吉麻糬燒 và kem; Facebook chính thức giới thiệu đây là nhà hàng thân thiện với gia đình có trẻ em.",
        url: null,
        linkLabel: "Xem Facebook chính thức",
      },
    ],
  },
  locationUi: {
    title: "Năm cửa hàng có địa chỉ và số điện thoại công khai",
    intro:
      "Bản đồ và danh sách trên trang này hiển thị ba cửa hàng 有籽義麵 và hai cửa hàng 芝麻有籽. Vui lòng xem Facebook chính thức để biết thông tin hoạt động của 有好多籽－新豐店.",
    filterLabel: "Lọc địa điểm theo thương hiệu",
    filters: [
      { value: "all", label: "Tất cả địa điểm" },
      { value: "youzi-pasta", label: "有籽義麵 Yoozi Pasta" },
      { value: "zhimayouzi", label: "芝麻有籽" },
    ],
    resultsLabel: "Đang hiển thị {count} địa điểm",
    mapLinkLabel: "Mở trong Google Maps",
    kitchenImageAlt: "Khu vực chuẩn bị nguyên liệu trong bếp cửa hàng",
    mapLabels: {
      aria:
        "Sơ đồ vị trí các cửa hàng tại Taoyuan, huyện Hsinchu và thành phố Hsinchu",
      hsinchuCounty: "Huyện Hsinchu",
      hsinchuCity: "Thành phố Hsinchu",
      taoyuan: "Thành phố Taoyuan",
      source: "Nguồn dữ liệu bản đồ và giấy phép",
      sourceAgency: "Trung tâm Đo đạc và Bản đồ Đất đai, Bộ Nội vụ Đài Loan",
      sourceDataset: "Ranh giới thành phố trực thuộc trung ương, huyện và thành phố (tọa độ TWD97)",
      sourceLicense: "Giấy phép Dữ liệu Mở của Chính phủ, phiên bản 1",
    },
  },
  careers: {
    title: "Thông tin tuyển dụng",
    description:
      "Vui lòng xem website chính thức hoặc Facebook của từng thương hiệu để biết vị trí, nơi làm việc và cách ứng tuyển được công bố.",
    cta: "Xem kênh chính thức của thương hiệu",
    note:
      "Trang này cung cấp liên kết đến website và Facebook chính thức của từng thương hiệu.",
    imageAlts: {
      person: "Một thành viên trong đội ngũ cửa hàng 有籽義麵 Yoozi Pasta",
      kitchen: "Môi trường làm việc trong bếp nhà hàng",
      store: "Mặt tiền cửa hàng 芝麻有籽",
    },
  },
  updates: {
    title: "Thông tin chính thức từ các thương hiệu",
    items: [
      {
        brand: "有籽義麵 Yoozi Pasta",
        title: "Website thương hiệu và thông tin cửa hàng",
        status: "Website chính thức",
        url: "https://yoozipasta.com",
      },
      {
        brand: "芝麻有籽",
        title: "Thực đơn, cửa hàng và thông báo mới nhất",
        status: "Website chính thức",
        url: "https://zhimayouzi.com",
      },
      {
        brand: "有好多籽",
        title: "Facebook chính thức của 有好多籽－新豐店",
        status: "Facebook chính thức",
        url: "https://www.facebook.com/profile.php?id=61589190224345",
      },
    ],
  },
  contact: {
    title: "Liên hệ thương hiệu và cửa hàng",
    description:
      "Với câu hỏi về thực đơn hoặc giờ hoạt động, vui lòng sử dụng website chính thức, Facebook của từng thương hiệu hoặc số điện thoại trong danh sách cửa hàng.",
  },
  labels: {
    home: "Trang chủ",
    primaryNav: "Điều hướng chính",
    language: "Chọn ngôn ngữ",
    legalNavLabel: "Thông tin website",
  },
};

export const viContent = {
  meta: {
    title: "餐飲有限公司｜Thông tin thương hiệu và cửa hàng",
    description:
      "餐飲有限公司 vận hành 有籽義麵 Yoozi Pasta, 芝麻有籽 và 有好多籽. Xem website chính thức, thông tin cửa hàng và tiến độ mới nhất; website cùng tư liệu đầy đủ của 有好多籽 sẽ được bổ sung sau.",
  },
  accessibility: {
    skipToContent: "Chuyển đến nội dung chính",
    openMenu: "Mở trình đơn",
    closeMenu: "Đóng trình đơn",
    changeLanguage: "Đổi ngôn ngữ",
    opensNewWindow: "Mở trong cửa sổ mới",
  },
  nav: [
    { id: "about", label: "Về chúng tôi", href: "/about" },
    { id: "brands", label: "Thương hiệu", href: "/brands" },
    { id: "operations", label: "Vận hành hằng ngày", href: "/about" },
    { id: "careers", label: "Tuyển dụng", href: "/careers" },
    { id: "contact", label: "Liên hệ", href: "/contact" },
  ],
  operations: {
    id: "operations",
    eyebrow: "Vận hành hằng ngày",
    title:
      "Bốn khâu trong một ngày tại nhà hàng, từ kiểm tra trước khi mở cửa đến tiếp nhận phản hồi.",
    intro:
      "Quy trình dưới đây là bản thảo dùng để trình bày mạch công việc tại cửa hàng trên website. Tiêu chuẩn nội bộ, đơn vị phụ trách và phương thức kiểm tra thực tế vẫn đang chờ công ty xác nhận.",
    steps: [
      {
        id: "opening-check",
        number: "01",
        title: "Kiểm tra trước khi mở cửa",
        description:
          "Kiểm tra nhân sự, thiết bị, không gian và các món dự kiến phục vụ trong ngày trước khi bắt đầu chuẩn bị mở cửa.",
        mediaKey: "openingCheck",
      },
      {
        id: "preparation",
        number: "02",
        title: "Chuẩn bị nguyên liệu và chế biến",
        description:
          "Chuẩn bị nguyên liệu và chế biến món ăn theo nhu cầu trong ngày của từng cửa hàng; quy trình chi tiết đang chờ bổ sung.",
        mediaKey: "preparation",
      },
      {
        id: "service",
        number: "03",
        title: "Phục vụ món ăn và khách hàng",
        description:
          "Tiếp nhận gọi món, phục vụ món ăn, xử lý nhu cầu tại cửa hàng và ghi nhận các vấn đề cần tiếp tục theo dõi.",
        mediaKey: "service",
      },
      {
        id: "review",
        number: "04",
        title: "Phản hồi và điều chỉnh",
        description:
          "Tổng hợp ghi nhận tại cửa hàng và ý kiến của khách để làm cơ sở điều chỉnh thực đơn, dịch vụ và đào tạo nội bộ.",
        mediaKey: "review",
      },
    ],
    note:
      "Nội dung quy trình là bản thảo dành cho website, không đồng nghĩa công ty đã hoàn thiện hệ thống nội bộ hoặc đạt chứng nhận của bên thứ ba.",
  },
  locations: {
    id: "locations",
    eyebrow: "Địa điểm thương hiệu",
    title: "Thông tin liên hệ của năm cửa hàng hiện có",
    intro:
      "Địa chỉ và số điện thoại được đăng theo dữ liệu đã nhận trong quá trình xây dựng website. Tình trạng hoạt động, giờ mở cửa, đặt chỗ và ngày nghỉ vẫn đang chờ xác nhận. Vui lòng kiểm tra website thương hiệu hoặc gọi điện trước khi đến.",
    addressNote:
      "Địa chỉ được giữ nguyên bằng tiếng Hoa phồn thể để bảo toàn thông tin cửa hàng đã được cung cấp.",
    hoursPending: "Giờ mở cửa đang chờ xác nhận",
    callLabel: "Gọi cửa hàng",
    mapLabel: "Xem trên bản đồ",
    items: [
      {
        id: "youzi-wenxin",
        brandId: "youzi-pasta",
        brandName: "有籽義麵 / Yoozi Pasta",
        name: "文信店 / Wenxin",
        address: "新竹縣竹北市文信路383號",
        phone: "03-558-5385",
        phoneHref: "tel:035585385",
        mapQuery: "新竹縣竹北市文信路383號",
        hours: null,
      },
      {
        id: "youzi-changchun",
        brandId: "youzi-pasta",
        brandName: "有籽義麵 / Yoozi Pasta",
        name: "長春店 / Changchun",
        address: "新竹市東區長春街123-6號1樓",
        phone: "03-666-1217",
        phoneHref: "tel:036661217",
        mapQuery: "新竹市東區長春街123-6號1樓",
        hours: null,
      },
      {
        id: "youzi-yangmei",
        brandId: "youzi-pasta",
        brandName: "有籽義麵 / Yoozi Pasta",
        name: "楊梅店 / Yangmei",
        address: "桃園市楊梅區中山北路一段494巷88號",
        phone: "03-485-6268",
        phoneHref: "tel:034856268",
        mapQuery: "桃園市楊梅區中山北路一段494巷88號",
        hours: null,
      },
      {
        id: "zhimayouzi-zhubei",
        brandId: "zhimayouzi",
        brandName: "芝麻柚子",
        name: "竹北店 / Zhubei",
        address: "新竹縣竹北市光明一路490號",
        phone: "03-558-7360",
        phoneHref: "tel:035587360",
        mapQuery: "新竹縣竹北市光明一路490號",
        hours: null,
      },
      {
        id: "zhimayouzi-taoyuan",
        brandId: "zhimayouzi",
        brandName: "芝麻有籽",
        name: "桃園店 / Taoyuan",
        address: "桃園市桃園區同德十一街145號",
        phone: "03-358-6268",
        phoneHref: "tel:033586268",
        mapQuery: "桃園市桃園區同德十一街145號",
        hours: null,
      },
    ],
  },
  careers: {
    id: "careers",
    eyebrow: "Tuyển dụng",
    title:
      "Tìm hiểu trước về các nhóm công việc; vị trí tuyển dụng thực tế đang chờ xác nhận.",
    intro:
      "Các mục dưới đây là nhóm công việc dự kiến trên website công ty, không có nghĩa hiện đang tuyển dụng. Tên vị trí, nơi làm việc, ca làm, mức lương, phúc lợi và cách ứng tuyển đều sẽ được công bố sau khi công ty xác nhận.",
    statusLabel: "Tình trạng tuyển dụng đang chờ xác nhận",
    roles: [
      {
        id: "store-service",
        title: "Phục vụ tại cửa hàng và chăm sóc khách hàng",
        description:
          "Công việc có thể bao gồm đón khách, tiếp nhận gọi món, phục vụ món, dọn bàn và xử lý nhu cầu tại cửa hàng; nội dung chính thức đang chờ xác nhận.",
        locations: "Nơi làm việc đang chờ xác nhận",
        status: "pending",
      },
      {
        id: "kitchen-production",
        title: "Bếp và chế biến món ăn",
        description:
          "Công việc có thể bao gồm chuẩn bị nguyên liệu, chế biến món ăn, phối hợp phục vụ món và sắp xếp khu vực làm việc; nội dung chính thức đang chờ xác nhận.",
        locations: "Nơi làm việc đang chờ xác nhận",
        status: "pending",
      },
      {
        id: "store-management",
        title: "Vận hành và quản lý cửa hàng",
        description:
          "Công việc có thể bao gồm xếp ca, điều phối tại cửa hàng, ghi chép vận hành và dẫn dắt đội ngũ; cấp bậc và điều kiện ứng tuyển đang chờ xác nhận.",
        locations: "Nơi làm việc đang chờ xác nhận",
        status: "pending",
      },
      {
        id: "brand-support",
        title: "Hỗ trợ thương hiệu và vận hành",
        description:
          "Chức năng của trụ sở chính, cơ cấu phòng ban và nhu cầu tuyển dụng chưa được xác nhận. Vị trí sẽ được đăng sau khi có dữ liệu chính thức.",
        locations: "Địa chỉ trụ sở chính đang chờ xác nhận",
        status: "pending",
      },
    ],
    action: {
      label: "Cách ứng tuyển sẽ được thông báo sau",
      href: null,
      disabled: true,
    },
    mediaAlt:
      "Đội ngũ nhà hàng đang làm việc; hình ảnh tuyển dụng chính thức đang chờ bổ sung",
  },
  contact: {
    id: "contact",
    eyebrow: "Liên hệ",
    title:
      "Thông tin liên hệ của công ty sẽ được công bố tại đây sau khi xác nhận.",
    intro:
      "Số điện thoại, email và địa chỉ trụ sở chính chưa được cung cấp. Với câu hỏi về cửa hàng, vui lòng sử dụng số điện thoại phía trên hoặc truy cập website của 有籽義麵 Yoozi Pasta và 芝麻有籽.",
    fields: [
      {
        id: "email",
        label: "Email công ty",
        value: null,
        placeholder: "Đang chờ xác nhận",
      },
      {
        id: "phone",
        label: "Số điện thoại công ty",
        value: null,
        placeholder: "Đang chờ xác nhận",
      },
      {
        id: "address",
        label: "Địa chỉ trụ sở chính",
        value: null,
        placeholder: "Đang chờ xác nhận",
      },
      {
        id: "hours",
        label: "Thời gian tiếp nhận liên hệ",
        value: null,
        placeholder: "Đang chờ xác nhận",
      },
    ],
    inquiryTypes: [
      "Hợp tác thương hiệu",
      "Liên hệ nhà cung cấp",
      "Phỏng vấn truyền thông",
      "Tuyển dụng",
      "Các vấn đề khác của công ty",
    ],
    form: {
      enabled: false,
      status: "Biểu mẫu liên hệ chưa được mở",
      note:
        "Biểu mẫu sẽ được kích hoạt sau khi xác nhận hộp thư tiếp nhận, thông báo về dữ liệu cá nhân và quy trình phản hồi.",
    },
    brandLinks: [
      {
        label: "Website 有籽義麵 Yoozi Pasta",
        href: "https://yoozipasta.com",
      },
      {
        label: "Website 芝麻有籽",
        href: "https://zhimayouzi.com",
      },
    ],
  },
  legal: {
    legalName: "餐飲有限公司",
    businessRegistrationNumber: {
      value: null,
      label: "Mã số đăng ký kinh doanh đang chờ xác nhận",
    },
    headquartersAddress: {
      value: null,
      label: "Địa chỉ trụ sở chính đang chờ xác nhận",
    },
    privacyPolicy: {
      href: null,
      label: "Nội dung chính sách quyền riêng tư đang chờ xác nhận",
      status: "pending",
    },
    disclaimer:
      "Trong thời gian xây dựng, website sử dụng tên công ty tạm thời, hình ảnh giữ chỗ và nội dung bản thảo. Thông tin mới nhất về thương hiệu và cửa hàng cần được đối chiếu với thông báo chính thức của từng thương hiệu.",
    copyrightOwner: "餐飲有限公司",
  },
  footer: {
    brandHeading: "Thương hiệu",
    companyHeading: "Thông tin công ty",
    languageHeading: "Ngôn ngữ",
    backToTop: "Về đầu trang",
  },
};
