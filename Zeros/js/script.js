/**
 * Zeros Tech — Corporate Portfolio Interactivity
 * Pure Vanilla JavaScript (no external dependencies)
 */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "zeros-tech-theme";
  const LANG_STORAGE_KEY = "zeros-tech-lang";
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const htmlEl = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const progressBar = document.getElementById("scroll-progress-bar");
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const langToggleLabel = document.getElementById("lang-toggle-label");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const currentYearEl = document.getElementById("current-year");

  /* =========================================================
     1. Ecosystem Data & Translations (EN / AR)
  ========================================================= */

  const ECOSYSTEM_DATA = {
    en: {
      web: {
        badge: "Web",
        title: "Web Platforms Connected to Operations",
        desc: "Your corporate website, e-commerce storefront, and admin dashboards synchronize directly with mobile apps, payment workflows, AI analytics, and hardened security layers."
      },
      mobile: {
        badge: "Mobile",
        title: "Customer & Admin Mobile Applications",
        desc: "Native and cross-platform mobile apps share real-time data with web dashboards, push notifications, booking engines, and electronic payments."
      },
      ai: {
        badge: "AI",
        title: "Intelligent Automation & Decision Support",
        desc: "AI assistants, computer vision, and business intelligence models connect across your web, mobile, and operational data to automate workflows and surface insights."
      },
      cyber: {
        badge: "Cybersecurity",
        title: "Security Embedded Across Every Layer",
        desc: "Application security, vulnerability assessments, network protection, and continuous monitoring safeguard every software, hardware, and data channel."
      },
      networks: {
        badge: "Networks",
        title: "Reliable Infrastructure Connecting Devices & Teams",
        desc: "Resilient network design and IT infrastructure keep software platforms, office teams, and connected hardware operating smoothly and securely."
      },
      robotics: {
        badge: "Robotics",
        title: "Smart Hardware & Physical Automation",
        desc: "Arduino systems, microcontrollers, sensors, and motor-driven automation link physical operations directly into digital monitoring dashboards."
      },
      business: {
        badge: "Business Solutions",
        title: "End-to-End Digital Transformation",
        desc: "CRM, online ordering, electronic payments, and process automation unify customer journeys with back-office visibility."
      },
      social: {
        badge: "Social Media",
        title: "Strategic Growth Connected to Digital Channels",
        desc: "Visual identity, content creation, and campaign analytics feed qualified audiences directly into your website, booking platforms, and CRM."
      }
    },
    ar: {
      web: {
        badge: "الويب",
        title: "منصات ويب متصلة بالعمليات التشغيلية",
        desc: "يتكامل موقعك المؤسسي أو متجرك الإلكتروني ولوحات التحكم مباشرة مع تطبيقات الهاتف وبوابات الدفع وتحليلات الذكاء الاصطناعي وطبقات الحماية."
      },
      mobile: {
        badge: "تطبيقات الهاتف",
        title: "تطبيقات العملاء والإدارة في تناغم مستمر",
        desc: "تتزامن تطبيقات الهاتف في الوقت الفعلي مع لوحات التحكم والإشعارات الفورية وأنظمة الحجز والطلبات والمدفوعات الإلكترونية."
      },
      ai: {
        badge: "الذكاء الاصطناعي",
        title: "أتمتة ذكية ودعم اتخاذ القرار",
        desc: "تعمل المساعدات الذكية والرؤية الحاسوبية ونماذج تحليل البيانات عبر قنوات الويب والهاتف لتسريع العمليات وتقديم توصيات دقيقة."
      },
      cyber: {
        badge: "الأمن السيبراني",
        title: "حماية مدمجة في كل طبقة تقنية",
        desc: "فحص الثغرات، تأمين التطبيقات والشبكات، حماية البيانات، والمراقبة المستمرة تضمن أمان جميع الأنظمة المتصلة."
      },
      networks: {
        badge: "الشبكات",
        title: "بنية تحتية موثوقة تربط الأجهزة والفرق",
        desc: "تصميم الشبكات وإدارة البنية التحتية لتقنية المعلومات يضمنان اتصالاً آمناً ومستقراً بين الأنظمة والمواقع."
      },
      robotics: {
        badge: "الروبوتات",
        title: "أنظمة ذكية وأتمتة مادية متكاملة",
        desc: "أنظمة Arduino والمتحكمات الدقيقة والحساسات والمحركات تربط العمليات الميدانية مباشرة بلوحات المراقبة الرقمية."
      },
      business: {
        badge: "حلول الأعمال",
        title: "تحول رقمي شامل للعمليات التجارية",
        desc: "أنظمة إدارة العملاء والطلبات الإلكترونية والمدفوعات وأتمتة العمليات توحد تجربة العميل مع إدارة الأعمال."
      },
      social: {
        badge: "التواصل الاجتماعي",
        title: "نمو رقمي مرتبط بالقنوات التقنية",
        desc: "الهوية البصرية وصناعة المحتوى والحملات الإعلانية توجه العملاء مباشرة إلى موقعك ومنصات الحجز وإدارة العملاء."
      }
    }
  };

  const I18N = {
    en: {
      skip_link: "Skip to main content",
      brand_slogan_short: "Build • Protect • Innovate",
      brand_slogan: "Build • Protect • Innovate",
      brand_slogan_caps: "BUILD. PROTECT. INNOVATE.",
      nav_about: "About",
      nav_services: "Services",
      nav_ecosystem: "Ecosystem",
      nav_transformation: "Transformation",
      nav_process: "Process",
      nav_why: "Why Us",
      nav_vision: "Vision",
      nav_contact: "Start a Project",
      hero_title: "Building the Future Through Technology.",
      hero_subtitle: "We transform ideas and real business challenges into intelligent, secure, and scalable digital solutions.",
      core_message: "One client — multiple solutions — an integrated ecosystem.",
      hero_cta_primary: "Explore Our Solutions",
      hero_cta_secondary: "Start Your Project",
      hero_core_sub: "Ecosystem",
      hero_node_web: "Web Development",
      hero_node_ai: "Artificial Intelligence",
      hero_node_cyber: "Cybersecurity",
      hero_node_mobile: "Mobile Applications",
      hero_node_robotics: "Robotics",
      hero_node_business: "Digital Business",
      about_kicker: "About Zeros Tech",
      about_title: "Technology Is More Than Code. It's a Way to Create Impact.",
      about_p1: "Zeros Tech is an Egyptian technology company focused on transforming ideas and real-world challenges into practical technological solutions.",
      about_p2: "We combine software development, artificial intelligence, cybersecurity, networking, robotics, and digital transformation to help businesses innovate, operate efficiently, and grow.",
      about_p3: "Our philosophy is simple: understand the problem, design the right solution, build it with modern technology, protect it, and continuously improve it.",
      principle_1_title: "Understand the Challenge.",
      principle_1_desc: "We analyze business operations, constraints, and objectives before writing a single line of code.",
      principle_2_title: "Build the Right Solution.",
      principle_2_desc: "We engineer scalable, secure architectures using the right discipline or combination of technologies.",
      principle_3_title: "Create Sustainable Value.",
      principle_3_desc: "Every system is built for reliability, measurable business impact, and continuous improvement.",
      services_kicker: "Our Capabilities",
      services_title: "Integrated Technical Services Under One Roof",
      services_subtitle: "Twelve specialized disciplines engineered to work independently or unite into a single digital ecosystem.",
      srv_1_title: "Web Development",
      srv_1_desc: "We design and develop modern digital experiences focused on performance, usability, security, and scalability.",
      srv_1_c1: "Corporate Websites",
      srv_1_c2: "E-commerce Platforms",
      srv_1_c3: "Booking Systems",
      srv_1_c4: "Admin Dashboards",
      srv_1_c5: "Service Platforms",
      srv_1_c6: "Web Applications",
      srv_2_title: "Mobile Application Development",
      srv_2_desc: "We transform business ideas into mobile applications that connect businesses with their customers and simplify everyday operations.",
      srv_2_c1: "Customer Applications",
      srv_2_c2: "Admin Applications",
      srv_2_c3: "Dashboard Integration",
      srv_2_c4: "Push Notifications",
      srv_2_c5: "Electronic Payments",
      srv_2_c6: "Orders and Reservations",
      srv_3_title: "Artificial Intelligence",
      srv_3_desc: "We turn traditional processes and business data into intelligent systems that improve efficiency and support better decision-making.",
      srv_3_c1: "AI Assistants",
      srv_3_c2: "Data Analysis",
      srv_3_c3: "Business Automation",
      srv_3_c4: "Computer Vision",
      srv_3_c5: "Intelligent Recommendations",
      srv_3_c6: "Business Intelligence",
      srv_4_title: "Cybersecurity",
      srv_4_desc: "We help protect digital environments by identifying security weaknesses and strengthening applications, networks, systems, and data.",
      srv_4_c1: "Security Assessment",
      srv_4_c2: "Vulnerability Identification",
      srv_4_c3: "Application Security",
      srv_4_c4: "Network Security",
      srv_4_c5: "Data Protection",
      srv_4_c6: "Security Monitoring",
      srv_5_title: "Networking Solutions",
      srv_5_desc: "We build reliable network infrastructures that connect devices, systems, and teams securely and efficiently.",
      srv_5_c1: "Network Design",
      srv_5_c2: "IT Infrastructure",
      srv_5_c3: "Device Connectivity",
      srv_5_c4: "Network Protection",
      srv_5_c5: "Monitoring",
      srv_5_c6: "Connectivity Management",
      srv_6_title: "Robotics & Arduino",
      srv_6_desc: "We develop intelligent robotic systems by combining programming, electronic components, sensors, motors, and automation.",
      srv_6_c1: "Arduino",
      srv_6_c2: "Ultrasonic Sensors",
      srv_6_c3: "Motors",
      srv_6_c4: "Motor Drivers",
      srv_6_c5: "Electronic Sensors",
      srv_6_c6: "Microcontrollers",
      srv_7_title: "Digital Transformation",
      srv_7_desc: "We help traditional businesses become digital businesses through integrated technological solutions that improve operations and customer experiences.",
      srv_7_c1: "Digital Business Systems",
      srv_7_c2: "Online Ordering",
      srv_7_c3: "Electronic Payments",
      srv_7_c4: "Customer Relationship Management",
      srv_7_c5: "Digital Analytics",
      srv_7_c6: "Business Process Automation",
      srv_8_title: "Social Media & Business Development",
      srv_8_desc: "We build strong digital identities and transform social media into a strategic channel for brand awareness, engagement, and business growth.",
      srv_8_c1: "Social Media Management",
      srv_8_c2: "Visual Identity",
      srv_8_c3: "Content Creation",
      srv_8_c4: "Advertising Campaigns",
      srv_8_c5: "Audience Engagement",
      srv_8_c6: "Performance Analytics",
      srv_9_title: "Digital Wedding Invitations",
      srv_9_desc: "We design and build interactive digital wedding invitations that combine refined aesthetics with seamless guest RSVP, event details, and smart sharing.",
      srv_9_c1: "Interactive Invitation Pages",
      srv_9_c2: "RSVP Management",
      srv_9_c3: "Event Location Maps",
      srv_9_c4: "Countdown Timers",
      srv_9_c5: "QR Code Check-In",
      srv_9_c6: "Instant WhatsApp & Social Sharing",
      srv_10_title: "Media Buying",
      srv_10_desc: "We plan, manage, and optimize paid advertising campaigns across digital platforms to maximize reach, lead quality, and measurable business growth.",
      srv_10_c1: "Paid Social Campaigns",
      srv_10_c2: "Search & Display Ads",
      srv_10_c3: "Audience Targeting",
      srv_10_c4: "Ad Budget Optimization",
      srv_10_c5: "Conversion Tracking",
      srv_10_c6: "Campaign Reporting",
      srv_11_title: "Portfolios",
      srv_11_desc: "We design and build custom portfolio websites that present personal brands, creative projects, and corporate capabilities with clarity and polish.",
      srv_11_c1: "Personal Brand Websites",
      srv_11_c2: "Creative Showcases",
      srv_11_c3: "Case Study Layouts",
      srv_11_c4: "Responsive Galleries",
      srv_11_c5: "SEO Optimization",
      srv_11_c6: "Fast Custom Deployment",
      srv_12_title: "Motion Graphics",
      srv_12_desc: "We produce dynamic motion graphics and animated visual stories that simplify complex concepts, elevate brand identity, and engage audiences.",
      srv_12_c1: "Explainer Videos",
      srv_12_c2: "2D Animation",
      srv_12_c3: "Logo Animation",
      srv_12_c4: "Social Media Reels",
      srv_12_c5: "Promotional Ads",
      srv_12_c6: "Visual Storytelling",
      eco_kicker: "Unified Architecture",
      eco_title: "One Client. Multiple Solutions. One Connected Ecosystem.",
      eco_subtitle: "Instead of operating as isolated tools, every Zeros Tech discipline shares data, security, and business logic to form a cohesive technological experience.",
      eco_hub_sub: "Core Ecosystem",
      eco_node_web: "Web",
      eco_node_mobile: "Mobile",
      eco_node_ai: "AI",
      eco_node_cyber: "Cybersecurity",
      eco_node_networks: "Networks",
      eco_node_robotics: "Robotics",
      eco_node_business: "Business Solutions",
      eco_node_social: "Social Media",
      trans_kicker: "Modernization Blueprint",
      trans_title: "Transforming Traditional Businesses Into Digital Businesses.",
      trans_subtitle: "Zeros Tech bridges traditional daily operations and modern technology — from a simple business to a complete digital ecosystem.",
      label_before: "Before",
      label_after: "After",
      tr_1_title: "Restaurants & Cafés",
      tr_1_before: "Traditional ordering and manual customer management.",
      tr_1_a1: "Digital Menu",
      tr_1_a2: "Online Ordering",
      tr_1_a3: "Mobile Applications",
      tr_1_a4: "Customer Database",
      tr_1_a5: "Loyalty Programs",
      tr_1_a6: "Business Analytics",
      tr_1_a7: "Social Media Integration",
      tr_2_title: "Supermarkets",
      tr_2_before: "Walk-in-only purchasing, manual product tracking, and disconnected promotions.",
      tr_2_a1: "Online Shopping",
      tr_2_a2: "Product Management",
      tr_2_a3: "Delivery Integration",
      tr_2_a4: "Digital Promotions",
      tr_3_title: "Retail Stores",
      tr_3_before: "In-store-only sales, scattered customer records, and limited visibility into demand.",
      tr_3_a1: "E-commerce Platforms",
      tr_3_a2: "Customer Databases",
      tr_3_a3: "Digital Offers",
      tr_3_a4: "Sales Analytics",
      tr_4_title: "Service Businesses & Barbershops",
      tr_4_before: "Manual appointment books, phone-only scheduling, and uncoordinated client follow-ups.",
      tr_4_a1: "Online Booking",
      tr_4_a2: "Appointment Management",
      tr_4_a3: "Customer Applications",
      tr_4_a4: "Automated Reminders",
      trans_emphasis: "From a simple business to a complete digital ecosystem.",
      proc_kicker: "Our Methodology",
      proc_title: "From Problem to Solution.",
      proc_subtitle: "A structured six-stage engineering workflow built for clarity, security, and continuous evolution.",
      proc_1_title: "UNDERSTAND",
      proc_1_desc: "Understand the problem, requirements, and business needs.",
      proc_2_title: "PLAN",
      proc_2_desc: "Define the solution and select the appropriate technologies.",
      proc_3_title: "DESIGN",
      proc_3_desc: "Create the product experience and solution architecture.",
      proc_4_title: "DEVELOP",
      proc_4_desc: "Build the system and integrate its components.",
      proc_5_title: "PROTECT",
      proc_5_desc: "Evaluate security and test the solution.",
      proc_6_title: "IMPROVE",
      proc_6_desc: "Measure performance, analyze results, and continuously optimize.",
      why_kicker: "Competitive Advantages",
      why_title: "Why Choose Zeros Tech?",
      why_subtitle: "We operate as an end-to-end technical partner focused on tangible business outcomes.",
      why_1_title: "Integrated Solutions",
      why_1_desc: "Multiple technology services under one roof.",
      why_2_title: "Technology First",
      why_2_desc: "Using modern technologies to create practical solutions.",
      why_3_title: "Security by Design",
      why_3_desc: "Cybersecurity is an essential part of the solution.",
      why_4_title: "Innovation",
      why_4_desc: "Combining AI, robotics, and automation to solve real challenges.",
      why_5_title: "Business-Oriented Thinking",
      why_5_desc: "We focus on real business value, not just building software.",
      vis_kicker: "Long-Term Direction",
      vis_title: "Where Are We Going?",
      vis_p1: "Our vision is to build an Egyptian technology company capable of developing innovative solutions that reach global markets.",
      vis_p2: "We aim to contribute to the future of technology through artificial intelligence, cybersecurity, smart factories, robotics, automation, digital businesses, and smart cities.",
      vis_directions_label: "Future Focus Domains",
      vis_d1: "Artificial Intelligence",
      vis_d2: "Cybersecurity",
      vis_d3: "Smart Factories",
      vis_d4: "Robotics",
      vis_d5: "Digital Businesses",
      vis_d6: "Automation",
      vis_d7: "Smart Cities",
      con_kicker: "Start a Conversation",
      con_title: "Have an Idea? Let's Build It Together.",
      con_subtitle: "Whether you are starting a new business, transforming an existing operation, or looking for an innovative technological solution, we are ready to understand your needs and explore the possibilities.",
      con_email_label: "Email (Placeholder)",
      con_phone_label: "Phone (Placeholder)",
      con_loc_label: "Headquarters",
      con_loc_val: "Egypt",
      con_social_label: "Connect With Us",
      form_name_label: "Full Name",
      form_name_ph: "Enter your full name",
      form_email_label: "Email Address",
      form_email_ph: "you@company.com",
      form_service_label: "Service Required",
      form_service_opt_default: "Select a service or integrated solution",
      form_service_opt_eco: "Integrated Multi-Service Ecosystem",
      form_details_label: "Project Details",
      form_details_ph: "Briefly describe your challenge, goals, or desired digital solution...",
      form_submit: "Send Inquiry",
      footer_desc: "Technology that transforms ideas into opportunities.",
      back_to_top: "Back to Top",
      footer_rights: "Zeros Tech. All Rights Reserved.",
      err_name: "Please enter your full name (at least 2 characters).",
      err_email: "Please enter a valid email address.",
      err_service: "Please select the service you need.",
      err_details: "Please provide project details (at least 10 characters).",
      form_no_backend: "Validation passed. This static template is ready for backend integration — connect your API URL to the form's data-endpoint attribute to transmit submissions.",
      form_sending: "Submitting your inquiry...",
      form_sent_api: "Your inquiry was delivered successfully.",
      form_api_error: "Unable to deliver the inquiry to the configured endpoint. Please verify the backend service and try again."
    },
    ar: {
      skip_link: "انتقل إلى المحتوى الرئيسي",
      brand_slogan_short: "بناء • حماية • تطوير",
      brand_slogan: "بناء • حماية • تطوير",
      brand_slogan_caps: "بناء • حماية • تطوير",
      nav_about: "عن الشركة",
      nav_services: "خدماتنا",
      nav_ecosystem: "المنظومة",
      nav_transformation: "التحول الرقمي",
      nav_process: "آلية العمل",
      nav_why: "لماذا نحن",
      nav_vision: "الرؤية",
      nav_contact: "ابدأ مشروعك",
      hero_title: "نبني المستقبل من خلال التكنولوجيا.",
      hero_subtitle: "نحوّل الأفكار والتحديات الواقعية للأعمال إلى حلول رقمية ذكية وآمنة وقابلة للتوسع.",
      core_message: "عميل واحد — حلول متعددة — منظومة تقنية متكاملة.",
      hero_cta_primary: "استكشف حلولنا",
      hero_cta_secondary: "ابدأ مشروعك",
      hero_core_sub: "المنظومة",
      hero_node_web: "تطوير الويب",
      hero_node_ai: "الذكاء الاصطناعي",
      hero_node_cyber: "الأمن السيبراني",
      hero_node_mobile: "تطبيقات الهاتف",
      hero_node_robotics: "الروبوتات",
      hero_node_business: "الأعمال الرقمية",
      about_kicker: "عن زيروز تك",
      about_title: "التكنولوجيا أكثر من مجرد كود.. إنها وسيلة لصناعة الأثر.",
      about_p1: "زيروز تك شركة تكنولوجيا مصرية تركز على تحويل الأفكار والتحديات الواقعية إلى حلول تقنية عملية وقابلة للتطبيق.",
      about_p2: "نجمع بين تطوير البرمجيات والذكاء الاصطناعي والأمن السيبراني والشبكات والروبوتات والتحول الرقمي لمساعدة الشركات على الابتكار والعمل بكفاءة والنمو.",
      about_p3: "فلسفتنا واضحة: فهم التحدي، تصميم الحل المناسب، بناؤه بأحدث التقنيات، حمايته، وتطويره باستمرار.",
      principle_1_title: "فهم التحدي.",
      principle_1_desc: "نحلل طبيعة العمل والتحديات والأهداف قبل كتابة أي سطر برمجي.",
      principle_2_title: "بناء الحل المناسب.",
      principle_2_desc: "نصمم بنية تقنية آمنة وقابلة للتوسع بالدمج بين التخصصات التقنية المناسبة.",
      principle_3_title: "تحقيق قيمة مستدامة.",
      principle_3_desc: "كل نظام يُبنى للاعتمادية وتحقيق أثر تجاري ملموس وتطوير مستمر.",
      services_kicker: "قدراتنا التقنية",
      services_title: "خدمات تقنية متكاملة تحت سقف واحد",
      services_subtitle: "اثنا عشر تخصصاً متكاملاً تعمل بكفاءة مستقلة أو تتحد معاً في منظومة رقمية واحدة.",
      srv_1_title: "تطوير مواقع وتطبيقات الويب",
      srv_1_desc: "نصمم ونطور تجارب رقمية حديثة تركز على الأداء وسهولة الاستخدام والأمان وقابلية التوسع.",
      srv_1_c1: "المواقع المؤسسية",
      srv_1_c2: "منصات التجارة الإلكترونية",
      srv_1_c3: "أنظمة الحجز",
      srv_1_c4: "لوحات التحكم",
      srv_1_c5: "منصات الخدمات",
      srv_1_c6: "تطبيقات الويب",
      srv_2_title: "تطوير تطبيقات الهاتف",
      srv_2_desc: "نحول أفكار الأعمال إلى تطبيقات هاتف تربط الشركات بعملائها وتبسط العمليات اليومية.",
      srv_2_c1: "تطبيقات العملاء",
      srv_2_c2: "تطبيقات الإدارة",
      srv_2_c3: "التكامل مع لوحات التحكم",
      srv_2_c4: "الإشعارات الفورية",
      srv_2_c5: "المدفوعات الإلكترونية",
      srv_2_c6: "الطلبات والحجوزات",
      srv_3_title: "الذكاء الاصطناعي",
      srv_3_desc: "نحول العمليات التقليدية وبيانات الأعمال إلى أنظمة ذكية ترفع الكفاءة وتدعم اتخاذ القرار.",
      srv_3_c1: "المساعدات الذكية",
      srv_3_c2: "تحليل البيانات",
      srv_3_c3: "أتمتة الأعمال",
      srv_3_c4: "الرؤية الحاسوبية",
      srv_3_c5: "التوصيات الذكية",
      srv_3_c6: "ذكاء الأعمال",
      srv_4_title: "الأمن السيبراني",
      srv_4_desc: "نساعد في حماية البيئات الرقمية عبر اكتشاف نقاط الضعف وتقوية التطبيقات والشبكات والأنظمة والبيانات.",
      srv_4_c1: "تقييم الأمان",
      srv_4_c2: "اكتشاف الثغرات",
      srv_4_c3: "أمن التطبيقات",
      srv_4_c4: "أمن الشبكات",
      srv_4_c5: "حماية البيانات",
      srv_4_c6: "المراقبة الأمنية",
      srv_5_title: "حلول الشبكات",
      srv_5_desc: "نبني بنى شبكات موثوقة تربط الأجهزة والأنظمة وفرق العمل بأمان وكفاءة عالية.",
      srv_5_c1: "تصميم الشبكات",
      srv_5_c2: "البنية التحتية لتقنية المعلومات",
      srv_5_c3: "ربط الأجهزة",
      srv_5_c4: "حماية الشبكات",
      srv_5_c5: "المراقبة",
      srv_5_c6: "إدارة الاتصال",
      srv_6_title: "الروبوتات والأردوينو",
      srv_6_desc: "نطور أنظمة روبوتية ذكية بالدمج بين البرمجة والمكونات الإلكترونية والحساسات والمحركات والأتمتة.",
      srv_6_c1: "Arduino",
      srv_6_c2: "حساسات الموجات فوق الصوتية",
      srv_6_c3: "المحركات",
      srv_6_c4: "مشغلات المحركات",
      srv_6_c5: "الحساسات الإلكترونية",
      srv_6_c6: "المتحكمات الدقيقة",
      srv_7_title: "التحول الرقمي",
      srv_7_desc: "نساعد الشركات التقليدية على التحول إلى أعمال رقمية عبر حلول تقنية متكاملة تحسن العمليات وتجربة العملاء.",
      srv_7_c1: "أنظمة الأعمال الرقمية",
      srv_7_c2: "الطلب الإلكتروني",
      srv_7_c3: "المدفوعات الإلكترونية",
      srv_7_c4: "إدارة علاقات العملاء",
      srv_7_c5: "التحليلات الرقمية",
      srv_7_c6: "أتمتة العمليات",
      srv_8_title: "التواصل الاجتماعي وتطوير الأعمال",
      srv_8_desc: "نبني هويات رقمية قوية ونحول منصات التواصل إلى قناة استراتيجية للوعي بالعلامة والتفاعل والنمو.",
      srv_8_c1: "إدارة منصات التواصل",
      srv_8_c2: "الهوية البصرية",
      srv_8_c3: "صناعة المحتوى",
      srv_8_c4: "الحملات الإعلانية",
      srv_8_c5: "تفاعل الجمهور",
      srv_8_c6: "تحليلات الأداء",
      srv_9_title: "دعوات الزفاف الرقمية",
      srv_9_desc: "نصمم ونطور دعوات زفاف رقمية تفاعلية تجمع بين الأناقة البصرية وسهولة تأكيد الحضور وتفاصيل الحفل والمشاركة الذكية.",
      srv_9_c1: "صفحات دعوة تفاعلية",
      srv_9_c2: "إدارة تأكيد الحضور (RSVP)",
      srv_9_c3: "خرائط موقع الحفل",
      srv_9_c4: "عداد تنازلي للحفل",
      srv_9_c5: "رموز QR للدخول",
      srv_9_c6: "مشاركة فورية عبر واتساب والتواصل",
      srv_10_title: "شراء المساحات الإعلانية (Media Buying)",
      srv_10_desc: "نخطط وندير ونحسّن الحملات الإعلانية المدفوعة عبر المنصات الرقمية لتعظيم الوصول وجودة العملاء المحتملين وعائد الاستثمار.",
      srv_10_c1: "حملات التواصل المدفوعة",
      srv_10_c2: "إعلانات البحث والشبكة",
      srv_10_c3: "استهداف الجمهور بدقة",
      srv_10_c4: "تحسين ميزانيات الإعلانات",
      srv_10_c5: "تتبع التحويلات",
      srv_10_c6: "تقارير أداء الحملات",
      srv_11_title: "مواقع البورتفوليو (Portfolios)",
      srv_11_desc: "نصمم ونطوّر مواقع بورتفوليو مخصصة تعرض الهوية الشخصية والمشاريع الإبداعية والقدرات المؤسسية بوضوح واحترافية.",
      srv_11_c1: "مواقع الهوية الشخصية",
      srv_11_c2: "معارض الأعمال الإبداعية",
      srv_11_c3: "تصميم دراسات الحالة",
      srv_11_c4: "معارض صور متجاوبة",
      srv_11_c5: "تهيئة محركات البحث (SEO)",
      srv_11_c6: "نشر سريع ومخصص",
      srv_12_title: "الموشن جرافيك (Motion Graphics)",
      srv_12_desc: "ننتج فيديوهات موشن جرافيك وقصصاً بصرية متحركة تبسّط الأفكار المعقدة وتعزز الهوية البصرية وتجذب الجمهور.",
      srv_12_c1: "فيديوهات تعريفية",
      srv_12_c2: "رسوم متحركة ثنائية الأبعاد",
      srv_12_c3: "تحريك الشعارات",
      srv_12_c4: "مقاطع ريلز للسوشيال ميديا",
      srv_12_c5: "إعلانات ترويجية",
      srv_12_c6: "سرد بصري إبداعي",
      eco_kicker: "بنية موحدة",
      eco_title: "عميل واحد. حلول متعددة. منظومة واحدة مترابطة.",
      eco_subtitle: "بدلاً من العمل كأدوات منفصلة، يتشارك كل تخصص في زيروز تك البيانات والأمان ومنطق العمل لتقديم تجربة تقنية موحدة.",
      eco_hub_sub: "المنظومة الأساسية",
      eco_node_web: "الويب",
      eco_node_mobile: "الهاتف",
      eco_node_ai: "الذكاء الاصطناعي",
      eco_node_cyber: "الأمن السيبراني",
      eco_node_networks: "الشبكات",
      eco_node_robotics: "الروبوتات",
      eco_node_business: "حلول الأعمال",
      eco_node_social: "التواصل الاجتماعي",
      trans_kicker: "نموذج التطوير الرقمي",
      trans_title: "تحويل الأنشطة التقليدية إلى أعمال رقمية متكاملة.",
      trans_subtitle: "تصل زيروز تك بين التشغيل اليومي التقليدي والتكنولوجيا الحديثة — من نشاط بسيط إلى منظومة رقمية متكاملة.",
      label_before: "قبل",
      label_after: "بعد",
      tr_1_title: "المطاعم والكافيهات",
      tr_1_before: "طرق طلب تقليدية وإدارة يدوية لبيانات العملاء.",
      tr_1_a1: "قائمة طعام رقمية",
      tr_1_a2: "الطلب عبر الإنترنت",
      tr_1_a3: "تطبيقات الهاتف",
      tr_1_a4: "قاعدة بيانات العملاء",
      tr_1_a5: "برامج الولاء",
      tr_1_a6: "تحليلات الأعمال",
      tr_1_a7: "التكامل مع التواصل الاجتماعي",
      tr_2_title: "السوبر ماركت",
      tr_2_before: "مبيعات مقتصرة على المتجر ومتابعة يدوية للمنتجات وعروض غير متصلة.",
      tr_2_a1: "التسوق الإلكتروني",
      tr_2_a2: "إدارة المنتجات",
      tr_2_a3: "التكامل مع التوصيل",
      tr_2_a4: "العروض الرقمية",
      tr_3_title: "متاجر التجزئة",
      tr_3_before: "بيع تقليدي فقط وسجلات عملاء متفرقة وغياب الرؤية التحليلية للمبيعات.",
      tr_3_a1: "منصات التجارة الإلكترونية",
      tr_3_a2: "قواعد بيانات العملاء",
      tr_3_a3: "العروض الرقمية",
      tr_3_a4: "تحليلات المبيعات",
      tr_4_title: "مراكز الخدمات وصالونات الحلاقة",
      tr_4_before: "دفاتر مواعيد يدوية وحجوزات هاتفية غير منظمة.",
      tr_4_a1: "الحجز الإلكتروني",
      tr_4_a2: "إدارة المواعيد",
      tr_4_a3: "تطبيقات العملاء",
      tr_4_a4: "تذكيرات آلية",
      trans_emphasis: "من نشاط بسيط إلى منظومة رقمية متكاملة.",
      proc_kicker: "منهجية العمل",
      proc_title: "من المشكلة إلى الحل.",
      proc_subtitle: "مسار هندسي من ست مراحل يضمن الوضوح والأمان والتحسين المستمر.",
      proc_1_title: "الفهم",
      proc_1_desc: "فهم المشكلة والمتطلبات واحتياجات العمل.",
      proc_2_title: "التخطيط",
      proc_2_desc: "تحديد الحل واختيار التقنيات المناسبة.",
      proc_3_title: "التصميم",
      proc_3_desc: "تصميم تجربة المنتج وبنية الحل التقني.",
      proc_4_title: "التطوير",
      proc_4_desc: "بناء النظام ودمج جميع مكوناته.",
      proc_5_title: "الحماية",
      proc_5_desc: "تقييم الأمان واختبار الحل بدقة.",
      proc_6_title: "التطوير المستمر",
      proc_6_desc: "قياس الأداء وتحليل النتائج والتحسين المستمر.",
      why_kicker: "مزايا تنافسية",
      why_title: "لماذا تختار زيروز تك؟",
      why_subtitle: "نعمل كشريك تقني شامل يركز على القيمة العملية للأعمال.",
      why_1_title: "حلول متكاملة",
      why_1_desc: "خدمات تقنية متعددة تحت سقف واحد.",
      why_2_title: "التكنولوجيا أولاً",
      why_2_desc: "توظيف أحدث التقنيات لبناء حلول عملية.",
      why_3_title: "الأمان بالتصميم",
      why_3_desc: "الأمن السيبراني جزء أساسي من كل حل نقدمه.",
      why_4_title: "الابتكار",
      why_4_desc: "الجمع بين الذكاء الاصطناعي والروبوتات والأتمتة لحل التحديات الحقيقية.",
      why_5_title: "تفكير موجه للأعمال",
      why_5_desc: "نركز على القيمة التجارية الحقيقية وليس مجرد كتابة البرمجيات.",
      vis_kicker: "التوجه المستقبلي",
      vis_title: "إلى أين نتجه؟",
      vis_p1: "رؤيتنا بناء شركة تكنولوجيا مصرية قادرة على تطوير حلول مبتكرة تصل إلى الأسواق العالمية.",
      vis_p2: "نسعى للمساهمة في مستقبل التكنولوجيا عبر الذكاء الاصطناعي والأمن السيبراني والمصانع الذكية والروبوتات والأتمتة والأعمال الرقمية والمدن الذكية.",
      vis_directions_label: "مجالات التركيز المستقبلية",
      vis_d1: "الذكاء الاصطناعي",
      vis_d2: "الأمن السيبراني",
      vis_d3: "المصانع الذكية",
      vis_d4: "الروبوتات",
      vis_d5: "الأعمال الرقمية",
      vis_d6: "الأتمتة",
      vis_d7: "المدن الذكية",
      con_kicker: "ابدأ الحوار",
      con_title: "لديك فكرة؟ لنبنِها معاً.",
      con_subtitle: "سواء كنت تطلق مشروعاً جديداً، أو تطور نشاطاً قائماً، أو تبحث عن حل تقني مبتكر، نحن مستعدون لفهم احتياجاتك واستكشاف الفرص الممكنة.",
      con_email_label: "البريد الإلكتروني (نموذج قابل للتعديل)",
      con_phone_label: "الهاتف (نموذج قابل للتعديل)",
      con_loc_label: "المقر",
      con_loc_val: "مصر",
      con_social_label: "تواصل معنا",
      form_name_label: "الاسم الكامل",
      form_name_ph: "أدخل اسمك الكامل",
      form_email_label: "البريد الإلكتروني",
      form_email_ph: "you@company.com",
      form_service_label: "الخدمة المطلوبة",
      form_service_opt_default: "اختر خدمة أو منظومة متكاملة",
      form_service_opt_eco: "منظومة متكاملة متعددة الخدمات",
      form_details_label: "تفاصيل المشروع",
      form_details_ph: "اشرح باختصار التحدي أو الأهداف أو الحل الرقمي المطلوب...",
      form_submit: "إرسال الطلب",
      footer_desc: "تكنولوجيا تحوّل الأفكار إلى فرص.",
      back_to_top: "العودة للأعلى",
      footer_rights: "Zeros Tech. جميع الحقوق محفوظة.",
      err_name: "يرجى إدخال الاسم الكامل (حرفان على الأقل).",
      err_email: "يرجى إدخال بريد إلكتروني صحيح.",
      err_service: "يرجى اختيار الخدمة المطلوبة.",
      err_details: "يرجى كتابة تفاصيل المشروع (10 أحرف على الأقل).",
      form_no_backend: "تم التحقق من البيانات بنجاح. هذا النموذج جاهز للربط البرمجي بالخادم — أضف رابط واجهة البرمجة في خاصية data-endpoint لتفعيل الإرسال الفعلي.",
      form_sending: "جارٍ إرسال الطلب...",
      form_sent_api: "تم إرسال طلبك بنجاح.",
      form_api_error: "تعذر إرسال الطلب إلى الخادم المحدد. يرجى التحقق من الخدمة الخلفية والمحاولة مرة أخرى."
    }
  };

  let currentLang = "en";
  let activeEcosystemKey = "web";

  /* =========================================================
     2. Theme Management
  ========================================================= */

  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", resolved);
    if (themeMeta) {
      themeMeta.setAttribute("content", resolved === "light" ? "#f6f9fe" : "#07111F");
    }
    if (themeToggle) {
      const isLight = resolved === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {
      saved = null;
    }
    applyTheme(saved || "dark");

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        const next = htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {
          // Storage disabled; theme remains active for current session
        }
      });
    }
  }

  /* =========================================================
     3. Language Management (EN / AR)
  ========================================================= */

  function renderEcosystemDetail(key) {
    const langSet = ECOSYSTEM_DATA[currentLang] || ECOSYSTEM_DATA.en;
    const item = langSet[key] || langSet.web;
    const badgeEl = document.getElementById("eco-detail-badge");
    const titleEl = document.getElementById("eco-detail-title");
    const descEl = document.getElementById("eco-detail-desc");

    if (badgeEl) badgeEl.textContent = item.badge;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    const dict = I18N[currentLang];

    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    if (langToggleLabel) {
      langToggleLabel.textContent = currentLang === "ar" ? "EN" : "AR";
    }
    if (langToggle) {
      langToggle.setAttribute(
        "aria-label",
        currentLang === "ar" ? "Switch language to English" : "Switch language to Arabic"
      );
    }

    renderEcosystemDetail(activeEcosystemKey);
  }

  function initLanguage() {
    let saved = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch (_) {
      saved = null;
    }
    applyLanguage(saved || "en");

    if (langToggle) {
      langToggle.addEventListener("click", function () {
        const next = currentLang === "en" ? "ar" : "en";
        applyLanguage(next);
        try {
          localStorage.setItem(LANG_STORAGE_KEY, next);
        } catch (_) {
          // Ignore storage restrictions
        }
      });
    }
  }

  /* =========================================================
     4. Mobile Navigation Menu
  ========================================================= */

  function setDrawerState(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.hidden = !open;
  }

  function initMobileMenu() {
    if (!menuToggle || !mobileDrawer) return;

    menuToggle.addEventListener("click", function () {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!isExpanded);
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerState(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setDrawerState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && !mobileDrawer.hidden) {
        setDrawerState(false);
      }
    });
  }

  /* =========================================================
     5. Smooth Scrolling & Scroll Progress Indicator
  ========================================================= */

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        targetEl.scrollIntoView({
          behavior: reducedMotionQuery.matches ? "auto" : "smooth",
          block: "start"
        });
      });
    });
  }

  function initScrollProgress() {
    if (!progressBar) return;
    let ticking = false;

    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = ratio.toFixed(2) + "%";
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* =========================================================
     6. Scroll Reveal & Active Nav Section Observer
  ========================================================= */

  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initActiveNavHighlight() {
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link[href^='#']"));
    const sections = navLinks
      .map(function (link) {
        const target = document.querySelector(link.getAttribute("href"));
        return target ? { link: link, section: target } : null;
      })
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (item) {
            item.classList.remove("is-active");
          });
          const match = sections.find(function (item) {
            return item.section === entry.target;
          });
          if (match) {
            match.link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach(function (item) {
      observer.observe(item.section);
    });
  }

  /* =========================================================
     7. Interactive Technology Ecosystem Diagram
  ========================================================= */

  function initEcosystemDiagram() {
    const nodes = document.querySelectorAll(".eco-node[data-eco]");
    const spokes = document.querySelectorAll(".eco-spoke[data-eco-line]");
    if (!nodes.length) return;

    function selectNode(key) {
      activeEcosystemKey = key;
      nodes.forEach(function (node) {
        const isMatch = node.getAttribute("data-eco") === key;
        node.classList.toggle("is-active", isMatch);
        node.setAttribute("aria-pressed", String(isMatch));
      });
      spokes.forEach(function (spoke) {
        spoke.classList.toggle("is-active", spoke.getAttribute("data-eco-line") === key);
      });
      renderEcosystemDetail(key);
    }

    nodes.forEach(function (node) {
      node.addEventListener("click", function () {
        selectNode(node.getAttribute("data-eco"));
      });
    });

    selectNode(activeEcosystemKey);
  }

  /* =========================================================
     8. Contact Form Validation & Backend-Ready Submission
  ========================================================= */

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const serviceSelect = document.getElementById("service-required");
    const detailsInput = document.getElementById("project-details");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit");

    const fields = [
      {
        input: nameInput,
        errorEl: document.getElementById("full-name-error"),
        validate: function (val) {
          return val.trim().length >= 2;
        },
        errKey: "err_name"
      },
      {
        input: emailInput,
        errorEl: document.getElementById("email-error"),
        validate: function (val) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
        },
        errKey: "err_email"
      },
      {
        input: serviceSelect,
        errorEl: document.getElementById("service-error"),
        validate: function (val) {
          return val.trim().length > 0;
        },
        errKey: "err_service"
      },
      {
        input: detailsInput,
        errorEl: document.getElementById("details-error"),
        validate: function (val) {
          return val.trim().length >= 10;
        },
        errKey: "err_details"
      }
    ];

    function validateField(field) {
      const dict = I18N[currentLang];
      const isValid = field.validate(field.input.value);
      field.input.classList.toggle("is-invalid", !isValid);
      field.input.setAttribute("aria-invalid", String(!isValid));
      field.errorEl.textContent = isValid ? "" : dict[field.errKey];
      return isValid;
    }

    fields.forEach(function (field) {
      const eventName = field.input.tagName === "SELECT" ? "change" : "input";
      field.input.addEventListener(eventName, function () {
        if (field.input.classList.contains("is-invalid")) {
          validateField(field);
        }
      });
    });

    function showStatus(message, isError) {
      if (!statusBox) return;
      statusBox.hidden = false;
      statusBox.classList.toggle("is-error", Boolean(isError));
      statusBox.textContent = message;
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const dict = I18N[currentLang];

      let allValid = true;
      let firstInvalid = null;

      fields.forEach(function (field) {
        const ok = validateField(field);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field.input;
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        if (statusBox) statusBox.hidden = true;
        return;
      }

      const endpoint = (form.getAttribute("data-endpoint") || "").trim();

      // Do not pretend a frontend-only form sends messages when no backend endpoint is configured
      if (!endpoint) {
        showStatus(dict.form_no_backend, false);
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      showStatus(dict.form_sending, false);

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            fullName: nameInput.value.trim(),
            email: emailInput.value.trim(),
            serviceRequired: serviceSelect.value,
            projectDetails: detailsInput.value.trim()
          })
        });

        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }

        form.reset();
        showStatus(dict.form_sent_api, false);
      } catch (_) {
        showStatus(dict.form_api_error, true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* =========================================================
     9. Dynamic Copyright Year & Bootstrap
  ========================================================= */

  function initCopyrightYear() {
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initLanguage();
    initMobileMenu();
    initSmoothScroll();
    initScrollProgress();
    initScrollReveal();
    initActiveNavHighlight();
    initEcosystemDiagram();
    initContactForm();
    initCopyrightYear();
  });
})();
