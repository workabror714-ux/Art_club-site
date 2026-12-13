export const translations = {
  en: {
    brand: 'ARTCLUB',
    brandSub: 'Creative Agency',
    nav: {
      home: 'Home',
      services: 'Services',
      works: 'Projects',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      cta: 'Start a Project',
    },
    hero: {
      badge: 'IT, Design & UI/UX Studio · Since 2019',
      titleLine1: 'IT, Design &',
      titleLine2: 'UI/UX Solutions',
      titleLine3: 'In One Studio',
      sideNoteTop: 'From concept',
      sideNoteBottom: 'to launch',
      subtitle:
        'ARTCLUB.UZ — full-cycle mobile apps, web platforms, business automation, Telegram bots, and corporate UI/UX design for growing brands.',
      ctaSecondary: 'Completed Projects',
      ctaPrimary: 'Start a Project',
      disciplines: ['WEB & MOBILE', 'UI/UX DESIGN', 'BOTS & CRM'],
      socialLabel: 'CONNECT',
      scrollDown: 'Scroll down',
      statsBottom: [
        {
          label: 'Completed Projects',
          value: 45,
          suffix: '+',
          type: 'avatars',
        },
        {
          label: 'Client Satisfaction',
          value: 98,
          suffix: '%',
          type: 'sparkline',
        },
        {
          label: 'On-Time Delivery',
          value: 96,
          suffix: '%',
          type: 'sparkline-crimson',
        },
      ],
      rightCardTop: {
        tagLeft: 'ARTCLUB.UZ',
        tagRight: '2019–2026',
        value: 7,
        suffix: '+ yrs',
        caption: 'Crafting digital products, interfaces & automation systems',
      },
      rightCardBottom: {
        value: 4,
        suffix: ' Core',
        caption: 'Web · Mobile · UI/UX · Telegram Bots & CRM',
        cta: 'Discuss a Project',
      },
    },
    about: {
      badge: 'About Us',
      statementBefore: 'ARTCLUB.UZ is an ',
      statementRed1: 'innovative studio',
      statementMid1: ' uniting IT engineering, ',
      statementRed2: 'UI/UX design',
      statementMid2: ' and automation to build ',
      statementRed3: 'scalable digital products',
      statementAfter: ' for modern businesses.',
      leftCard: {
        status: 'Open for new web, mobile & design projects',
        locationPrefix: 'Based in ',
        locationHighlight: 'Chilonzor, Gavhar 122A · Tashkent',
        cta: 'Start a Project',
      },
      rightTopCard: {
        description:
          'We handle the entire product lifecycle: audit & discovery, technical specs, UI/UX design, full-stack development, launch, and ongoing support.',
        value: 360,
        suffix: '°',
      },
      testimonial: {
        quote:
          'Complex services, transparent workflow, export-ready architecture, and an experienced team — all inside one digital ecosystem.',
        author: 'ARTCLUB Team',
        role: 'IT, UI/UX & Branding',
      },
      benefits: [
        {
          title: 'Complex Solutions',
          description: 'IT development, UI/UX, and branding in a single ecosystem.',
        },
        {
          title: 'Professional Management',
          description: 'Clear milestones, structured sprints, and quality control.',
        },
        {
          title: 'Export-Ready Model',
          description: 'Modern engineering built to international standards.',
        },
        {
          title: 'Transparent Process',
          description: 'Every stage from prototype to deploy is open and trackable.',
        },
      ],
    },
    marquee: {
      label: 'Featured clients & delivered products',
    },
    services: {
      badge: 'Our Services',
      titleLine1: 'Full-Cycle',
      titleLine2: 'Digital Solutions',
      description:
        'From audit and technical specification to UI/UX design, engineering, deployment, and reliable technical support.',
      items: [
        {
          id: '01',
          title: 'Web Development & E-Commerce',
          subtitle:
            'High-converting landing pages, corporate websites, and scalable e-commerce platforms tailored for your business.',
          tags: ['Corporate Websites', 'Landing Pages', 'E-Commerce', 'Hosting & Support'],
        },
        {
          id: '02',
          title: 'Mobile Apps (iOS & Android)',
          subtitle:
            'Native and cross-platform mobile applications engineered for smooth UX, speed, and App Store / Google Play launch.',
          tags: ['iOS Apps', 'Android Apps', 'Backend & API', 'App Store Launch'],
        },
        {
          id: '03',
          title: 'UI/UX & Graphic Design',
          subtitle:
            'Intuitive web and mobile interfaces, brand-consistent UI component systems, and corporate visual identity.',
          tags: ['Web UI/UX', 'Mobile UI/UX', 'UI Design Systems', 'Branding'],
        },
        {
          id: '04',
          title: 'Telegram Bots, CRM & ERP',
          subtitle:
            'Automated Telegram bots, customer management (CRM), and enterprise resource planning (ERP) to optimize operations.',
          tags: ['Telegram Bots', 'CRM Systems', 'ERP Systems', 'Automation'],
        },
      ],
    },
    editorial: {
      eyebrow: 'ARTCLUB · SIGNATURE CRAFT',
      line1: 'Ordinary Ends',
      line2: 'Here.',
      sub: 'Every interface, line of code, and brand detail is engineered to make your business unforgettable.',
    },
    works: {
      badge: 'Completed Projects',
      title: 'Our Completed Projects',
      subtitle: 'Real products designed and engineered by ARTCLUB. Click any project to inspect full screens and live links.',
      visitLive: 'Open Live Project',
      orderSimilar: 'Request Similar Project',
      scrollHint: 'Scroll inside preview to view full page',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'web', label: 'Web' },
        { key: 'mobile', label: 'Mobile Apps' },
        { key: 'uiux', label: 'UI/UX' },
        { key: 'bot', label: 'Bot' },
      ],
      categoryLabels: {
        web: 'Web',
        mobile: 'Mobile Apps',
        uiux: 'UI/UX',
        bot: 'Bot',
      },
      items: [
        {
          id: 1,
          title: 'Imarat Group',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/imarat.png',
          tags: ['Corporate Web', 'UI/UX Design', 'Responsive'],
          description:
            'Corporate website UI/UX design for Imarat Group featuring structured architecture, real estate showcase, and clean modern typography.',
        },
        {
          id: 2,
          title: 'SportFood',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/sportfood.png',
          tags: ['E-Commerce', 'Healthy Food', 'UI/UX Design'],
          description:
            'Website UI/UX design for SportFood — a healthy nutrition and meal-plan service with intuitive catalog and ordering flow.',
        },
        {
          id: 3,
          title: 'Tez GO Bot',
          categoryKey: 'bot',
          year: '2025',
          image: '/projects/tezgo.png',
          url: 'https://t.me/TezGoMarket_bot',
          tags: ['Telegram Bot', 'Delivery', 'Mini App'],
          description:
            'Tez GO — automated Telegram delivery bot for food and everyday products with fast catalog browsing and order tracking.',
        },
        {
          id: 4,
          title: 'ZEIN',
          categoryKey: 'mobile',
          year: '2025',
          image: '/projects/zein.png',
          url: 'https://apps.apple.com/us/app/zein-uz/id6747105071',
          tags: ['iOS App', 'EdTech', 'Mobile Development'],
          description:
            'ZEIN — mobile application designed and built to make language learning simple, engaging, and accessible on iOS.',
        },
        {
          id: 6,
          title: 'PowerYarn Corporate Website',
          categoryKey: 'web',
          year: '2025',
          image: '/projects/power.png',
          url: 'https://poweryarn.com',
          tags: ['Corporate Site', 'Web Development', 'Multilingual'],
          description:
            'Full corporate website developed for PowerYarn with industrial product presentation, company profile, and international presence.',
        },
        {
          id: 7,
          title: 'VIVASAM',
          categoryKey: 'web',
          year: '2025',
          image: '/projects/vivasam.png',
          url: 'https://vivasam.uz',
          tags: ['Corporate Site', 'Web Development', 'Uzbekistan'],
          description:
            'Corporate website developed for VIVASAM with fast performance, structured service presentation, and responsive layout.',
        },
        {
          id: 8,
          title: 'PowerYarn UI/UX Design',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/power.png',
          tags: ['UI/UX Design', 'Design System', 'Web Interface'],
          description:
            'Complete UI/UX design system and visual direction crafted for the PowerYarn corporate digital platform.',
        },
        {
          id: 9,
          title: 'ZEIN UI/UX Design',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/zein.png',
          tags: ['Mobile UI/UX', 'Product Design', 'Prototyping'],
          description:
            'End-to-end mobile UI/UX design for the ZEIN language-learning app focusing on clarity, micro-interactions, and retention.',
        },
        {
          id: 10,
          title: 'Vaqt Bot UI/UX Design',
          categoryKey: 'bot',
          year: '2025',
          image: '/projects/vaqt.png',
          tags: ['Telegram Bot', 'UI/UX Design', 'Utility'],
          description:
            'UI/UX design for Vaqt Bot — a Telegram bot providing accurate prayer times and Islamic informational tools.',
        },
      ],
    },
    footer: {
      ctaTitle: 'Have a project in mind? Let’s build it together.',
      ctaSubtitle:
        'Websites, mobile apps, UI/UX design, Telegram bots, and CRM/ERP automation tailored for your business.',
      ctaButton: 'Start a Project',
      addressLabel: 'Address',
      address: 'Chilonzor, Gavhar 122A, Tashkent',
      phoneLabel: 'Phone',
      phones: ['+998 77 009 60 07', '+998 94 412 56 26'],
      email: 'info@artclub.uz',
      telegram: 'https://t.me/artclub_uzb',
      telegramLabel: '@artclub_uzb',
      rights: '© 2019 - 2026 ARTCLUB.UZ · All rights reserved.',
      madeWith: 'IT, UI/UX & Digital Engineering Studio.',
    },
    modal: {
      title: 'Start a Project with ARTCLUB',
      subtitle: 'Tell us about your idea or business needs — our team will contact you shortly.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Sardorbek',
      contactLabel: 'Phone or Telegram',
      contactPlaceholder: '+998 77 009 60 07 or @username',
      trackLabel: 'Service Direction',
      tracks: [
        'Web Development',
        'Mobile App (iOS/Android)',
        'UI/UX & Branding',
        'Telegram Bot / CRM / ERP',
      ],
      messageLabel: 'Project Details',
      messagePlaceholder: 'Briefly describe your project goals, timeline, or ideas...',
      submit: 'Send Request',
      successTitle: 'Request Received!',
      successDesc: 'Thank you! Our ARTCLUB team will get in touch with you shortly.',
    },
  },
  uz: {
    brand: 'ARTCLUB',
    brandSub: 'Creative Agency',
    nav: {
      home: 'Bosh sahifa',
      services: 'Xizmatlar',
      works: 'Loyihalarimiz',
      about: 'Biz haqimizda',
      contact: "Bog'lanish",
      menu: 'Menyu',
      close: 'Yopish',
      cta: 'Loyiha boshlash',
    },
    hero: {
      badge: 'IT, Dizayn va UI/UX Studiya · 2019-yildan beri',
      titleLine1: 'Biznesingiz uchun',
      titleLine2: 'IT, Dizayn va UI/UX',
      titleLine3: 'Bir Studiyada',
      sideNoteTop: "G'oyadan",
      sideNoteBottom: 'tayyor mahsulotgacha',
      subtitle:
        "ARTCLUB.UZ — biznesingiz uchun mobil ilova, web-sayt, Telegram botlar, biznesni avtomatlashtirish va korporativ UI/UX dizayn xizmatlari.",
      ctaSecondary: 'Qilingan loyihalar',
      ctaPrimary: 'Loyiha boshlash',
      disciplines: ['WEB VA MOBIL', 'UI/UX DIZAYN', 'BOT VA CRM'],
      socialLabel: 'ALOQA',
      scrollDown: 'Pastga suring',
      statsBottom: [
        {
          label: 'Qilingan loyihalar',
          value: 45,
          suffix: '+',
          type: 'avatars',
        },
        {
          label: 'Mijozlar ishonchi',
          value: 98,
          suffix: '%',
          type: 'sparkline',
        },
        {
          label: 'Vaqtida topshirish',
          value: 96,
          suffix: '%',
          type: 'sparkline-crimson',
        },
      ],
      rightCardTop: {
        tagLeft: 'ARTCLUB.UZ',
        tagRight: '2019–2026',
        value: 7,
        suffix: '+ yil',
        caption: 'Raqamli mahsulotlar, interfeyslar va avtomatlashtirish tajribasi',
      },
      rightCardBottom: {
        value: 4,
        suffix: " Yo'nalish",
        caption: 'Web · Mobil ilova · UI/UX · Telegram Bot & CRM',
        cta: 'Loyihani muhokama qilish',
      },
    },
    about: {
      badge: 'Biz haqimizda',
      statementBefore: 'ARTCLUB.UZ — IT xizmatlari, ',
      statementRed1: 'UI/UX dizayn',
      statementMid1: ' va avtomatlashtirishni yagona ',
      statementRed2: 'ekotizimda',
      statementMid2: ' birlashtirgan, biznesingiz uchun ',
      statementRed3: 'sifatli raqamli yechimlar',
      statementAfter: ' yaratuvchi innovatsion studiya.',
      leftCard: {
        status: 'Yangi web, mobil va dizayn loyihalari uchun ochiqmiz',
        locationPrefix: 'Manzil: ',
        locationHighlight: "Chilonzor, Gavhar 122A · Toshkent",
        cta: 'Loyiha boshlash',
      },
      rightTopCard: {
        description:
          "Loyiha bizda to'liq sikl bo'yicha ishlanadi: audit va o'rganish, texnik topshiriq, UI/UX dizayn, dasturlash, ishga tushirish va texnik qo'llab-quvvatlash.",
        value: 360,
        suffix: '°',
      },
      testimonial: {
        quote:
          "Kompleks xizmatlar, professional boshqaruv, shaffof jarayon va tajribali jamoa — barchasi bir ekotizimda.",
        author: 'ARTCLUB Jamoasi',
        role: 'IT, UI/UX va Brending',
      },
      benefits: [
        {
          title: 'Kompleks xizmatlar',
          description: 'IT, UI/UX va dizayn — barchasi bir ekotizimda.',
        },
        {
          title: 'Professional boshqaruv',
          description: 'Loyihalar aniq reja va sifat nazorati asosida olib boriladi.',
        },
        {
          title: 'Eksportga mos model',
          description: 'Zamonaviy, xalqaro talablarga mos ishlab chiqish yondashuvi.',
        },
        {
          title: 'Shaffof jarayon',
          description: "Har bir bosqich sizga ochiq va aniq ko'rinadi.",
        },
      ],
    },
    marquee: {
      label: 'Biz ishlagan kompaniya va loyihalar',
    },
    services: {
      badge: 'Xizmatlarimiz',
      titleLine1: "To'liq Siklli",
      titleLine2: 'Raqamli Xizmatlar',
      description:
        "Audit va texnik topshiriqdan tortib UI/UX dizayn, dasturlash, ishga tushirish va doimiy texnik qo'llab-quvvatlashgacha.",
      items: [
        {
          id: '01',
          title: "Web Dasturlash va Internet Do'konlar",
          subtitle:
            "Biznesingiz uchun tezkor landing sahifalar, korporativ saytlar va to'liq funksional e-commerce platformalar yaratamiz.",
          tags: ['Korporativ saytlar', 'Landing page', 'E-commerce', 'Texnik yordam'],
        },
        {
          id: '02',
          title: 'Mobil Ilovalar (iOS va Android)',
          subtitle:
            "Foydalanuvchilar uchun qulay, tezkor va barqaror ishlaydigan iOS hamda Android mobil ilovalarni noldan ishlab chiqamiz.",
          tags: ['iOS ilovalar', 'Android ilovalar', 'Backend API', 'App Store'],
        },
        {
          id: '03',
          title: 'UI/UX va Grafik Dizayn',
          subtitle:
            "Web-saytlar va mobil ilovalar uchun zamonaviy interfeyslar, UI komponentlar tizimi hamda brending yechimlari.",
          tags: ['Web UI/UX', 'Mobil UI/UX', 'UI komponentlar', 'Brending'],
        },
        {
          id: '04',
          title: 'Telegram Botlar, CRM va ERP',
          subtitle:
            "Savdo va yetkazib berish botlari, mijozlarni boshqarish (CRM) va korxona resurslarini avtomatlashtirish (ERP) tizimlari.",
          tags: ['Telegram botlar', 'CRM tizimlari', 'ERP tizimlari', 'Avtomatlashtirish'],
        },
      ],
    },
    editorial: {
      eyebrow: 'ARTCLUB · MAXSUS YONDASHUV',
      line1: 'Oddiy Yechimlar',
      line2: 'Shu Yerda Tugaydi.',
      sub: "Har bir interfeys, kod qatori va brend detali biznesingizni bozorda ajratib turish uchun yaratiladi.",
    },
    works: {
      badge: 'Qilingan Loyihalar',
      title: 'Bizning Qilingan Loyihalarimiz',
      subtitle:
        "Turli sohalardagi mijozlarimiz uchun bajargan loyihalarimiz. To'liq ko'rinish va havolani ochish uchun istalgan loyihani bosing.",
      visitLive: "Sayt / Ilovani ko'rish",
      orderSimilar: 'Shunday loyiha buyurtma qilish',
      scrollHint: "To'liq dizaynni ko'rish uchun rasmni pastga aylantiring",
      filters: [
        { key: 'all', label: 'Barchasi' },
        { key: 'web', label: 'Web' },
        { key: 'mobile', label: 'Mobil ilovalar' },
        { key: 'uiux', label: 'UI/UX' },
        { key: 'bot', label: 'Bot' },
      ],
      categoryLabels: {
        web: 'Web',
        mobile: 'Mobil ilovalar',
        uiux: 'UI/UX',
        bot: 'Bot',
      },
      items: [
        {
          id: 1,
          title: 'Imarat Group',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/imarat.png',
          tags: ['Korporativ sayt', 'UI/UX dizayn', 'Responsiv'],
          description:
            'Imarat Group kompaniyasi uchun zamonaviy va tizimli korporativ veb-sayt UI/UX dizayni.',
        },
        {
          id: 2,
          title: 'SportFood',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/sportfood.png',
          tags: ["Sog'lom ovqatlanish", 'Web UI/UX', 'Katalog'],
          description:
            "SportFood — sog'lom ovqatlanish va menyu xizmatlari uchun qulay veb-sayt UI/UX dizayni.",
        },
        {
          id: 3,
          title: 'Tez GO Bot',
          categoryKey: 'bot',
          year: '2025',
          image: '/projects/tezgo.png',
          url: 'https://t.me/TezGoMarket_bot',
          tags: ['Telegram bot', 'Yetkazib berish', 'Avtomatlashtirish'],
          description:
            "Tez GO — oziq-ovqat va turli mahsulotlarni tezkor buyurtma qilish va yetkazib berish Telegram boti.",
        },
        {
          id: 4,
          title: 'ZEIN',
          categoryKey: 'mobile',
          year: '2025',
          image: '/projects/zein.png',
          url: 'https://apps.apple.com/us/app/zein-uz/id6747105071',
          tags: ['iOS ilova', 'EdTech', 'Mobil dasturlash'],
          description:
            "ZEIN — tillarni oson va qiziqarli o'rganish uchun yaratilgan mobil ilova (App Store'da mavjud).",
        },
        {
          id: 6,
          title: 'PowerYarn Korporativ Sayti',
          categoryKey: 'web',
          year: '2025',
          image: '/projects/power.png',
          url: 'https://poweryarn.com',
          tags: ['Korporativ sayt', 'Web dasturlash', 'Eksport'],
          description:
            "PowerYarn kompaniyasi uchun ishlab chiqilgan zamonaviy korporativ veb-sayt va mahsulotlar taqdimoti.",
        },
        {
          id: 7,
          title: 'VIVASAM',
          categoryKey: 'web',
          year: '2025',
          image: '/projects/vivasam.png',
          url: 'https://vivasam.uz',
          tags: ['Korporativ sayt', 'Web dasturlash', 'Tezkor sayt'],
          description:
            "VIVASAM kompaniyasi uchun to'liq ishlab chiqilgan korporativ veb-sayt va xizmatlar platformasi.",
        },
        {
          id: 8,
          title: 'PowerYarn UI/UX Dizayn',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/power.png',
          tags: ['UI/UX dizayn', 'Dizayn tizimi', 'Web interfeys'],
          description:
            "PowerYarn kompaniyasining raqamli platformasi uchun ishlab chiqilgan to'liq UI/UX dizayn tizimi.",
        },
        {
          id: 9,
          title: 'ZEIN UI/UX Dizayn',
          categoryKey: 'uiux',
          year: '2025',
          image: '/projects/zein.png',
          tags: ['Mobil UI/UX', 'Mahsulot dizayni', 'Prototip'],
          description:
            "ZEIN tillarni o'rganish mobil ilovasi uchun foydalanuvchiga qulay va jozibador UI/UX dizayn.",
        },
        {
          id: 10,
          title: 'Vaqt Bot UI/UX Dizayn',
          categoryKey: 'bot',
          year: '2025',
          image: '/projects/vaqt.png',
          tags: ['Telegram bot', 'UI/UX dizayn', 'Interfeys'],
          description:
            "Vaqt Bot — namoz vaqtlari va islomiy ma'lumotlar boti uchun maxsus yaratilgan UI/UX dizayn.",
        },
      ],
    },
    footer: {
      ctaTitle: "Loyihangiz bormi? Keling, uni birga yaratamiz.",
      ctaSubtitle:
        "Web-sayt, mobil ilova, UI/UX dizayn, Telegram bot va biznesni avtomatlashtirish xizmatlari bo'yicha biz bilan bog'laning.",
      ctaButton: 'Loyiha boshlash',
      addressLabel: 'Manzil',
      address: 'Chilonzor, Gavhar 122A, Toshkent',
      phoneLabel: 'Telefon',
      phones: ['+998 77 009 60 07', '+998 94 412 56 26'],
      email: 'info@artclub.uz',
      telegram: 'https://t.me/artclub_uzb',
      telegramLabel: '@artclub_uzb',
      rights: '© 2019 - 2026 ARTCLUB.UZ · Barcha huquqlar himoyalangan.',
      madeWith: 'IT, UI/UX va Raqamli Yechimlar Studiyasi.',
    },
    modal: {
      title: 'Loyiha Bo‘yicha Murojaat',
      subtitle: "Loyihangiz haqida qisqacha yozing — jamoamiz tez orada siz bilan bog'lanadi.",
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Sardorbek',
      contactLabel: 'Telefon yoki Telegram',
      contactPlaceholder: '+998 77 009 60 07 yoki @username',
      trackLabel: "Xizmat yo'nalishi",
      tracks: [
        'Web dasturlash',
        'Mobil ilova (iOS/Android)',
        'UI/UX va Brending',
        'Telegram bot / CRM / ERP',
      ],
      messageLabel: 'Loyiha haqida',
      messagePlaceholder: "Loyihangiz maqsadi va talablari haqida qisqacha yozing...",
      submit: 'Yuborish',
      successTitle: "So'rovingiz qabul qilindi!",
      successDesc: "Rahmat! ARTCLUB jamoasi tez orada siz bilan bog'lanadi.",
    },
  },
};
