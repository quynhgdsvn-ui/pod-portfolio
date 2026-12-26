/**
 * ============================================================================
 * POD DESIGNER PORTFOLIO — FILE CẤU HÌNH NỘI DUNG (TIẾNG VIỆT)
 * ============================================================================
 * Bạn chỉ cần sửa thông tin, link mạng xã hội, hoặc đổi đường dẫn ảnh trong
 * file này (hoặc ghi đè file ảnh cùng tên trong thư mục `assets/images/`)
 * là toàn bộ trang web sẽ tự động cập nhật!
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // 1. THÔNG TIN CHUNG & HERO
  profile: {
    shortName: "QUỲNH", // Hiện chữ lớn "CHÀO, MÌNH LÀ QUỲNH"
    brandName: "QUỲNH STUDIO", // Hiện ở Footer
    heroPrefix: "CHÀO, MÌNH LÀ",
    tagline: "POD DESIGNER ĐAM MÊ TẠO RA CÁC MẪU APPAREL & MERCH BÁN CHẠY 🎨",
    availability: "Đang nhận dự án POD & bộ sưu tập theo yêu cầu",
    avatarImage: "assets/images/hero-avatar.jpg",
    email: "hello@quynhpod.studio",
    phone: "+84 900 123 456",
    location: "TP. Hồ Chí Minh, Việt Nam",
    // Muốn nhận tin nhắn form thật qua email miễn phí khi publish:
    // Đăng ký tại https://formspree.io -> dán endpoint vào đây (ví dụ: "https://formspree.io/f/xxxxxx")
    formspreeEndpoint: ""
  },

  // 2. GIỚI THIỆU (VỀ MÌNH)
  about: {
    heading: "VỀ MÌNH",
    // Mỗi câu sẽ sáng dần từng chữ khi cuộn trang
    paragraphs: [
      "Với hơn 4 năm chuyên sâu thiết kế Print-on-Demand (POD), mình biến các xu hướng niche thành những mẫu artwork nổi bật và có tỷ lệ chuyển đổi cao.",
      "Từ T-Shirt streetwear, Hoodie, Tumbler đến bộ tranh Wall Art & Sticker, mọi sản phẩm đều được hoàn thiện chuẩn file in 300 DPI cho Etsy, Shopify, Printify & Amazon Merch.",
      "Hãy cùng nhau tạo nên bộ sưu tập bestseller tiếp theo của bạn!"
    ],
    decorLeftTop: "assets/images/decor-chrome.jpg",
    decorRightMid: "assets/images/decor-flower.jpg"
  },

  // 2B. KỸ NĂNG & PHẦN MỀM THIẾT KẾ (2D, 3D & AI WORKFLOW)
  skills: {
    heading: "KỸ NĂNG & CÔNG CỤ",
    subtitle: "Kết hợp thành thạo phần mềm thiết kế 2D/3D truyền thống cùng quy trình ứng dụng AI & Prompt Custom",
    groups: [
      {
        id: "2d",
        badge: "2D DESIGN",
        title: "Thiết Kế Đồ Họa 2D",
        accent: "#31A8FF",
        description: "Xử lý artwork sắc nét, typography & vector chuẩn file in POD 300 DPI.",
        tools: [
          {
            code: "Ps",
            name: "Adobe Photoshop",
            color: "#31A8FF",
            bg: "rgba(49, 168, 255, 0.14)",
            detail: "Retouch, xử lý hiệu ứng vintage/distressed, dựng Mockup & tách màu in DTG/DTF."
          },
          {
            code: "Ai",
            name: "Adobe Illustrator",
            color: "#FF9A00",
            bg: "rgba(255, 154, 0, 0.14)",
            detail: "Thiết kế Vector, Typography, Mascot, Sticker & họa tiết sắc nét mọi kích thước."
          }
        ]
      },
      {
        id: "3d",
        badge: "3D DESIGN",
        title: "Dựng Hình & Render 3D",
        accent: "#F97316",
        description: "Tạo chiều sâu thị giác bằng mô hình, chất liệu và ánh sáng 3D sống động.",
        tools: [
          {
            code: "3D",
            name: "Blender",
            color: "#FB923C",
            bg: "rgba(251, 146, 60, 0.16)",
            detail: "Modeling vật thể & nhân vật 3D, dựng ánh sáng, vật liệu và render Mockup / Key Visual nổi bật."
          }
        ]
      },
      {
        id: "ai",
        badge: "AI DESIGN WORKFLOW",
        title: "Ứng Dụng AI & Prompt Engineering",
        accent: "#A855F7",
        featured: true,
        description: "Ứng dụng các model AI vào quy trình thiết kế POD giúp tăng tốc sáng tạo và đồng bộ phong cách bộ sưu tập.",
        models: [
          { name: "ChatGPT", tag: "Ideation & Prompting" },
          { name: "Codex", tag: "Automation & Skill Flow" },
          { name: "Gemini", tag: "Visual & Multimodal AI" }
        ],
        capabilities: [
          {
            title: "Ứng dụng AI vào Thiết kế",
            detail: "Nghiên cứu micro-niche, phát triển concept nhanh, tạo biến thể artwork và tối ưu quy trình sản xuất POD."
          },
          {
            title: "Tạo Prompt Skill",
            detail: "Xây dựng bộ prompt dạng skill có cấu trúc rõ ràng, dễ tái sử dụng cho nhiều dòng sản phẩm và chiến dịch khác nhau."
          },
          {
            title: "Prompt Style Custom",
            detail: "Thiết kế & tinh chỉnh hệ thống prompt mang dấu ấn style riêng (Y2K, Retro, Botanical, Mascot, Bauhaus...) đảm bảo đồng nhất toàn bộ sưu tập."
          }
        ]
      }
    ]
  },

  // 3. NỀN TẢNG / ĐỐI TÁC POD (DẢI LOGO)
  platforms: [
    { name: "PRINTIFY", sub: "Đối tác POD" },
    { name: "PRINTFUL", sub: "Fulfillment" },
    { name: "ETSY", sub: "Shop Bestseller" },
    { name: "AMAZON MERCH", sub: "In theo yêu cầu" },
    { name: "SHOPIFY", sub: "Store thương hiệu" },
    { name: "REDBUBBLE", sub: "Artist Merch" }
  ],

  // 4. GALLERY CHẠY NGANG (2 HÀNG MARQUEE)
  // Giữ tên sản phẩm & thuật ngữ chuyên ngành bằng tiếng Anh cho chuẩn POD
  galleryRow1: [
    { src: "assets/images/p1-main.jpg", title: "Y2K Tiger Heavyweight Tee", tag: "Apparel POD" },
    { src: "assets/images/p2-main.jpg", title: "Groovy 40oz Tumbler Wrap", tag: "Drinkware" },
    { src: "assets/images/p3-main.jpg", title: "Bauhaus Pop Wall Art Series", tag: "Wall Art" },
    { src: "assets/images/p1-sub2.jpg", title: "Acid Graphic Oversized Hoodie", tag: "Streetwear" },
    { src: "assets/images/p2-sub2.jpg", title: "Retro Mascot Ceramic Mugs", tag: "Mug Design" }
  ],
  galleryRow2: [
    { src: "assets/images/p2-sub1.jpg", title: "Botanical Iced Coffee Tote", tag: "Tote Bag" },
    { src: "assets/images/p3-sub1.jpg", title: "Holographic Die-Cut Stickers", tag: "Stickers" },
    { src: "assets/images/p1-sub1.jpg", title: "Distressed DTG Print Detail", tag: "DTG Print" },
    { src: "assets/images/p3-sub2.jpg", title: "Giclée Wall Art Close-Up", tag: "Giclée Art" },
    { src: "assets/images/p1-main.jpg", title: "Streetwear Heavyweight Drop", tag: "DTG Apparel" }
  ],

  // 5. DỊCH VỤ (01 - 05)
  services: [
    {
      num: "01",
      title: "THIẾT KẾ APPAREL & T-SHIRT GRAPHIC",
      description:
        "Thiết kế hình in streetwear, vintage bootleg, retro typography và mascot tối ưu riêng cho công nghệ in DTG, DTF và in lụa trên T-Shirt & Hoodie."
    },
    {
      num: "02",
      title: "DRINKWARE & SẢN PHẨM LIFESTYLE POD",
      description:
        "Thiết kế file wrap liền mạch cho Tumbler 20oz/40oz, Ceramic Mug, Canvas Tote Bag và bộ sản phẩm quà tặng tối ưu cho mùa cao điểm trên Etsy & Shopify."
    },
    {
      num: "03",
      title: "WALL ART, STICKER & PHỤ KIỆN",
      description:
        "Bộ tranh treo tường khung gỗ phong cách Bauhaus/Retro, bộ Holographic Die-Cut Sticker và họa tiết phụ kiện nổi bật giúp thu hút khách hàng ngay từ cái nhìn đầu tiên."
    },
    {
      num: "04",
      title: "MOCKUP & HÌNH ẢNH LISTING",
      description:
        "Dựng mockup lifestyle, flat-lay và bộ ảnh thumbnail chuẩn Etsy/Amazon giúp nâng tầm nhận diện thương hiệu và cải thiện rõ rệt tỷ lệ click (CTR)."
    },
    {
      num: "05",
      title: "NGHIÊN CỨU NICHE & GÓI FILE IN",
      description:
        "Xây dựng bộ sưu tập theo micro-niche, bàn giao đầy đủ file PNG tách nền 300 DPI, file nguồn phân lớp sạch và nhiều phiên bản màu sắc sẵn sàng upload."
    }
  ],

  // 6. DỰ ÁN NỔI BẬT (STICKY STACKING CARDS 01 - 03)
  // Khi có dự án thật, bạn chỉ cần sửa thông tin & thay 3 ảnh (main, sub1, sub2)
  projects: [
    {
      num: "01",
      client: "RETRO WAVE APPAREL",
      category: "Streetwear T-Shirts & Hoodies · Shopify POD",
      liveUrl: "#contact", // Đổi thành link Behance / Etsy / Store thật của bạn
      buttonText: "XEM DỰ ÁN",
      summary:
        "Bộ sưu tập 18 mẫu áo streetwear form rộng kết hợp đồ họa Y2K chrome, chất liệu vintage distressed và typography mặt lưng tối ưu cho cả phôi áo tối và sáng màu.",
      metrics: [
        { label: "Hạng mục bàn giao", value: "18 Mẫu Print-Ready" },
        { label: "Công nghệ in", value: "DTG / Puff Print 300 DPI" },
        { label: "Hiệu quả shop", value: "Tăng 3.8x CTR Listing" }
      ],
      images: {
        main: "assets/images/p1-main.jpg",
        sub1: "assets/images/p1-sub1.jpg",
        sub2: "assets/images/p1-sub2.jpg"
      }
    },
    {
      num: "02",
      client: "SUNLIT BOTANICAL CO.",
      category: "Tumblers, Ceramic Mugs & Tote Bags · Etsy Bestseller",
      liveUrl: "#contact",
      buttonText: "XEM DỰ ÁN",
      summary:
        "Bộ sưu tập phong cách groovy botanical & coffee-lover đồng bộ từ file wrap Sublimation cho Tumbler 40oz, túi Canvas Tote dày dặn đến Ceramic Mug minh họa mascot mèo retro.",
      metrics: [
        { label: "Hạng mục bàn giao", value: "24 Seamless Wrap & Art" },
        { label: "Công nghệ in", value: "Sublimation & DTF" },
        { label: "Hiệu quả shop", value: "2.400+ Đơn mùa Q4" }
      ],
      images: {
        main: "assets/images/p2-main.jpg",
        sub1: "assets/images/p2-sub1.jpg",
        sub2: "assets/images/p2-sub2.jpg"
      }
    },
    {
      num: "03",
      client: "POPHAUS MERCH LAB",
      category: "Wall Art Prints & Holographic Stickers · Đa kênh",
      liveUrl: "#contact",
      buttonText: "XEM DỰ ÁN",
      summary:
        "Hệ sản phẩm phong cách Bauhaus kết hợp Retro Pop gồm bộ 3 tranh treo tường in Giclée sắc nét và bộ Holographic Die-Cut Sticker rực rỡ dành cho bán đa kênh.",
      metrics: [
        { label: "Hạng mục bàn giao", value: "30+ File Đa Định Dạng" },
        { label: "Công nghệ in", value: "Giclée & Holographic Vinyl" },
        { label: "Hiệu quả shop", value: "Top 1% Niche Shop" }
      ],
      images: {
        main: "assets/images/p3-main.jpg",
        sub1: "assets/images/p3-sub1.jpg",
        sub2: "assets/images/p3-sub2.jpg"
      }
    }
  ],

  // 7. MẠNG XÃ HỘI (FOOTER)
  socials: [
    { label: "Behance", url: "https://behance.net" },
    { label: "Instagram", url: "https://instagram.com" },
    { label: "Dribbble", url: "https://dribbble.com" },
    { label: "Pinterest", url: "https://pinterest.com" }
  ]
};
