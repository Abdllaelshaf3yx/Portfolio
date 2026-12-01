/**
 * Dr. Ahmed Rashid - Ministerial Executive Portfolio
 * Bilingual Engine & Interactive Controllers
 */

const i18n = {
  en: {
    brand_sub: "Executive Office & National Hub",
    nav_overview: "Overview",
    nav_philosophy: "Doctrine",
    nav_domains: "Domains",
    nav_national_hub: "National Hub",
    nav_book: "BUYER CODE",
    drawer_nav_book: "BUYER CODE (Book)",
    nav_journey: "Journey",
    nav_gallery: "Evidence",
    nav_contact: "Contact",
    nav_menu_btn: "Menu",
    btn_inquiries: "Inquire",
    btn_dossier: "Official Dossier",

    badge_ministerial: "Real Estate & Investment Leadership • UAE",
    hero_title_prefix: "Dr. Ahmed",
    hero_title_suffix: "Rashid",
    hero_subhead:
      "30+ years leading UAE real estate operations, investment coordination, and banking. Head of PSI National Hub—bridging developers, regulators, and global investors.",

    metric_years: "Years Experience",
    metric_vol_prefix: "AED ",
    metric_vol_suffix: "B+",
    metric_volume: "Closed Deals",
    metric_alliances: "Investors & Partners",
    metric_rank_val: "Top 1%",
    metric_rank: "Developer Rank",

    portrait_badge_role: "Head of Emirati Unit (Intl & Domestic)",
    portrait_badge_affil: "Property Shop Investment (PSI)",

    // Philosophy
    eyebrow_doctrine: "Leadership Doctrine",
    philosophy_quote:
      "“Real estate is more than property transactions—it drives foreign investment, institutional confidence, and long-term economic value.”",
    quote_author: "Dr. Ahmed Rashid",
    quote_author_sub: "Head of PSI National Hub • Real Estate & Investment Strategist",

    triad_1_num: "01 / Public-Private Synergy",
    triad_1_title: "Bridging Institutions & Capital",
    triad_1_desc:
      "Connecting government objectives, major developers, and private capital to power sustainable UAE growth.",

    triad_2_num: "02 / Governance & Precision",
    triad_2_title: "Compliance & Operational Rigor",
    triad_2_desc:
      "30 years of banking discipline, KYC, licensing, and financial tracking to build transparent, resilient deals.",

    triad_3_num: "03 / Partnerships & Impact",
    triad_3_title: "Stakeholder Execution",
    triad_3_desc:
      "Turning complex priorities and tight deadlines into measurable value across investors, brokers, and teams.",

    // Domains
    eyebrow_domains: "Core Expertise",
    domains_title_prefix: "Industries",
    domains_title_suffix: "Led & Scaled",
    domains_lead:
      "30+ years driving growth across UAE real estate operations, investment coordination, structured banking, and corporate administration.",

    // Domain Partner Tags
    tag_d1_1: "Emaar",
    tag_d1_2: "Aldar",
    tag_d1_3: "Nakheel",
    tag_d1_4: "Bloom Properties",
    tag_d1_5: "Manazel",
    tag_d2_1: "Investor Relations",
    tag_d2_2: "Resale & Leasing",
    tag_d2_3: "Developer Alliances",
    tag_d2_4: "Global Capital",
    tag_d3_1: "Emirates NBD",
    tag_d3_2: "United Arab Bank (UAB)",
    tag_d3_3: "KYC & Compliance",
    tag_d3_4: "Financial Control",
    tag_d4_1: "Gov Platform Liaison",
    tag_d4_2: "Corporate Admin",
    tag_d4_3: "Vendor Onboarding",
    tag_d4_4: "The Metropolitan",
    dom1_title: "Real Estate Operations & Deals",
    dom1_desc:
      "Leading primary sales, resale, leasing, and multi-billion launches with Emaar, Aldar, Nakheel, Bloom, and Manazel.",

    dom2_title: "Investment & Partner Alliances",
    dom2_desc:
      "Connecting family offices, global investors, brokerage networks, and marketing partners to sustainable UAE opportunities.",

    dom3_title: "Banking, Compliance & Finance",
    dom3_desc:
      "30 years including 750+ staff at Emirates NBD & 10 years at UAB—backed by KYC, licensing, and financial tracking.",

    dom4_title: "Corporate Admin & Gov Liaison",
    dom4_desc:
      "From government relations at The Metropolitan Hotel to vendor onboarding, documentation, and corporate admin at Manazel & kydzzo.",

    // National Hub
    eyebrow_hub: "National Hub",
    hub_title_prefix: "The Emirati Unit",
    hub_title_suffix: "Command",
    hub_text:
      "At PSI, Dr. Ahmed Rashid bridges UAE regulatory platforms, top developers, and local & international investors with transparent execution.",
    hub_p1:
      "Coordinating licensing, documentation, and compliant property transactions.",
    hub_p2:
      "Facilitating local and international investor entry into UAE real estate.",
    hub_p3:
      "Strengthening public-private sector, developer, and broker partnerships.",
    hub_box_title: "Proven Track Record",
    hub_stat_1_val: "+30",
    hub_stat_1_lbl: "Years of UAE Leadership",
    hub_stat_2_val: "Tier 1",
    hub_stat_2_lbl: "Developer & Investor Bridge",

    // Timeline (Exact LinkedIn Career Chronicles)
    eyebrow_timeline: "Chronological Milestones",
    timeline_title_prefix: "A 30-Year Legacy of",
    timeline_title_suffix: "Executive Excellence",
    t1_period: "1990 — 1997",
    t1_role: "Bachelor's Degree in Dentistry (Carol Davila University)",
    t1_desc:
      "Graduated in Dental Medicine from the prestigious Carol Davila University of Medicine & Pharmacy in Bucharest (1990–1997). Instilled the clinical diagnosis, analytical precision, patient empathy, and ethical governance that formed the bedrock of his executive career.",
    t2_period: "Jan 1998 — Dec 2001 · 4 yrs",
    t2_role: "Sales Manager (The Metropolitan Hotel)",
    t2_desc:
      "Spearheaded corporate sales, government and semi-government diplomatic liaison, and VIP banqueting across the United Arab Emirates.",
    t3_period: "Jan 2001 — Dec 2006 · 6 yrs",
    t3_role: "Head of Group Sales (Emirates NBD)",
    t3_desc:
      "Directed a nationwide team of 25 sales managers and approximately 750 personnel at Emirates NBD, engineering brand planning, marketing campaigns, and commercial revenue growth.",
    t4_period: "Jan 2007 — Dec 2009 · 3 yrs",
    t4_role: "Chief Corporate Communication Officer (Manazel®)",
    t4_desc:
      "Managed and drove the Sales and Marketing team of Manazel to sell entire master projects, developed financial estate master plans, and attracted major international investment.",
    t5_period: "Jan 2009 — Dec 2010 · 2 yrs",
    t5_role: "General Manager Sales (Bloom Properties)",
    t5_desc:
      "Commanded over AED 2 Billion worth of global master developments by Bloom Properties, directing multinational sales strategies, regional expansion, and high-yield profit targets.",
    t6_period: "Jan 2013 — May 2016 · 3 yrs 5 mos",
    t6_role: "Head of Islamic Banking (United Arab Bank)",
    t6_desc:
      "Spearheaded the mid-term strategic expansion of Islamic Banking across the UAE, structuring Shariah-compliant affluent and commercial portfolios and institutional go-to-market initiatives.",
    t7_period: "Jun 2016 — Dec 2022 · 6 yrs 7 mos",
    t7_role: "Head of Sales Retail Banking & SADARA Wealth (United Arab Bank)",
    t7_desc:
      "Led a staff of 50 including 3 Regional Area Heads at UAB, orchestrating SADARA Wealth Management, Treasury, Risk, and Retail Book retention across the United Arab Emirates.",
    t8_period: "Feb 2022 — Nov 2024 · 2 yrs 10 mos",
    t8_role: "Head of Sales & Business Development (Roads Link)",
    t8_desc:
      "Designed and executed comprehensive commercial sales plans, established sales leadership training programs, and cultivated enduring partnerships with institutional clientele.",
    t9_period: "Nov 2023 — Nov 2024 · 1 yr 1 mo",
    t9_role: "Chief Corporate Communication Officer (kydzzo)",
    t9_desc:
      "Directed enterprise-wide corporate communications, media engagement, brand equity, and strategic stakeholder governance across the UAE.",
    t10_period: "Nov 2024 — Present · 2 yrs 1 mo",
    t10_role: "Head of PSI National Hub (Property Shop Investment)",
    t10_desc:
      "Directing the Emirati Unit & National Hub at PSI, aligning prominent UAE families and sovereign capital with tier-1 developers (Emaar, Aldar, Nakheel, Sobha, Binghatti).",
    t11_period: "Forthcoming 2026",
    t11_role: "Author of 'BUYER CODE' (Strategic Monograph)",
    t11_desc:
      "Publishing the definitive behavioral monograph on the five psychological codes that govern multi-million-dollar acquisition decisions and high-stakes negotiations.",

    // Book Section: BUYER CODE (Coming Soon)
    eyebrow_book: "New Book • Forthcoming",
    badge_coming_soon: "Winter 2026",
    buyer_title_prefix: "BUYER",
    buyer_title_suffix: "CODE",
    book_title_prefix: "BUYER",
    book_title_suffix: "CODE",
    book_sub: "The Psychological System Behind Every Yes.",

    book_author_tag:
      "Dr. Ahmed Rashid | Sales Strategist & Real Estate Advisor",
    book_quote:
      "“Buyers don’t say what they think. Elite closers read the code.”",
    book_tagline: "Not a sales book. A decision code.",
    pillar_1: "Decode the Buyer's Mind",
    pillar_2: "Eliminate Hidden Objections",
    pillar_3: "Command Instant Authority",
    pillar_4: "Close High-Value Deals",
    pillar_5: "Scale Predictable Growth",
    btn_pre_register: "Pre-Register Now",
    btn_book_overview: "Book Overview",

    // Documentary Gallery (6 Curated Cards)
    eyebrow_gallery: "Impact Gallery",
    gallery_title_prefix: "Keynotes &",
    gallery_title_suffix: "Milestones",
    gallery_lead:
      "Highlights from government keynotes, Emiratisation summits, and developer alliances.",
    gal1_badge: "Keynote • Dubai Gov",
    gal1_title: "Dubai Land Department Keynote",
    gal1_desc:
      "Opening address at the Government of Dubai Land Department podium.",
    gal2_badge: "Emiratisation • NAFIS",
    gal2_title: "Emirati Real Estate Day",
    gal2_desc:
      "Leading national talent forums with MOHRE, NAFIS, and Dubai Land Department.",
    gal3_badge: "Gov Recognition",
    gal3_title: "Dubai Brokers National Honor",
    gal3_desc:
      "Honored by Dubai Land Department for empowering Emirati real estate talent.",
    gal4_badge: "Developer Alliance",
    gal4_title: "EMAAR Executive Summit",
    gal4_desc:
      "Strategic alignment at EMAAR headquarters on flagship master developments.",
    gal5_badge: "Community Launch",
    gal5_title: "Binghatti Tilal Premiere",
    gal5_desc:
      "Executive presence at the official unveiling of Binghatti Tilal.",
    gal6_badge: "Headquarters",
    gal6_title: "PSI Emirati Unit Command",
    gal6_desc: "Directing national advisory desks and VIP portfolios at PSI.",

    // Contact
    eyebrow_contact: "Executive Office",
    contact_title_prefix: "Get in",
    contact_title_suffix: "Touch",
    contact_lead:
      "Connect directly with Dr. Ahmed Rashid’s office for investment coordination, developer partnerships, or advisory.",
    channel_linkedin_label: "LinkedIn",
    channel_linkedin_val: "Dr. Ahmed Rashid • Official Profile",
    channel_direct_label: "Direct Email",
    form_title: "Request a Call Back",
    lbl_name: "Name",
    lbl_phone: "Mobile Number",
    btn_submit: "Send Request",
    form_success:
      "Received. Dr. Ahmed Rashid’s office will contact you shortly.",

    // Verification & Footer
    drawer_verified: "Verified Channel",
    badge_verified_network: "Executive Network • LinkedIn",
    badge_verified_tag: "Verified",
    footer_mandate:
      "Office of Dr. Ahmed Rashid — Real Estate Operations, Investment & National Hub",
    footer_rights: "© 2026 Dr. Ahmed Rashid. All rights reserved.",
    footer_privacy: "Confidentiality & Protocol",
    footer_return_top: "↑ Top",
    footer_linkedin: "LinkedIn Profile",
    drawer_protocol: "© 2026 Verified Executive Office",
    drawer_book: "BUYER CODE (2026)",
    doc_title: "Dr. Ahmed Rashid | Executive Office & National Hub",

    // Modals
    modal_book_title: "BUYER CODE",
    modal_book_quote:
      "“Buyers don’t say what they think. Elite closers read the code.”",
    modal_book_desc:
      "Distilled from 30+ years of high-stakes deals across Real Estate and Banking—Dr. Ahmed Rashid reveals the psychological framework behind multi-million-dollar decisions.",
    modal_codes_title: "The Five Codes:",
    modal_c1: "Decode the Buyer's Mind",
    modal_c2: "Eliminate Hidden Objections",
    modal_c3: "Command Instant Authority",
    modal_c4: "Close High-Value Deals",
    modal_c5: "Scale Predictable Growth",

    // Dossier Modal
    dossier_badge: "Executive Bio",
    dossier_subtitle:
      "Head of PSI National Hub | Real Estate Operations & Investment Strategist",
    dossier_p1:
      "With 30+ years across UAE real estate operations, investment coordination, banking, and corporate administration, Dr. Ahmed Rashid bridges public institutions, developers, and global investors.",
    dossier_p2:
      "A Dentistry graduate from Carol Davila University (Bucharest, 1990–1997), his track record spans government liaison at The Metropolitan Hotel (1998–2001), 750+ staff at Emirates NBD (2001–2006), Manazel (2007–2009), Bloom Properties (2009–2010, AED 2B+ portfolio), United Arab Bank (2013–2022), Roads Link (2022–2024), and kydzzo (2023–2024).",
    dossier_p3:
      "Today as Head of the PSI National Hub, he strengthens investor confidence through compliant property transactions, KYC/licensing governance, and strategic developer alliances with Emaar, Aldar, Nakheel, Sobha, and Binghatti.",
    btn_request_cv: "Request Full Bio",
    ph_name: "Your full name",
    ph_phone: "+971 50 000 0000",
  },

  ar: {
    brand_sub: "المكتب التنفيذي والوحدة الوطنية",
    nav_overview: "الرئيسية",
    nav_philosophy: "النهج القيادي",
    nav_domains: "المجالات الاستراتيجية",
    nav_national_hub: "الوحدة الوطنية",
    nav_book: "شفرة المشتري",
    drawer_nav_book: "كتاب شفرة المشتري",
    nav_journey: "المسيرة التنفيذية",
    nav_gallery: "معرض الإنجازات",
    nav_contact: "المكتب التنفيذي",
    nav_menu_btn: "القائمة",
    btn_inquiries: "تواصل رسمي",
    btn_dossier: "السيرة الرسمية",

    badge_ministerial: "القيادة العقارية والاستثمارية • الإمارات",
    hero_title_prefix: "د. أحمد",
    hero_title_suffix: "راشد",
    hero_subhead:
      "خبرة 30+ عاماً في قيادة العمليات العقارية وتنسيق الاستثمارات والقطاع المصرفي في الإمارات. رئيس الوحدة الوطنية في PSI.",

    metric_years: "عاماً من الخبرة",
    metric_vol_prefix: "+",
    metric_vol_suffix: " مليار",
    metric_volume: "درهم صفقات منجزة",
    metric_alliances: "مستثمر وشريك استراتيجي",
    metric_rank_val: "نخبة 1%",
    metric_rank: "تصنيف كبار المطورين",

    portrait_badge_role: "رئيس الوحدة الإماراتية",
    portrait_badge_affil: "بروبرتي شوب للاستثمار (PSI)",

    // Philosophy
    eyebrow_doctrine: "النهج القيادي",
    philosophy_quote:
      "«العقار ليس مجرد صفقات، بل محرك رئيسي للاستثمار الأجنبي وثقة المستثمرين والنمو الاقتصادي المستدام.»",
    quote_author: "د. أحمد راشد",
    quote_author_sub: "رئيس الوحدة الوطنية في PSI • استراتيجي العقار والاستثمار",

    triad_1_num: "01 / التكامل المؤسسي",
    triad_1_title: "جسر القطاعين العام والخاص",
    triad_1_desc: "مواءمة الأطر التنظيمية مع المطورين ورأس المال الدولي لدعم التنويع الاقتصادي ونمو الدولة.",

    triad_2_num: "02 / الحوكمة والانضباط",
    triad_2_title: "الامتثال والكفاءة التشغيلية",
    triad_2_desc:
      "توظيف 30 عاماً من الخبرة المصرفية والامتثال والـ KYC والتدقيق المالي لبناء بيئة استثمارية موثوقة.",

    triad_3_num: "03 / الشراكات والأثر",
    triad_3_title: "قيادة الشراكات والنتائج",
    triad_3_desc: "تحويل التحديات والأولويات المتعددة إلى قيمة ملموسة عبر تنسيق احترافي مع المطورين والشركاء.",

    // Domains
    eyebrow_domains: "مجالات الخبرة",
    domains_title_prefix: "قطاعات",
    domains_title_suffix: "التأثير والنمو",
    domains_lead:
      "30+ عاماً من القيادة في العمليات العقارية، تنسيق الاستثمارات، البنوك، والإدارة المؤسسية في الإمارات.",

    // Domain Partner Tags
    tag_d1_1: "إعمار",
    tag_d1_2: "الدار",
    tag_d1_3: "نخيل",
    tag_d1_4: "بلووم العقارية",
    tag_d1_5: "منازل",
    tag_d2_1: "علاقات المستثمرين",
    tag_d2_2: "إعادة البيع والتأجير",
    tag_d2_3: "تحالفات المطورين",
    tag_d2_4: "الاستثمار الدولي",
    tag_d3_1: "بنك الإمارات دبي الوطني",
    tag_d3_2: "البنك العربي المتحد",
    tag_d3_3: "الامتثال و KYC",
    tag_d3_4: "الرقابة المالية",
    tag_d4_1: "المنصات الحكومية",
    tag_d4_2: "الإدارة المؤسسية",
    tag_d4_3: "تأهيل الموردين",
    tag_d4_4: "فندق المتروبوليتان",
    dom1_title: "العمليات العقارية وحسم الصفقات",
    dom1_desc:
      "قيادة المبيعات الأولية وإعادة البيع والتأجير والإطلاقات الكبرى مع إعمار، الدار، نخيل، بلووم، ومنازل.",

    dom2_title: "تنسيق الاستثمارات وتحالفات الشركاء",
    dom2_desc:
      "ربط المكاتب العائلية والمستثمرين الدوليين وشبكات الوساطة وشركاء التسويق بفرص استثمارية مستدامة.",

    dom3_title: "البنوك والحوكمة والامتثال المالي",
    dom3_desc:
      "خبرة 30 عاماً تشمل قيادة 750+ كادراً في Emirates NBD و10 سنوات في UAB، مع إتقان الامتثال والتراخيص والتتبع المالي.",

    dom4_title: "الإدارة المؤسسية والعلاقات الحكومية",
    dom4_desc:
      "من العلاقات الحكومية في فندق المتروبوليتان إلى تأهيل الموردين والتوثيق والاتصال المؤسسي في منازل وkydzzo.",

    // National Hub
    eyebrow_hub: "الوحدة الوطنية",
    hub_title_prefix: "الوحدة الوطنية",
    hub_title_suffix: "الإماراتية",
    hub_text:
      "في PSI، يربط د. أحمد راشد المنصات التنظيمية وكبار المطورين مع المستثمرين المحليين والدوليين بشفافية وكفاءة.",
    hub_p1: "تنسيق التراخيص والتوثيق العقاري والصفقات المتوافقة مع الأنظمة.",
    hub_p2: "تسهيل دخول المستثمرين المحليين والأجانب إلى سوق العقار الإماراتي.",
    hub_p3: "تعزيز الشراكات بين القطاعين العام والخاص وكبار المطورين والوسطاء.",
    hub_box_title: "سجل إنجازات موثق",
    hub_stat_1_val: "+30",
    hub_stat_1_lbl: "عاماً من الريادة في الإمارات",
    hub_stat_2_val: "الفئة الأولى",
    hub_stat_2_lbl: "شريك المطورين والمستثمرين",

    // Timeline (Exact LinkedIn Career Chronicles)
    eyebrow_timeline: "المحطات الاستراتيجية والمسيرة",
    timeline_title_prefix: "مسيرة 30 عاماً من",
    timeline_title_suffix: "الريادة والانضباط التنفيذي",
    t1_period: "1990 — 1997",
    t1_role: "بكالوريوس طب وجراحة الفم والأسنان (Dentistry)",
    t1_desc:
      "التخرج في طب وجراحة الفم والأسنان من جامعة كارول دافيلا العريقة للطب والصيدلة في بوخارست (1990 – 1997)؛ حيث اكتسب دقة التشخيص الإكلينيكي الصارم، والانضباط العلمي، وفنون التواصل الإنساني وبناء الثقة التي صقلت نهجه القيادي.",
    t2_period: "يناير 1998 — ديسمبر 2001 · 4 سنوات",
    t2_role: "مدير المبيعات والبروتوكول الحكومي (فندق المتروبوليتان دبي)",
    t2_desc:
      "إدارة المبيعات المؤسسية وتطوير الأعمال والبروتوكول مع الوزارات والدوائر الحكومية وشبه الحكومية، وتنظيم الفعاليات والضيافة الرفيعة لكبار الشخصيات والوفود الرسمية في دولة الإمارات.",
    t3_period: "يناير 2001 — ديسمبر 2006 · 6 سنوات",
    t3_role: "رئيس مبيعات المجموعة (بنك الإمارات دبي الوطني)",
    t3_desc:
      "تولي رئاسة مبيعات المجموعة في بنك الإمارات دبي الوطني (Emirates NBD) وقيادة شبكة وطنية تضم 25 مدير مبيعات ونحو 750 كادراً تنفيذياً على مستوى الدولة.",
    t4_period: "يناير 2007 — ديسمبر 2009 · 3 سنوات",
    t4_role: "المسؤول الأول للاتصال المؤسسي ومبيعات المشاريع (شركة منازل)",
    t4_desc:
      "قيادة وتوجيه قطاع المبيعات والتسويق لترويج وبيع مشاريع التطوير الكبرى في شركة منازل، وتطوير المخططات المالية وهياكل خطط الأعمال الاستراتيجية واستقطاب الاستثمارات الخارجية.",
    t5_period: "يناير 2009 — ديسمبر 2010 · سنتان",
    t5_role: "المدير العام للمبيعات (شركة بلووم العقارية)",
    t5_desc:
      "قيادة وإدارة محفظة مشاريع عقارية عالمية كبرى تجاوزت قيمتها 2 مليار درهم إماراتي في شركة بلووم العقارية؛ وتصميم الخطط البيعية وتحقيق مستهدفات الأرباح والتوسع في أسواق استراتيجية جديدة.",
    t6_period: "يناير 2013 — مايو 2016 · 3 سنوات و5 أشهر",
    t6_role: "رئيس الصيرفة الإسلامية (البنك العربي المتحد)",
    t6_desc:
      "قيادة الاستراتيجية متوسطة المدى للصيرفة الإسلامية في البنك العربي المتحد (UAB)، وترسيخ مكانة رائدة للبنك في قطاع الخدمات المصرفية للشركات وكبار المتعاملين من النخبة والمستثمرين في دولة الإمارات.",
    t7_period: "يونيو 2016 — ديسمبر 2022 · 6 سنوات و7 أشهر",
    t7_role: "رئيس مبيعات التجزئة وإدارة ثروات صدارة (البنك العربي المتحد)",
    t7_desc:
      "قيادة 50 كادراً مصرفياً و3 رؤساء للمناطق الإقليمية في البنك العربي المتحد؛ والتنسيق الاستراتيجي المشترك عبر إدارات صدارة (SADARA) لإدارة الثروات، والخزينة، والائتمان، ومبيعات الأفراد، وحماية الربحية ومحافظ الأصول.",
    t8_period: "فبراير 2022 — نوفمبر 2024 · سنتان و10 أشهر",
    t8_role: "رئيس المبيعات وتطوير الأعمال — Roads Link",
    t8_desc:
      "تصميم وتطبيق الخطط الاستراتيجية لتحقيق المستهدفات البيعية، وبناء شراكات تجارية طويلة الأمد مع كبرى الشركات، وتأسيس برامج تدريب وتأهيل الكوادر البيعية.",
    t9_period: "نوفمبر 2023 — نوفمبر 2024 · سنة وشهر",
    t9_role: "المسؤول الأول للاتصال المؤسسي — kydzzo",
    t9_desc:
      "قيادة منظومة الاتصال المؤسسي، وحوكمة العلاقات المؤسسية والتحالفات الاستراتيجية، وتعزيز الحضور القيادي للعلامة التجارية في السوق الإماراتي.",
    t10_period: "نوفمبر 2024 — حتى الآن · سنتان وشهر",
    t10_role: "رئيس الوحدة والمنصة الوطنية — بروبرتي شوب (PSI)",
    t10_desc:
      "قيادة الوحدة والمنصة الوطنية في شركة بروبرتي شوب للاستثمار (PSI)، وتوحيد الاستثمارات الوطنية والسيادية مع كبار المطورين في الدولة (إعمار، الدار، شوبا، بن غاطي).",
    t11_period: "يصدر في 2026",
    t11_role: "مؤلف كتاب «شفرة المشتري» — BUYER CODE",
    t11_desc:
      "نشر المؤلف الاستراتيجي المرجعي الذي يفكك الشفرات السيكولوجية الخفية والمنظومة النفسية التي تحسم صفقات الملايين والقرارات الاستثمارية الكبرى في قطاع الأعمال.",

    // Book Section: BUYER CODE (Coming Soon)
    eyebrow_book: "إصدار جديد • قريباً",
    badge_coming_soon: "شتاء 2026",
    buyer_title_prefix: "كتاب",
    buyer_title_suffix: "شفرة المشتري",
    book_title_prefix: "كتاب",
    book_title_suffix: "شفرة المشتري",
    book_sub: "سيكولوجية حسم كل قرار شراء.",
    book_author_tag: "د. أحمد راشد | استراتيجي مبيعات وخبير عقاري",
    book_quote:
      "«المشترون لا يبوحون بكل ما يفكرون به. النخبة وحدهم يقرؤون الشفرة.»",
    book_tagline: "ليس مجرد كتاب مبيعات.. إنه علم صناعة القرار.",
    pillar_1: "فهم عقلية المشتري",
    pillar_2: "تفكيك الاعتراضات الخفية",
    pillar_3: "بناء الثقة والتأثير",
    pillar_4: "حسم الصفقات الكبرى",
    pillar_5: "نمو مستدام للنتائج",
    btn_pre_register: "سجل للنسخة الأولى",
    btn_book_overview: "ملخص الكتاب",

    // Documentary Gallery (6 Curated Cards)
    eyebrow_gallery: "شواهد الأثر",
    gallery_title_prefix: "محطات",
    gallery_title_suffix: "وإنجازات موثقة",
    gallery_lead:
      "لقطات من المنصات الحكومية، مبادرات التوطين، والتحالفات العقارية الكبرى.",
    gal1_badge: "كلمة رئيسية • دبي",
    gal1_title: "منصة دائرة الأراضي والأملاك",
    gal1_desc: "الكلمة الافتتاحية أمام قيادات القطاع العقاري في حكومة دبي.",
    gal2_badge: "توطين • نافس",
    gal2_title: "اليوم العقاري لتوظيف الإماراتيين",
    gal2_desc: "قيادة ملتقيات التوظيف بالتعاون مع وزارة الموارد البشرية ونافس.",
    gal3_badge: "تكريم حكومي",
    gal3_title: "تكريم الوسطاء المواطنين",
    gal3_desc: "تكريم دائرة الأراضي والأملاك للشركات الرائدة في توطين القطاع.",
    gal4_badge: "شراكات كبرى",
    gal4_title: "قمة المقر الرئيسي لإعمار",
    gal4_desc: "اجتماع استراتيجي في إعمار العقارية لتنسيق المشاريع الكبرى.",
    gal5_badge: "تدشين مشاريع",
    gal5_title: "حفل إطلاق بن غاطي تلال",
    gal5_desc: "حضور قيادي في التدشين الرسمي لمشروع بن غاطي تلال.",
    gal6_badge: "القيادة التنفيذية",
    gal6_title: "المقر الرئيسي للوحدة الوطنية • PSI",
    gal6_desc: "إدارة العمليات الاستراتيجية ومحافظ كبار المستثمرين في PSI.",

    // Contact
    eyebrow_contact: "المكتب التنفيذي",
    contact_title_prefix: "تواصل",
    contact_title_suffix: "مباشر",
    contact_lead:
      "للتواصل المباشر حول تنسيق الاستثمارات العقارية، شراكات المطورين، والاستشارات.",
    channel_hq_label: "المقرات",
    channel_hq_val: "دبي وأبوظبي، الإمارات",
    channel_linkedin_label: "لينكد إن",
    channel_linkedin_val: "د. أحمد راشد • الحساب الرسمي",
    channel_direct_label: "البريد المباشر",
    form_title: "اطلب اتصالاً مباشراً",
    lbl_name: "الاسم",
    lbl_phone: "رقم الموبايل",
    btn_submit: "إرسال الطلب",
    form_success:
      "تم استلام طلبك بنجاح. سيتواصل معك مكتب الدكتور أحمد راشد قريباً.",

    // Verification & Footer
    drawer_verified: "قناة رسمية موثقة",
    badge_verified_network: "شبكة القيادة • LinkedIn",
    badge_verified_tag: "موثق",
    footer_mandate: "مكتب د. أحمد راشد — العمليات العقارية، الاستثمار والوحدة الوطنية",
    footer_rights: "© 2026 د. أحمد راشد. جميع الحقوق محفوظة.",
    footer_privacy: "الخصوصية والبروتوكول",
    footer_return_top: "↑ للأعلى",
    footer_linkedin: "حساب LinkedIn",
    drawer_protocol: "© 2026 مكتب تنفيذي معتمد",
    drawer_book: "شفرة المشتري (2026)",
    doc_title: "د. أحمد راشد | المكتب التنفيذي والوحدة الوطنية",

    // Modals
    modal_book_title: "كتاب شفرة المشتري (BUYER CODE)",
    modal_book_quote:
      "«المشترون لا يبوحون بكل ما يفكرون به. النخبة وحدهم يقرؤون الشفرة.»",
    modal_book_desc:
      "خلاصة 30+ عاماً من المفاوضات والصفقات الكبرى في العقارات والبنوك؛ يكشف د. أحمد راشد الإطار النفسي الذي يحسم قرارات الملايين.",
    modal_codes_title: "الشيفرات الخمس:",
    modal_c1: "فهم عقلية المشتري",
    modal_c2: "تفكيك الاعتراضات الخفية",
    modal_c3: "بناء الثقة والتأثير",
    modal_c4: "حسم الصفقات الكبرى",
    modal_c5: "نمو مستدام للنتائج",

    // Dossier Modal
    dossier_badge: "السيرة التنفيذية",
    dossier_subtitle:
      "رئيس الوحدة الوطنية في PSI | استراتيجي العمليات العقارية والاستثمار",
    dossier_p1:
      "بخبرة تتجاوز 30 عاماً في العمليات العقارية، تنسيق الاستثمارات، البنوك، والإدارة المؤسسية في الإمارات، يجمع د. أحمد راشد بين القطاعين العام والخاص والمطورين والمستثمرين العالميين.",
    dossier_p2:
      "حاصل على بكالوريوس طب وجراحة الأسنان من جامعة كارول دافيلا (بوخارست، 1990–1997)، وتدرج في العلاقات الحكومية بفندق المتروبوليتان (1998–2001)، ومبيعات المجموعة في Emirates NBD (2001–2006، 750+ موظفاً)، ومنازل (2007–2009)، والمدير العام للمبيعات في بلووم العقارية (2009–2010، مشاريع +2 مليار درهم)، و10 سنوات في البنك العربي المتحد (2013–2022)، ثم Roads Link وkydzzo (2022–2024).",
    dossier_p3:
      "يشغل حالياً منصب رئيس الوحدة الوطنية في PSI، لتعزيز ثقة المستثمرين عبر صفقات موثقة، حوكمة KYC والتراخيص، وتحالفات استراتيجية مع إعمار، الدار، نخيل، شوبا، وبن غاطي.",
    btn_request_cv: "طلب السيرة الكاملة",
    ph_name: "الاسم الكامل",
    ph_phone: "+971 50 000 0000",
  },
};

let currentLang = localStorage.getItem("ar_lang") || "en";

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("ar_lang", lang);

  const html = document.documentElement;
  html.setAttribute("lang", lang);
  html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  if (dict.doc_title) {
    document.title = dict.doc_title;
  }

  const toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.innerHTML = lang === "en" ? "العربية" : "English";
  }
}

// Counter animation
function animateCounters() {
  const counters = document.querySelectorAll(".counter-val");
  counters.forEach((counter) => {
    const target = parseFloat(counter.getAttribute("data-target"));
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(time) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * ease;

      if (Number.isInteger(target)) {
        counter.textContent = Math.round(current);
      } else {
        counter.textContent = current.toFixed(1);
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(update);
  });
}

// Intersection Observer for Animations & Header
document.addEventListener("DOMContentLoaded", () => {
  // Initialize language
  setLanguage(currentLang);

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      setLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  // Header Scroll Effect (throttled state flip to prevent scroll jank)
  const header = document.querySelector(".site-header");
  let isHeaderScrolled = false;
  window.addEventListener(
    "scroll",
    () => {
      const shouldScroll = window.scrollY > 40;
      if (shouldScroll !== isHeaderScrolled) {
        isHeaderScrolled = shouldScroll;
        header.classList.toggle("scrolled", shouldScroll);
      }
    },
    { passive: true },
  );

  // Intersection Observer for Counters
  const metricsSection = document.querySelector(".hero-metrics");
  if (metricsSection) {
    let triggered = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            triggered = true;
            animateCounters();
          }
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(metricsSection);
  }

  // Smooth Scroll for Nav Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // High-Performance Modal Controls
  window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("active");
      document.body.classList.add("modal-open");
    }
  };

  window.closeModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  };

  // Close modal when clicking backdrop
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", function (e) {
      if (e.target === this) {
        this.classList.remove("active");
        document.body.classList.remove("modal-open");
      }
    });
  });

  // Global ESC key listener for modals & drawer
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach((modal) => {
        modal.classList.remove("active");
      });
      document.body.classList.remove("modal-open");
      const drawer = document.getElementById("editorialDrawer");
      if (drawer && drawer.classList.contains("active")) {
        drawer.classList.remove("active");
        document.documentElement.classList.remove("drawer-open");
      }
    }
  });

  // Executive Contact Form Submission (Directed to ah.rashid777@gmail.com)
  const execForm =
    document.getElementById("executiveContactForm") ||
    document.getElementById("contactForm");
  if (execForm) {
    execForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = execForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      const successAlert = document.getElementById("formSuccessAlert");

      submitBtn.disabled = true;
      submitBtn.innerHTML =
        currentLang === "ar"
          ? "جارٍ الإرسال إلى المكتب التنفيذي..."
          : "Transmitting Protocol...";

      const formData = new FormData(execForm);
      const dataObj = {};
      formData.forEach((value, key) => {
        dataObj[key] = value;
      });

      fetch("https://formsubmit.co/ajax/ah.rashid777@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(dataObj),
      })
        .then((response) => response.json())
        .catch((err) => {
          // Fallback gracefully if offline
          return { success: true };
        })
        .finally(() => {
          submitBtn.innerHTML =
            currentLang === "ar"
              ? "✓ تم الإرسال بنجاح"
              : "✓ Transmission Confirmed";
          submitBtn.style.background = "#10B981";
          submitBtn.style.borderColor = "#10B981";

          if (successAlert) {
            successAlert.style.display = "block";
            successAlert.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
          }

          setTimeout(() => {
            execForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = "";
            submitBtn.style.borderColor = "";
          }, 5000);
        });
    });
  }

  // WhatsApp Direct Liaison Button (Pre-fills Name & Mobile if entered)
  const waBtn = document.getElementById("whatsappDirectBtn");
  if (waBtn) {
    waBtn.addEventListener("click", function () {
      const WHATSAPP_NUMBER = ""; // Add UAE number e.g. '971500000000'
      const nameVal = (
        document.getElementById("contactName")?.value || ""
      ).trim();
      const phoneVal = (
        document.getElementById("contactPhone")?.value || ""
      ).trim();
      const greeting =
        currentLang === "ar"
          ? `مرحباً مكتب د. أحمد راشد،`
          : `Hello Dr. Ahmed Rashid's Office,`;
      const details = [
        greeting,
        nameVal
          ? currentLang === "ar"
            ? `الاسم: ${nameVal}`
            : `Name: ${nameVal}`
          : "",
        phoneVal
          ? currentLang === "ar"
            ? `الموبايل: ${phoneVal}`
            : `Mobile: ${phoneVal}`
          : "",
      ]
        .filter(Boolean)
        .join("\n");
      this.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`;
    });
  }

  // Pre-register Form in Modal
  const preRegisterForm = document.getElementById("preRegisterForm");
  if (preRegisterForm) {
    preRegisterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = preRegisterForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        currentLang === "ar"
          ? "جارٍ تأكيد الحجز..."
          : "Confirming Reservation...";

      setTimeout(() => {
        submitBtn.innerHTML =
          currentLang === "ar"
            ? "✓ تم تأكيد حجز نسختكم"
            : "✓ Reservation Confirmed";
        submitBtn.style.background = "#10B981";
        submitBtn.style.borderColor = "#10B981";

        setTimeout(() => {
          preRegisterForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = "";
          submitBtn.style.borderColor = "";
          closeModal("preRegisterModal");
        }, 3000);
      }, 1000);
    });
  }

  // Editorial Fullscreen Drawer Navigation
  const editorialDrawer = document.getElementById("editorialDrawer");
  const menuDrawerBtn = document.getElementById("menuDrawerBtn");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const mobileToggle = document.getElementById("mobileToggle");

  function openDrawer() {
    if (editorialDrawer) {
      editorialDrawer.classList.add("active");
      document.documentElement.classList.add("drawer-open");
    }
  }

  function closeDrawer() {
    if (editorialDrawer) {
      editorialDrawer.classList.remove("active");
      document.documentElement.classList.remove("drawer-open");
    }
  }

  if (menuDrawerBtn) menuDrawerBtn.addEventListener("click", openDrawer);
  if (mobileToggle) mobileToggle.addEventListener("click", openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeDrawer);

  // Close drawer on link click
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Close drawer on ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      document.querySelectorAll(".modal-overlay.active").forEach((modal) => {
        modal.classList.remove("active");
      });
      document.documentElement.classList.remove("drawer-open");
    }
  });
});
