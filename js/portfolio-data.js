/**
 * ============================================================================
 * PERSONALIZED POD DESIGNER PORTFOLIO — BILINGUAL DATA (VI / EN)
 * ============================================================================
 * Chỉnh sửa tên, số liệu, dự án, kinh nghiệm hoặc thay đường dẫn ảnh tại đây.
 * Mọi nội dung hỗ trợ song ngữ Tiếng Việt (vi) & Tiếng Anh (en) tự động!
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  defaultLang: "vi",

  profile: {
    name: { vi: "Quỳnh", en: "Quynh" },
    fullName: { vi: "Phạm Ngọc Quỳnh", en: "Pham Ngoc Quynh" },
    roleBadge: { vi: "POD Designer", en: "POD Designer" },
    email: "hello@quynhpod.studio",
    phone: "+84 900 123 456",
    location: {
      vi: "TP. Hồ Chí Minh, Việt Nam (GMT+7)",
      en: "Ho Chi Minh City, Vietnam (GMT+7)"
    },
    avatarImage: "assets/images/hero-avatar.jpg",
    // Nếu bạn có file CV PDF thật, bỏ vào assets/CV-Quynh-POD.pdf rồi điền đường dẫn vào đây.
    // Để trống "" thì nút "Tải CV" sẽ mở bản xem trước CV chuẩn in PDF ngay trên web.
    cvPdfUrl: "",
    // Đăng ký miễn phí tại https://formspree.io để nhận tin nhắn form thật qua email
    formspreeEndpoint: "",
    socials: [
      { label: "Behance", url: "https://behance.net" },
      { label: "Dribbble", url: "https://dribbble.com" },
      { label: "LinkedIn", url: "https://linkedin.com" },
      { label: "Instagram", url: "https://instagram.com" }
    ]
  },

  // 0. NAVIGATION & COMMON UI LABELS
  ui: {
    nav: {
      works: { vi: "Dự án", en: "Works" },
      caseStudies: { vi: "Case Studies", en: "Case Studies" },
      process: { vi: "Quy trình", en: "Process" },
      skills: { vi: "Kỹ năng", en: "Skills" },
      about: { vi: "Giới thiệu", en: "About" },
      contactBtn: { vi: "Liên hệ", en: "Let's Talk" },
      cvBtn: { vi: "Tải CV", en: "Download CV" }
    },
    sections: {
      worksEyebrow: { vi: "SELECTED WORKS", en: "SELECTED WORKS" },
      worksTitle: { vi: "Dự Án Tiêu Biểu", en: "Selected Works" },
      worksSubtitle: {
        vi: "Tổng hợp các mẫu thiết kế quà tặng cá nhân hóa, chủ đề thú cưng và các chiến dịch mùa lễ hội.",
        en: "Explore designs crafted for emotional gifting, pet lovers, and peak seasonal campaigns."
      },
      caseEyebrow: { vi: "DEEP-DIVE BREAKDOWN", en: "DEEP-DIVE BREAKDOWN" },
      caseTitle: { vi: "Featured Case Studies", en: "Featured Case Studies" },
      caseSubtitle: {
        vi: "Phân tích chuyên sâu tư duy hệ thống Clipart, kỹ thuật hiệu ứng 3D Inflated và chuẩn hóa khuôn cắt laser 2 lớp.",
        en: "Deep-dive breakdowns of modular clipart architecture, 3D inflated workflows, and laser-cut production prep."
      },
      readCaseBtn: { vi: "Đọc Full Case Study", en: "Read Full Case Study" },
      processEyebrow: { vi: "POD WORKFLOW", en: "POD WORKFLOW" },
      processTitle: {
        vi: "Quy Trình Từ Trend Đến Best-Seller",
        en: "How I Work — From Trend to Print-Ready Best-Seller"
      },
      skillsEyebrow: { vi: "SKILLS & TOOLKIT", en: "SKILLS & TOOLKIT" },
      skillsTitle: { vi: "Kỹ Năng, Phần Mềm & Chuyên Môn POD", en: "Skills, Tools & POD Expertise" },
      aboutEyebrow: { vi: "ABOUT & EXPERIENCE", en: "ABOUT & EXPERIENCE" },
      aboutTitle: { vi: "Giới Thiệu & Kinh Nghiệm", en: "About Me & Experience" },
      expTitle: { vi: "Kinh Nghiệm Làm Việc", en: "Experience" },
      contactTitle: {
        vi: "Cùng Tạo Nên Mẫu Best-Seller Tiếp Theo.",
        en: "Let's Create Your Next Best-Seller."
      },
      contactSubtitle: {
        vi: "Sẵn sàng trao đổi về vị trí POD Designer, Art Lead hoặc hợp tác dự án thiết kế quà tặng cá nhân hóa.",
        en: "Open to Senior POD Designer roles, Art Lead opportunities, and freelance personalized gift collections."
      }
    },
    modal: {
      beforeLabel: { vi: "2D Print-Ready Artwork", en: "2D Print-Ready Artwork" },
      afterLabel: { vi: "Final Lifestyle Mockup", en: "Final Lifestyle Mockup" },
      dragHint: { vi: "Kéo thanh trượt để so sánh File In & Mockup", en: "Drag slider to compare Artwork vs. Mockup" },
      conceptLabel: { vi: "Concept & Insight", en: "Concept & Insight" },
      customLabel: { vi: "Tùy Chọn Cá Nhân Hóa", en: "Customization Options" },
      specsLabel: { vi: "Thông Số File In (Prepress)", en: "Print Specs (DPI / Cutline)" },
      inspectBtn: { vi: "Xem Artwork vs Mockup", en: "Compare Artwork vs Mockup" },
      challengeLabel: { vi: "Bài toán", en: "Challenge" },
      solutionLabel: { vi: "Giải pháp", en: "Solution" },
      impactLabel: { vi: "Kết quả", en: "Impact" }
    },
    form: {
      nameLabel: { vi: "Họ và tên", en: "Your Name" },
      namePh: { vi: "Tên của bạn", en: "Jane Doe" },
      emailLabel: { vi: "Email liên hệ", en: "Email Address" },
      emailPh: { vi: "ban@congty.com", en: "you@company.com" },
      msgLabel: {
        vi: "Nội dung dự án hoặc vị trí tuyển dụng",
        en: "Project Details or Role Inquiry"
      },
      msgPh: {
        vi: "Chia sẻ về dòng sản phẩm POD, mục tiêu chiến dịch hoặc vị trí bạn đang tuyển...",
        en: "Tell me about your POD product lines, campaign timeline, or open role..."
      },
      submitBtn: { vi: "Gửi tin nhắn →", en: "Send Message →" },
      sendingBtn: { vi: "Đang gửi...", en: "Sending..." },
      copyBtn: { vi: "Sao chép", en: "Copy" },
      copiedToast: { vi: "Đã sao chép email", en: "Email copied to clipboard" },
      validationErr: {
        vi: "Vui lòng điền đầy đủ họ tên, email hợp lệ và nội dung trao đổi.",
        en: "Please enter your name, a valid email address, and your message."
      },
      demoOk: {
        vi: "Đã nhận tin nhắn (chế độ xem thử). Gắn link Formspree trong js/portfolio-data.js để nhận mail thật.",
        en: "Message received (demo preview). Add a free Formspree URL in js/portfolio-data.js for live delivery."
      },
      liveOk: {
        vi: "Cảm ơn bạn! Tin nhắn đã được gửi — mình sẽ phản hồi trong vòng 12 giờ.",
        en: "Thanks! Your message has been sent — I'll reply within 12 hours."
      }
    },
    footerDisclaimer: {
      vi: "© 2026 Phạm Ngọc Quỳnh. Một số thiết kế thương mại được thực hiện trong quá trình làm việc chuyên môn và chỉ trưng bày cho mục đích giới thiệu năng lực cá nhân. Bản quyền thương hiệu thuộc về chủ sở hữu tương ứng.",
      en: "© 2026 Pham Ngoc Quynh. Selected commercial works were designed during professional roles and are showcased strictly for portfolio presentation. All brand trademarks belong to their respective owners."
    }
  },

  // 1. HERO SECTION & METRICS
  hero: {
    availability: {
      vi: "Sẵn sàng cho cơ hội Full-time & Dự án POD Freelance",
      en: "Available for Full-time & Freelance POD Projects"
    },
    headline: {
      vi: "Thiết Kế Sản Phẩm POD Cá Nhân Hóa — Chuẩn Gu, Dễ Chuyển Đổi.",
      en: "Designing High-Converting Personalized POD Products."
    },
    subheadline: {
      vi: "Tôi là Quỳnh, Personalized POD Designer chuyên xây dựng hệ thống clipart cá nhân hóa, thiết kế artwork chuẩn in ấn và dựng mockup thu hút chuyển đổi cho thị trường quà tặng US/EU trên đa dạng sản phẩm: Ly cốc, Ornament, Đồ trang trí & Thời trang.",
      en: "I'm Quynh, a Personalized POD Designer specializing in scalable clipart systems, print-ready illustrations, and scroll-stopping mockups for US/EU gifting brands across Drinkware, Ornaments, Home Decor, and Apparel."
    },
    tags: [
      { vi: "Hệ thống Clipart", en: "Personalized Clipart" },
      { vi: "Hiệu ứng 3D Inflated", en: "3D Inflated Effect" },
      { vi: "Ornament 2 Lớp", en: "2-Layer Ornaments" },
      { vi: "Áo DTG & AOP", en: "Apparel & AOP" },
      { vi: "Ứng dụng AI", en: "AI-Assisted Workflow" }
    ],
    primaryCta: { vi: "Xem Dự Án Nổi Bật ↓", en: "Explore Portfolio ↓" },
    secondaryCta: { vi: "Tải CV (PDF)", en: "Download Resume (PDF)" },
    collage: {
      mugImg: "assets/images/mug-3d-inflated.jpg",
      mugBadge: { vi: "3D Inflated Mug", en: "3D Inflated Mug" },
      ornamentImg: "assets/images/ornament-2layer.jpg",
      ornamentBadge: { vi: "2-Layer Wood/Acrylic", en: "2-Layer Ornament" },
      clipartImg: "assets/images/clipart-system.jpg",
      clipartTitle: { vi: "Pet & Owner Clipart System", en: "Pet & Owner Clipart Layer Preview" },
      clipartLayers: ["Hair", "Breed", "Outfit", "Teeinblue Ready"]
    },
    metrics: [
      {
        value: "4+",
        unit: { vi: "Năm", en: "Years" },
        label: { vi: "Kinh nghiệm thiết kế POD Cá nhân hóa", en: "In E-commerce & Personalized POD" }
      },
      {
        value: "300+",
        unit: { vi: "Mẫu thiết kế", en: "Designs" },
        label: { vi: "Đã lên kệ & chạy chiến dịch thực tế", en: "Launched across global stores" }
      },
      {
        value: "40+",
        unit: { vi: "Bộ Clipart", en: "Systems" },
        label: { vi: "Tách lớp chuẩn Teeinblue / Customily", en: "Customizer clipart sets built" }
      },
      {
        value: "15+",
        unit: { vi: "Dòng sản phẩm", en: "Product Lines" },
        label: { vi: "Từ Ly, Ornament đến Áo & Decor US/EU", en: "Mugs, Ornaments, Apparel & Decor" }
      }
    ]
  },

  // 2. SELECTED WORKS (FILTERABLE GALLERY + BEFORE/AFTER MODAL)
  filters: [
    { id: "all", vi: "Tất cả", en: "All Works" },
    { id: "clipart", vi: "Clipart & Cá nhân hóa", en: "Clipart & Customizer" },
    { id: "drinkware", vi: "Ly cốc & Hiệu ứng 3D", en: "Drinkware & 3D Effect" },
    { id: "ornaments", vi: "Ornament & Decor", en: "Ornaments & Home Decor" },
    { id: "apparel", vi: "Thời trang & AOP", en: "Apparel & AOP" },
    { id: "memorial", vi: "Mùa lễ & Kỷ niệm", en: "Seasonal & Memorial" }
  ],

  works: [
    {
      id: "mug-3d",
      category: "drinkware",
      tag: { vi: "Drinkware · 3D Inflated", en: "Drinkware · 3D Inflated" },
      title: {
        vi: "Ly Sứ Hiệu Ứng 3D Inflated — Chủ Đề Gia Đình & Bạn Thân",
        en: "3D Inflated Effect Ceramic Mug — Family & Besties"
      },
      summary: {
        vi: "Thiết kế typography nổi khối giả lập 3D kết hợp đổ bóng nhân vật sắc nét, tối ưu tỷ lệ click.",
        en: "Faux-3D puffy typography and glossy character shading optimized for high-CTR gift ads."
      },
      mockupImage: "assets/images/mug-3d-inflated.jpg",
      artworkImage: "assets/images/p2-sub2.jpg",
      role: { vi: "Lead POD Designer", en: "Lead POD Designer" },
      product: { vi: "Ceramic Mug 11oz / 15oz", en: "Ceramic Mug 11oz / 15oz" },
      niche: { vi: "Besties · Gia đình · Mother's Day", en: "Besties · Family · Mother's Day" },
      concept: {
        vi: "Tạo hiệu ứng phồng 3D thị giác ngay trên bề mặt in Sublimation 2D phẳng, giúp mẫu ly nổi bật vượt trội trên newsfeed quảng cáo Facebook/Instagram thị trường Mỹ.",
        en: "Engineered tactile faux-3D puffy highlights and soft ambient occlusion on flat 2D sublimation wrap prints to stop the scroll on competitive US social ad feeds."
      },
      customizations: [
        "2–5 Besties / Family members",
        "Hairstyles & Skin Tones",
        "Custom Names & Quote",
        "11oz / 15oz Mug Wrap"
      ],
      printSpecs: "300 DPI · RGB Sublimation Profile · 2475×1155px Full Wrap · Safe Margin 12mm"
    },
    {
      id: "clipart-pets",
      category: "clipart",
      tag: { vi: "Clipart System · Customizer", en: "Clipart System · Customizer" },
      title: {
        vi: "Hệ Thống Clipart Chó Mèo & Chủ Nhân Đa Biến Thể",
        en: "Dog & Cat Breeds Modular Clipart Library"
      },
      summary: {
        vi: "Hơn 50+ giống thú cưng và tùy chọn ngoại hình tách lớp chuẩn, hiển thị mượt trên app customize.",
        en: "Over 50+ custom dog/cat breeds and owner traits layered for seamless Teeinblue/Customily live preview."
      },
      mockupImage: "assets/images/clipart-system.jpg",
      artworkImage: "assets/images/p2-main.jpg",
      role: { vi: "Clipart System Designer", en: "Clipart System Designer" },
      product: { vi: "Multi-SKU (Mug, Shirt, Ornament)", en: "Multi-SKU (Mug, Shirt, Ornament)" },
      niche: { vi: "Pet Lovers · Dog & Cat Moms", en: "Pet Lovers · Dog & Cat Moms" },
      concept: {
        vi: "Chuẩn hóa toàn bộ hệ lưới điểm neo (anchor grid) để khách chọn từ 1 đến 4 bé thú cưng cùng kiểu tóc, màu da và trang phục mà bố cục luôn cân đối, không đè hình.",
        en: "Standardized an anchor-point coordinate grid so shoppers can combine 1–4 pet breeds with hairstyles, skin tones, and outfits without overlapping or breaking composition."
      },
      customizations: [
        "50+ Dog & Cat Breeds",
        "24 Hairstyles & 6 Skin Tones",
        "Seasonal Outfits & Props",
        "Teeinblue / Customily PNGs"
      ],
      printSpecs: "300 DPI Transparent PNGs · Unified 2000×2000px Canvas Anchor · Clean Alpha Edges"
    },
    {
      id: "ornament-2layer",
      category: "ornaments",
      tag: { vi: "2-Layer Wood & Acrylic", en: "2-Layer Wood & Acrylic" },
      title: {
        vi: "Bộ Ornament Giáng Sinh 2 Lớp Gỗ & Acrylic",
        en: "2-Layer Wood & Acrylic Christmas Ornaments"
      },
      summary: {
        vi: "Thiết kế phân tách 2 lớp cắt laser chuẩn khuôn, tạo chiều sâu thực tế cho dòng quà tặng Q4.",
        en: "Precision laser-cut layering with balanced depth, cutlines, and festive holiday storytelling."
      },
      mockupImage: "assets/images/ornament-2layer.jpg",
      artworkImage: "assets/images/p3-main.jpg",
      role: { vi: "Product & Prepress Designer", en: "Product & Prepress Designer" },
      product: { vi: "2-Layer Wood/Acrylic Ornament 4\"", en: "2-Layer Wood/Acrylic Ornament 4\"" },
      niche: { vi: "Q4 Christmas · Family & Pets", en: "Q4 Christmas · Family & Pets" },
      concept: {
        vi: "Phân tách rành mạch lớp nền gỗ ấm áp và lớp nhân vật nổi phía trước, tính toán chính xác điểm dán tiếp xúc và trọng tâm lỗ treo để không bị nghiêng khi treo cây thông.",
        en: "Separated warm wood backdrop and raised foreground characters with carefully calculated glue contact zones and center-of-gravity hanging holes."
      },
      customizations: [
        "Family & Pet Silhouettes",
        "Year & Family Name",
        "Background Wood / Acrylic",
        "Custom Gift Box Tag"
      ],
      printSpecs: "300 DPI CMYK + Vector Cutline (0.25pt Magenta) · 3mm Bleed · 4mm Hanging Hole"
    },
    {
      id: "apparel-pet-aop",
      category: "apparel",
      tag: { vi: "Apparel · DTG & AOP", en: "Apparel · DTG & AOP" },
      title: {
        vi: "Thời Trang Thú Cưng DTG & Áo Hawaiian In Tràn (AOP)",
        en: "Custom Pet Portrait Apparel & Hawaiian AOP"
      },
      summary: {
        vi: "Từ áo sweatshirt 'Dog Mom', mũ lưỡi trai đến pattern in tràn mặt thú cưng liền mạch.",
        en: "Playful DTG sweatshirts, washed dad hats, and seamless all-over-print pet face patterns."
      },
      mockupImage: "assets/images/apparel-pet-aop.jpg",
      artworkImage: "assets/images/p1-main.jpg",
      role: { vi: "Apparel POD Designer", en: "Apparel POD Designer" },
      product: { vi: "Sweatshirt DTG & Hawaiian AOP", en: "Sweatshirt DTG & Hawaiian AOP" },
      niche: { vi: "Dog Mom · Summer Pet Gifts", en: "Dog Mom · Summer Pet Gifts" },
      concept: {
        vi: "Kết hợp phong cách giả thêu vintage trên áo sweatshirt ấm cúng cùng hệ thống pattern in tràn (All-Over Print) lặp liền mạch không lộ đường nối trên áo sơ mi Hawaiian mùa hè.",
        en: "Paired cozy faux-embroidery vintage sweatshirts with seamless repeat All-Over Print (AOP) tropical pet-face patterns engineered for summer gifting spikes."
      },
      customizations: [
        "1–3 Custom Pet Portraits",
        "Faux-Embroidery Sleeve Names",
        "Seamless AOP Tile System",
        "Light & Dark Blank Variants"
      ],
      printSpecs: "DTG 4500×5400px 300 DPI · AOP 150–300 DPI Full Panel Template · Zero Semi-Transparent Halos"
    },
    {
      id: "suncatcher-memorial",
      category: "memorial",
      tag: { vi: "Memorial · Stained Glass", en: "Memorial · Stained Glass" },
      title: {
        vi: "Suncatcher & Quà Tưởng Niệm Thú Cưng / Gia Đình",
        en: "Pet Loss & Family Memorial Suncatchers"
      },
      summary: {
        vi: "Phong cách kính màu & màu nước ấm áp, truyền tải cảm xúc nhẹ nhàng cho dòng quà lưu niệm.",
        en: "Warm stained-glass & watercolor aesthetics crafted for high-empathy remembrance keepsakes."
      },
      mockupImage: "assets/images/suncatcher-memorial.jpg",
      artworkImage: "assets/images/p2-sub1.jpg",
      role: { vi: "Illustration & Product Designer", en: "Illustration & Product Designer" },
      product: { vi: "Acrylic & Wood Window Suncatcher", en: "Acrylic & Wood Window Suncatcher" },
      niche: { vi: "Pet Loss · Sympathy · Memorial", en: "Pet Loss · Sympathy · Memorial" },
      concept: {
        vi: "Ứng dụng ánh sáng xuyên thấu của kính màu (stained-glass) kết hợp bảng màu hoàng hôn dịu nhẹ, chạm đúng cảm xúc trân trọng kỷ niệm của khách hàng khi tìm quà tưởng niệm.",
        en: "Crafted luminous stained-glass color palettes and gentle rainbow-bridge watercolor art designed for translucent acrylic window suncatchers."
      },
      customizations: [
        "Pet Breed & Angel Wings",
        "Memorial Name & Years",
        "Stained-Glass Backdrop Style",
        "6\" / 8\" Round Die-Cut"
      ],
      printSpecs: "300 DPI Translucent White-Underbase Map · Laser Cut Path · Double-Sided Alignment"
    },
    {
      id: "doormat-pet",
      category: "ornaments",
      tag: { vi: "Home Decor · Coir Print", en: "Home Decor · Coir Print" },
      title: {
        vi: "Thảm Chùi Chân & Kẹp Kính Xe Hơi Chủ Đề Thú Cưng",
        en: "Personalized Pet Lover Doormats & Car Visor Clips"
      },
      summary: {
        vi: "Tối ưu độ tương phản cho chất liệu xơ dừa và bố cục gọn sắc nét trên phụ kiện cắt khuôn nhỏ.",
        en: "High-contrast graphic adaptations engineered for coir texture printing and compact acrylic die-cuts."
      },
      mockupImage: "assets/images/doormat-pet.jpg",
      artworkImage: "assets/images/p3-sub1.jpg",
      role: { vi: "POD Graphic Designer", en: "POD Graphic Designer" },
      product: { vi: "Coir Doormat & Car Visor Clip", en: "Coir Doormat & Car Visor Clip" },
      niche: { vi: "Housewarming · Pet Owners", en: "Housewarming · Pet Owners" },
      concept: {
        vi: "Vì bề mặt thảm xơ dừa thô dễ nuốt chi tiết nhỏ, toàn bộ nét vẽ và typography được tinh chỉnh độ dày nét (stroke weight) và tương phản mạnh để in sắc nét ngoài thực tế.",
        en: "Engineered bold high-contrast ink weights and simplified silhouettes specifically for textured coir fibers so text and pet portraits stay crisp after UV printing."
      },
      customizations: [
        "Up to 5 Peeking Pets",
        "Custom Welcome Quote",
        "18×30\" / 24×36\" Doormat Sizes",
        "Matching Car Visor Clip SKU"
      ],
      printSpecs: "200–300 DPI High-Contrast Black & Warm Ink · Min Line Weight 4pt for Coir Fibers"
    }
  ],

  // 3. FEATURED CASE STUDIES (DEEP-DIVE + INTERACTIVE CLIPART WIDGET)
  caseStudies: [
    {
      num: "01",
      hasCustomizer: true,
      niche: { vi: "Pet Lovers (Dog & Cat Moms) · Pawsionate Style", en: "Pet Lovers (Dog & Cat Moms) · Pawsionate Style" },
      title: {
        vi: "Xây Dựng Hệ Thống Clipart Thú Cưng & Chủ Nhân Cho Đa Dòng Sản Phẩm",
        en: "Building a Modular Pet & Owner Clipart System for Multi-SKU Scaling"
      },
      image: "assets/images/clipart-system.jpg",
      overview: {
        role: { vi: "Lead Clipart & System Designer", en: "Lead Clipart & System Designer" },
        timeline: { vi: "3 Tuần / Bộ sưu tập", en: "3 Weeks / Collection" },
        tools: "Photoshop · Illustrator · AI Prompt Style · Teeinblue",
        products: "Mugs · T-Shirts · Doormats · Ornaments"
      },
      challenge: {
        vi: "Khách hàng nuôi thú cưng muốn món quà giống hệt ngoại hình bản thân và giống chó/mèo của họ, đồng thời bố cục phải cân đối dù chọn từ 1 đến 4 bé thú cưng.",
        en: "Pet owners want gifts that look unmistakably like their specific breed and appearance—without breaking the layout when selecting 1 to 4 pets."
      },
      solution: {
        vi: "Thiết kế hệ lưới điểm neo (anchor grid) đồng bộ cho 50+ giống chó/mèo, kiểu tóc, màu da và trang phục theo mùa; xuất file PNG tách lớp sạch cho app live-preview.",
        en: "Designed a modular anchor-point grid covering 50+ dog/cat breeds, hairstyles, skin tones, and seasonal outfits with clean transparent PNG layers for instant live-preview rendering."
      },
      impact: {
        vi: "Nhân bản mượt mà sang Ly, Áo, Thảm và Ornament, giúp rút ngắn 60% thời gian ra mắt mẫu mới cho các chiến dịch mùa lễ.",
        en: "Scaled seamlessly across Mugs, T-shirts, Doormats, and Ornaments, cutting new-product launch time by 60%."
      },
      breakdown: {
        vi: "Mỗi thành phần (Body Base → Outfit → Hair Back/Front → Pet Slot 1–4) được khóa cố định trên cùng khung 2000×2000px để khi khách chuyển đổi tùy chọn trên Teeinblue/Customily, hình ảnh khớp chính xác từng pixel.",
        en: "Every trait layer (Base Body → Outfit → Hair Back/Front → Pet Slots 1–4) is locked to an identical 2000×2000px anchor canvas so Teeinblue/Customily live previews snap pixel-perfectly."
      },
      multiSku: [
        { sku: "Ceramic Mug 11oz", note: { vi: "Bố cục wrap 2 mặt đối xứng", en: "Dual-side wrap layout" } },
        { sku: "2-Layer Ornament", note: { vi: "Tự động tạo viền trắng & cutline", en: "Auto offset cutline" } },
        { sku: "DTG Sweatshirt", note: { vi: "Tối ưu độ tương phản cho phôi tối/sáng", en: "Light/dark blank balance" } },
        { sku: "Coir Doormat", note: { vi: "Chuyển sang phiên bản nét đậm high-contrast", en: "Bold high-contrast ink pass" } }
      ]
    },
    {
      num: "02",
      hasCustomizer: false,
      niche: { vi: "Family, Couple & Besties · Wrappiness Style", en: "Family, Couple & Besties · Wrappiness Style" },
      title: {
        vi: "Bộ Sưu Tập Ly Hiệu Ứng 3D Inflated — Tạo Cảm Giác Nổi Khối Trên Bề Mặt In 2D",
        en: "3D Inflated Effect Drinkware — Turning 2D Prints into Tactile Best-Sellers"
      },
      image: "assets/images/mug-3d-inflated.jpg",
      overview: {
        role: { vi: "Senior POD Visual Designer", en: "Senior POD Visual Designer" },
        timeline: { vi: "2 Tuần / Đợt mở bán", en: "2 Weeks / Drop" },
        tools: "Photoshop · Blender · Gemini/ChatGPT Prompt Style",
        products: "Ceramic Mugs · Tumblers · Phone Cases"
      },
      challenge: {
        vi: "Các mẫu in ly 2D phẳng truyền thống dễ gây bão hòa thị giác (ad fatigue) khi chạy quảng cáo quà tặng tại thị trường Mỹ.",
        en: "Standard flat mug prints face high ad fatigue in the crowded US gifting market."
      },
      solution: {
        vi: "Xây dựng quy trình xử lý hiệu ứng phồng 3D (kết hợp Prompt Style Custom tạo khối nền với hậu kỳ ánh sáng, highlight và đổ bóng thủ công trên Photoshop & Blender) đi kèm mockup studio chân thực.",
        en: "Developed a signature 3D inflated shading workflow (combining Custom Style Prompts with manual Photoshop specular highlights, soft drop shadows, and Blender lighting) paired with realistic studio mockups."
      },
      impact: {
        vi: "Tạo hiệu ứng 'dừng lướt' nổi bật trên mạng xã hội, tăng mạnh CTR quảng cáo và trở thành hướng thiết kế chủ lực cho mùa Mother's Day & Q4.",
        en: "Achieved strong visual thumb-stop on social feeds and became a top-performing visual direction for Mother's Day & Q4 campaigns."
      },
      breakdown: {
        vi: "Kết hợp 3 lớp chiều sâu: (1) Base puffy shading ấm áp, (2) Specular highlight bo tròn tạo độ bóng sứ, và (3) Ambient shadow mềm ôm sát chữ & nhân vật — đảm bảo in lên ly sứ thật vẫn giữ nguyên ảo giác nổi khối.",
        en: "Layered 3 depth passes: (1) soft volumetric base shading, (2) rounded specular highlights, and (3) tight contact shadows so the printed 2D ceramic surface preserves convincing 3D depth."
      },
      multiSku: [
        { sku: "11oz / 15oz Mug", note: { vi: "In wrap tràn 3D nổi khối", en: "Full 3D wrap print" } },
        { sku: "20oz Tumbler", note: { vi: "Kéo dài họa tiết liền mạch 360°", en: "Seamless 360° wrap" } },
        { sku: "Acrylic Ornament", note: { vi: "Hiệu ứng bóng nổi trong suốt", en: "Glossy depth cut" } },
        { sku: "Ad Creatives", note: { vi: "Mockup góc nghiêng ánh nắng sớm", en: "Sunlit angled mockups" } }
      ]
    },
    {
      num: "03",
      hasCustomizer: false,
      niche: { vi: "Q4 Holiday Gifting · Wrappiness & Pawsionate", en: "Q4 Holiday Gifting · Wrappiness & Pawsionate" },
      title: {
        vi: "Bộ Sưu Tập Ornament 2 Lớp Gỗ & Acrylic Cho Mùa Lễ Q4",
        en: "Q4 Holiday 2-Layer Wood & Acrylic Ornament Collection"
      },
      image: "assets/images/ornament-2layer.jpg",
      overview: {
        role: { vi: "POD Product & Prepress Designer", en: "POD Product & Prepress Designer" },
        timeline: { vi: "4 Tuần (Chiến dịch Q4)", en: "4 Weeks (Q4 Campaign)" },
        tools: "Illustrator · Photoshop · Blender · Laser Cut Specs",
        products: "2-Layer Wood/Acrylic Ornaments · Suncatchers"
      },
      challenge: {
        vi: "Ornament nhiều lớp đòi hỏi vừa giàu cảm xúc câu chuyện, vừa tuyệt đối chuẩn kỹ thuật xưởng (vùng tràn lề, đường cắt laser, diện tích dán khớp 2 lớp và điểm treo cân bằng).",
        en: "Multi-layered ornaments require both emotional storytelling and strict production accuracy (bleed, cutlines, gluing overlap, and hanging hole balance)."
      },
      solution: {
        vi: "Thiết kế trọn bộ sưu tập Giáng sinh có chiều sâu tiền cảnh/hậu cảnh rõ nét, xuất đường vector cutline chuẩn xác bằng Illustrator và dựng mockup treo cây thông ấm áp.",
        en: "Crafted a cohesive holiday collection balancing foreground/background depth, clean Illustrator vector cut paths, and warm Christmas tree lifestyle mockups."
      },
      impact: {
        vi: "Hoàn thiện 35+ SKU chuẩn in ấn, hạn chế tối đa lỗi kỹ thuật cắt khuôn từ xưởng trong giai đoạn cao điểm Q4.",
        en: "Delivered 35+ print-ready SKUs with zero factory die-cut rejections during peak Q4 fulfillment."
      },
      breakdown: {
        vi: "Mỗi file bàn giao tách sẵn 3 layer chuẩn xưởng: Layer 1 (Back Wood Print + Bleed), Layer 2 (Front Raised Acrylic/Wood + White Underbase), và Vector Cutline (0.25pt Spot Magenta không góc nhọn dễ gãy).",
        en: "Every production pack separates 3 factory-ready layers: Layer 1 (Back Wood + Bleed), Layer 2 (Front Raised Piece + White Underbase), and Vector Cutline (0.25pt Spot Magenta with stress-free curves)."
      },
      multiSku: [
        { sku: "2-Layer Wood", note: { vi: "Chất liệu gỗ plywood cắt laser ấm áp", en: "Warm laser-cut plywood" } },
        { sku: "Wood + Acrylic", note: { vi: "Lớp trước mica bóng nổi bật nhân vật", en: "Gloss acrylic top layer" } },
        { sku: "Window Suncatcher", note: { vi: "Chuyển sang nền kính màu xuyên sáng", en: "Stained-glass translucent" } },
        { sku: "Car Visor Clip", note: { vi: "Thu gọn tỉ lệ 3.5 inch gọn sắc nét", en: "Compact 3.5\" clip ratio" } }
      ]
    }
  ],

  // 4. POD WORKFLOW (5 STEPS)
  workflow: [
    {
      num: "01",
      title: { vi: "Nghiên cứu Trend & Insight", en: "Niche & Trend Research" },
      desc: {
        vi: "Phân tích xu hướng quà tặng US/EU, thông điệp chạm cảm xúc và thời điểm mùa vụ (Q4, Mother's Day, Pet Lovers).",
        en: "Analyze US/EU gifting trends, winning quotes, seasonal spikes, and customer emotional triggers."
      }
    },
    {
      num: "02",
      title: { vi: "Lên Concept & Phác thảo AI", en: "Concept & AI Ideation" },
      desc: {
        vi: "Thử nghiệm nhanh bố cục, bảng màu và phong cách bằng phác thảo kết hợp ChatGPT, Gemini & Prompt Style Custom.",
        en: "Rapidly explore art directions, palettes, and compositions using sketching paired with ChatGPT, Gemini & Custom Style Prompts."
      }
    },
    {
      num: "03",
      title: { vi: "Hoàn thiện Artwork & Tách lớp", en: "Illustration & Layering" },
      desc: {
        vi: "Vẽ/hậu kỳ sắc nét trên Photoshop, Illustrator & Blender; tách lớp Clipart sạch chuẩn hệ thống cá nhân hóa.",
        en: "Refine details in Photoshop, Illustrator & Blender, fix artifacts, and organize clean modular layers for personalization apps."
      }
    },
    {
      num: "04",
      title: { vi: "Chuẩn hóa File In & Scale SKU", en: "Print-Ready & Multi-SKU" },
      desc: {
        vi: "Xuất file đúng chuẩn xưởng (300 DPI, bleed, đường cắt laser, color profile) và nhân bản sang nhiều dòng sản phẩm.",
        en: "Prepare factory-ready files (300 DPI, bleed, laser cutlines, color profiles) and adapt layouts across multiple product lines."
      }
    },
    {
      num: "05",
      title: { vi: "Dựng Mockup Tối Ưu Chuyển Đổi", en: "Conversion Mockup Staging" },
      desc: {
        vi: "Tái hiện ánh sáng, chất liệu thực tế và bối cảnh lifestyle chân thực giúp tăng CTR quảng cáo và độ tin cậy khi mua.",
        en: "Stage realistic lighting, material textures, and lifestyle scenes designed to maximize CTR and shopper trust."
      }
    }
  ],

  // 5. SKILLS, TOOLS & POD EXPERTISE (3 BENTO COLUMNS — COMBINING USER'S REAL 2D/3D/AI STACK + WIREFRAME POD SKILLS)
  skillsColumns: [
    {
      badge: { vi: "CHUYÊN MÔN POD", en: "POD TECHNICAL SKILLS" },
      title: { vi: "Thiết Kế & Chuẩn File In POD", en: "Core POD Capabilities" },
      accent: "#E85D4A",
      items: [
        {
          name: { vi: "Hệ thống Clipart Cá nhân hóa", en: "Personalized Clipart Systems" },
          detail: { vi: "Tách lớp điểm neo chuẩn Teeinblue / Customily", en: "Anchor-locked modular layers for Teeinblue / Customily" }
        },
        {
          name: { vi: "Hiệu ứng 3D Inflated & Giả thêu", en: "3D Inflated & Faux-Embroidery" },
          detail: { vi: "Tạo chiều sâu nổi khối tối ưu tỷ lệ click (CTR)", en: "Tactile puffy shading engineered for high ad CTR" }
        },
        {
          name: { vi: "Khuôn cắt Laser 2 lớp Gỗ / Acrylic", en: "2-Layer Wood/Acrylic Cutlines" },
          detail: { vi: "Chuẩn bleed, cutline 0.25pt & độ cân bằng lỗ treo", en: "Factory-ready bleed, vector cut paths & hanging balance" }
        },
        {
          name: { vi: "Pattern In Tràn (AOP) & DTG", en: "All-Over Print (AOP) & DTG" },
          detail: { vi: "Họa tiết lặp liền mạch & xử lý in sắc nét trên vải", en: "Seamless repeat tiles & crisp dark/light blank specs" }
        },
        {
          name: { vi: "Dựng Mockup Tối Ưu Bán Hàng", en: "Conversion Mockup Staging" },
          detail: { vi: "Bối cảnh lifestyle chân thực cho Etsy, Shopify & Ads", en: "Realistic sunlit scenes for Etsy, Shopify & paid social" }
        }
      ]
    },
    {
      badge: { vi: "PHẦN MỀM & AI STACK", en: "DESIGN & AI WORKFLOW" },
      title: { vi: "2D, 3D & Ứng Dụng AI Custom", en: "2D, 3D & Custom AI Stack" },
      accent: "#D97706",
      featured: true,
      software: [
        {
          code: "Ps",
          color: "#0284C7",
          bg: "rgba(2, 132, 199, 0.12)",
          name: "Adobe Photoshop (2D)",
          detail: { vi: "Hậu kỳ 3D Inflated, retouch, tách lớp Clipart & dựng Mockup", en: "3D Inflated shading, retouching, clipart prep & mockups" }
        },
        {
          code: "Ai",
          color: "#EA580C",
          bg: "rgba(234, 88, 12, 0.12)",
          name: "Adobe Illustrator (2D)",
          detail: { vi: "Vector, Typography, Mascot & xuất đường cắt Laser Cutline", en: "Vector art, typography, mascots & laser cutlines" }
        },
        {
          code: "3D",
          color: "#D97706",
          bg: "rgba(217, 119, 6, 0.12)",
          name: "Blender (3D)",
          detail: { vi: "Modeling vật thể 3D, lighting & render Mockup/Key Visual", en: "3D modeling, studio lighting & realistic product renders" }
        }
      ],
      aiBox: {
        title: { vi: "AI Models & Prompt Engineering", en: "AI Models & Prompt Engineering" },
        models: ["ChatGPT", "Codex", "Gemini"],
        points: [
          {
            vi: "Ứng dụng AI vào quy trình thiết kế & nghiên cứu niche POD",
            en: "Integrating AI models into ideation & POD niche research"
          },
          {
            vi: "Tạo Prompt Skill có cấu trúc, tái sử dụng nhanh cho nhiều SKU",
            en: "Building reusable structured Prompt Skills for fast multi-SKU output"
          },
          {
            vi: "Thiết kế Prompt Style Custom giữ đồng nhất style xuyên suốt bộ sưu tập",
            en: "Crafting Custom Style Prompts for consistent collection aesthetics"
          }
        ]
      }
    },
    {
      badge: { vi: "NICHE & SẢN PHẨM", en: "STRONG NICHES & SURFACES" },
      title: { vi: "Thị Trường & Dòng Hàng Thế Mạnh", en: "Niches & Product Lines" },
      accent: "#0D9488",
      niches: [
        { vi: "Chủ đề Thú cưng (Chó & Mèo)", en: "Pet Lovers (Dogs & Cats)" },
        { vi: "Gia đình, Cặp đôi & Bạn thân", en: "Family, Besties & Couples" },
        { vi: "Quà Tưởng niệm (Pet & Family Loss)", en: "Pet & Family Memorial" },
        { vi: "Chiến dịch Q4, Mother's/Father's Day", en: "Q4, Mother's/Father's Day & Valentine" }
      ],
      surfaces: [
        "3D Inflated Mugs & Tumblers",
        "2-Layer Wood/Acrylic Ornaments",
        "Stained-Glass Suncatchers",
        "DTG Sweatshirts & Hawaiian AOP",
        "Coir Doormats & Car Visor Clips",
        "Canvas Totes & Wall Art Prints"
      ]
    }
  ],

  // 6. ABOUT & EXPERIENCE
  about: {
    greeting: { vi: "Chào bạn, mình là Quỳnh.", en: "Hi, I'm Quynh." },
    bio: {
      vi: "Với hơn 4 năm kinh nghiệm trong ngành Print-on-Demand, mình chuyên chuyển hóa những câu chuyện giàu cảm xúc thành sản phẩm quà tặng cá nhân hóa. Mình luôn kết hợp giữa thẩm mỹ minh họa (2D/3D + AI Workflow) và tư duy chuyển đổi E-commerce — tạo ra các hệ thống thiết kế sạch, dễ scale cho cả quy trình sản xuất xưởng lẫn trải nghiệm mua hàng.",
      en: "With 4+ years in the Print-on-Demand industry, I specialize in turning heartfelt stories into personalized physical products. I love bridging illustration craft (2D/3D + Custom AI Workflows) with e-commerce performance—building clean, scalable design systems that work effortlessly for both factories and online shoppers."
    },
    quote: {
      vi: "“Một thiết kế POD tốt không chỉ đẹp — mà phải khiến người nhận cảm thấy được thấu hiểu ngay khoảnh khắc mở hộp quà.”",
      en: "“Good POD design isn't just pretty—it makes someone feel seen the moment they unbox a gift.”"
    },
    experience: [
      {
        period: { vi: "2023 – Hiện tại", en: "2023 – Present" },
        role: { vi: "Chuyên viên Thiết kế POD Cá Nhân Hóa", en: "Personalized POD Graphic Designer" },
        company: {
          vi: "E-commerce POD Studio (Dòng sản phẩm Wrappiness / Pawsionate)",
          en: "E-commerce POD Studio (Wrappiness & Pawsionate Product Lines)"
        },
        bullets: [
          {
            vi: "Thiết kế các bộ sưu tập quà tặng cá nhân hóa trên Ly cốc, Ornament 2 lớp, Decor và Thời trang cho thị trường US/EU.",
            en: "Designed personalized gift collections across Drinkware, 2-Layer Ornaments, Home Decor, and Apparel for US/EU markets."
          },
          {
            vi: "Xây dựng hệ thống clipart đa biến thể (nhân vật, giống chó/mèo, phụ kiện theo mùa) chuẩn hóa cho công cụ live-preview.",
            en: "Developed modular clipart assets (characters, pet breeds, seasonal props) compatible with live-preview customizers."
          },
          {
            vi: "Triển khai hiệu ứng 3D Inflated, xây dựng Prompt Skill & Prompt Style Custom (ChatGPT, Codex, Gemini) và dựng mockup chân thực cho chiến dịch Ads Q4.",
            en: "Applied 3D inflated effects, built Custom Prompt Skills & Style Systems (ChatGPT, Codex, Gemini), and staged high-CTR mockups for Q4 & holiday ad campaigns."
          }
        ]
      },
      {
        period: { vi: "2021 – 2023", en: "2021 – 2023" },
        role: { vi: "Graphic Designer / Illustrator (POD & Merch)", en: "Graphic Designer / Illustrator (POD & Merch)" },
        company: {
          vi: "Freelance & POD Agency Partners (Etsy · Shopify · Amazon)",
          en: "Freelance & POD Agency Partners (Etsy · Shopify · Amazon)"
        },
        bullets: [
          {
            vi: "Thiết kế T-Shirt graphic, typography vintage, sticker và wall art chuẩn file in 300 DPI cho các shop Etsy & Shopify.",
            en: "Created 300 DPI print-ready graphic tees, vintage typography, stickers, and wall art for Etsy & Shopify sellers."
          },
          {
            vi: "Phát triển bộ mockup flat-lay và 3D Blender giúp tăng độ chuyên nghiệp gian hàng và tỷ lệ chuyển đổi listing.",
            en: "Produced studio flat-lay and 3D Blender mockups to elevate storefront branding and improve listing CTR."
          }
        ]
      }
    ]
  }
};
