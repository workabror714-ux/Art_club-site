export const translations = {
  en: {
    brand: 'Art Club',
    nav: {
      home: 'Home',
      services: 'Studios',
      works: 'Works',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      badge: 'Creative Art Studio',
      titleLine1: 'Your Creative',
      titleLine2: 'Art Studio',
      titleLine3: 'On Demand',
      sideNoteTop: 'From sketch',
      sideNoteBottom: 'to exhibition',
      subtitle:
        'From concept to exhibition, we guide your artistic vision—combining classical mastery, digital art, and expressive motion that audiences genuinely feel.',
      ctaSecondary: 'Explore Studios',
      ctaPrimary: 'Join Art Club',
      disciplines: ['PAINTING', 'ART DIRECTION', 'MOTION'],
      socialLabel: 'SOCIAL PRESENCE',
      scrollDown: 'Scroll down',
      statsBottom: [
        {
          label: 'Artworks Viewed',
          value: 3,
          suffix: 'M+',
          type: 'avatars',
        },
        {
          label: 'Skill Growth',
          value: 95,
          suffix: '%',
          type: 'sparkline',
        },
        {
          label: 'Member Retention',
          value: 88,
          suffix: '%',
          type: 'sparkline-crimson',
        },
      ],
      rightCardTop: {
        tagLeft: 'Art Club',
        tagRight: '2026',
        value: 230,
        suffix: '+',
        caption: 'Exhibitions & artworks curated worldwide',
      },
      rightCardBottom: {
        value: 400,
        suffix: '+',
        caption: 'Active Artists & Partners',
        cta: 'Book a session',
      },
    },
    about: {
      badge: 'About Us',
      statementBefore: 'We ',
      statementRed1: 'create',
      statementMid1: ' and curate ',
      statementRed2: 'art experiences',
      statementMid2: ' with people at the core, ensuring every ',
      statementRed3: 'work inspires',
      statementAfter: ' real human emotions.',
      leftCard: {
        status: 'Open for creative workshops & residencies',
        locationPrefix: 'Based in ',
        locationHighlight: 'Tashkent, Uzbekistan',
        cta: 'Start a Project',
      },
      rightTopCard: {
        description:
          'Trusted by 120+ emerging artists & galleries across 4 creative disciplines — taking concepts from sketch to gallery showcase in 8–10 weeks.',
        value: 120,
        suffix: '+',
      },
      testimonial: {
        quote:
          'Great art feels effortless—because every brushstroke, light study, and mentor critique behind it is intentional.',
        author: 'Azizbek Karimov',
        role: "Art Club's Creative Lead",
      },
    },
    marquee: {
      label: 'Trusted by 100+ galleries & studios',
    },
    services: {
      badge: 'Studios & Programs',
      titleLine1: 'End-to-End',
      titleLine2: 'Art Programs',
      description:
        'We turn raw creative ideas into museum-grade pieces and living portfolios—blending mentorship, fine technique, and experimental digital craft.',
      items: [
        {
          id: '01',
          title: 'Visual Direction & Concepting',
          subtitle:
            'Discover your visual voice and build a cohesive, unmistakable artistic identity.',
          tags: ['Moodboarding', 'Color Alchemy', 'Portfolio Curation'],
        },
        {
          id: '02',
          title: 'Oil, Acrylic & Fine Painting',
          subtitle:
            'Master light, anatomy, texture, and bold contemporary brushwork in guided studio sessions.',
          tags: ['Live Model Study', 'Impasto & Glazing', 'Canvas Critique'],
        },
        {
          id: '03',
          title: 'Digital Art, 3D & Motion',
          subtitle:
            'Fuse sculptural 3D forms, kinetic typography, and atmospheric shaders into living artworks.',
          tags: ['3D Sculpting', 'Kinetic Shaders', 'Interactive Visuals'],
        },
        {
          id: '04',
          title: 'Exhibitions & Gallery Launches',
          subtitle:
            'Showcase finished series in seasonal group exhibitions, pop-ups, and curated print drops.',
          tags: ['Curatorial Setup', 'Print Editions', 'Collector Nights'],
        },
      ],
    },
    works: {
      badge: 'Selected Works',
      title: 'Featured Club Exhibitions',
      subtitle: 'Click any piece to inspect details and studio process.',
      filters: ['All', 'Painting', '3D & Motion', 'Installation'],
      items: [
        {
          id: 1,
          title: 'Bioluminescent Drift',
          artist: 'Madina Rakhimova',
          category: '3D & Motion',
          year: '2026',
          image: '/images/hero-jellyfish.jpg',
          description:
            'A generative crimson light study exploring organic fluid dynamics and deep-sea bioluminescence.',
        },
        {
          id: 2,
          title: 'Crimson Impasto IV',
          artist: 'Sardor Alimov',
          category: 'Painting',
          year: '2026',
          image: '/images/work-crimson-abstract.jpg',
          description:
            'Layered scarlet oil pigments and obsidian palette-knife textures created during our winter residency.',
        },
        {
          id: 3,
          title: 'Scarlet Resonance',
          artist: 'Studio Collective',
          category: 'Installation',
          year: '2025',
          image: '/images/work-neon-sculpture.jpg',
          description:
            'Sculptural glass and crimson neon refraction installation exhibited at the Tashkent Night Gallery.',
        },
        {
          id: 4,
          title: 'Darkroom Sessions',
          artist: 'Art Club Mentors',
          category: 'Painting',
          year: '2026',
          image: '/images/studio-red.jpg',
          description:
            'Late-night collaborative mural and monochrome-red lighting study with 14 resident artists.',
        },
      ],
    },
    plans: {
      badge: 'Membership',
      title: 'Join the Studio Rhythm',
      subtitle: 'Flexible creative passes for hobbyists, resident artists, and studio teams.',
      cta: 'Reserve Spot',
      items: [
        {
          name: 'Open Studio Pass',
          price: '$45',
          period: '/month',
          highlight: false,
          desc: 'Weekly access to easels, lighting rigs, and community critiques.',
          perks: [
            '4 open studio sessions / month',
            'Basic acrylic & charcoal supplies',
            'Friday evening gallery talks',
          ],
        },
        {
          name: 'Resident Creator',
          price: '$110',
          period: '/month',
          highlight: true,
          desc: 'Full mentorship track from raw sketch to seasonal gallery exhibition.',
          perks: [
            'Unlimited studio access (24/7 key)',
            '1-on-1 mentor art direction',
            '3D & Motion workstation hours',
            'Guaranteed spot in seasonal exhibition',
          ],
        },
        {
          name: 'Private Atelier',
          price: '$240',
          period: '/month',
          highlight: false,
          desc: 'Dedicated creative bay and custom curatorial production support.',
          perks: [
            'Private workspace & storage locker',
            'Professional artwork photography',
            'Custom portfolio & collector intro',
          ],
        },
      ],
    },
    footer: {
      ctaTitle: 'Ready to create something unforgettable?',
      ctaSubtitle: 'Book a studio tour, join a sprint workshop, or collaborate with our residents.',
      ctaButton: 'Book a Session',
      rights: '© 2026 Art Club Studio. All rights reserved.',
      madeWith: 'Crafted with crimson energy & motion.',
    },
    modal: {
      title: 'Book a Studio Session',
      subtitle: 'Tell us what you want to create and our mentors will get back within 24 hours.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jasur Bek',
      contactLabel: 'Telegram or Email',
      contactPlaceholder: '@username or email@domain.com',
      trackLabel: 'Preferred Track',
      tracks: ['Fine Painting', 'Digital & 3D Motion', 'Exhibition Residency', 'Open Studio Tour'],
      messageLabel: 'Creative Goal',
      messagePlaceholder: 'Tell us briefly about your project or skill level...',
      submit: 'Send Request',
      successTitle: 'Request Received!',
      successDesc: 'Welcome to Art Club. Our studio coordinator will reach out shortly.',
    },
  },
  uz: {
    brand: 'Art Club',
    nav: {
      home: 'Bosh sahifa',
      services: "Yo'nalishlar",
      works: 'Asarlar',
      about: 'Biz haqimizda',
      contact: 'Aloqa',
      menu: 'Menyu',
      close: 'Yopish',
    },
    hero: {
      badge: "Kreativ San'at Klubi",
      titleLine1: 'Sizning Kreativ',
      titleLine2: "San'at Klubingiz",
      titleLine3: 'Har Doim',
      sideNoteTop: "G'oyadan",
      sideNoteBottom: "ko'rgazmagacha",
      subtitle:
        "Birinchi chizgidan katta ko'rgazmagacha biz sizning ijodiy qarashingizni shakllantiramiz — klassik mahorat, raqamli san'at va jonli animatsiyani uyg'unlashtirib.",
      ctaSecondary: "Yo'nalishlarni ko'rish",
      ctaPrimary: "Klubga qo'shilish",
      disciplines: ['RANGTASVIR', 'ART DIREKSHN', 'ANIMATSIYA'],
      socialLabel: 'IJTIMOIY TARMOQ',
      scrollDown: 'Pastga suring',
      statsBottom: [
        {
          label: 'Tomoshabinlar',
          value: 3,
          suffix: 'M+',
          type: 'avatars',
        },
        {
          label: "Mahorat o'sishi",
          value: 95,
          suffix: '%',
          type: 'sparkline',
        },
        {
          label: "Doimiy a'zolar",
          value: 88,
          suffix: '%',
          type: 'sparkline-crimson',
        },
      ],
      rightCardTop: {
        tagLeft: 'Art Club',
        tagRight: '2026',
        value: 230,
        suffix: '+',
        caption: "Xalqaro ko'rgazma va yaratilgan asarlar",
      },
      rightCardBottom: {
        value: 400,
        suffix: '+',
        caption: "Faol rassomlar va hamkorlar",
        cta: 'Darsga yozilish',
      },
    },
    about: {
      badge: 'Biz haqimizda',
      statementBefore: 'Biz insonlarni markazga qo‘ygan holda ',
      statementRed1: "san'at asarlari",
      statementMid1: ' va ',
      statementRed2: 'kreativ muhit',
      statementMid2: ' yaratamiz — har bir asar haqiqiy ',
      statementRed3: "ilhom bag'ishlashi",
      statementAfter: ' uchun.',
      leftCard: {
        status: 'Kreativ master-klasslar va rezidensiya uchun ochiq',
        locationPrefix: 'Manzil: ',
        locationHighlight: "Toshkent, O'zbekiston",
        cta: 'Loyiha boshlash',
      },
      rightTopCard: {
        description:
          "4 ta kreativ yo'nalish bo'yicha 120+ rassom va galereyalar ishonchi — g'oyadan tayyor ko'rgazmagacha 8–10 haftada.",
        value: 120,
        suffix: '+',
      },
      testimonial: {
        quote:
          "Haqiqiy san'at oson yaratilgandek ko'rinadi — chunki uning ortidagi har bir chiziq, yorug'lik va ustoz mehnati puxta o'ylangan.",
        author: 'Azizbek Karimov',
        role: 'Art Club Badiiy Rahbari',
      },
    },
    marquee: {
      label: '100+ galereya va studiyalar ishonchi',
    },
    services: {
      badge: "Studiyalar va Dasturlar",
      titleLine1: "To'liq Siklli",
      titleLine2: "San'at Dasturlari",
      description:
        "Xomaki g'oyalarni galereya darajasidagi asarlar va kuchli portfolioga aylantiramiz — mentorlik, klassik texnika va raqamli ijod bir joyda.",
      items: [
        {
          id: '01',
          title: 'Vizual Yo‘nalish va Konsept',
          subtitle:
            "O'zingizga xos badiiy uslubni toping va esda qolarli vizual portfolio yarating.",
          tags: ['Moodboarding', 'Ranglar nazariyasi', 'Portfolio tuzish'],
        },
        {
          id: '02',
          title: 'Moybo‘yoq, Akril va Rangtasvir',
          subtitle:
            "Studiyada jonli mashg'ulotlar orqali yorug'lik, anatomiya va zamonaviy mo'yqalam texnikasini o'rganing.",
          tags: ['Jonli natura', 'Faktura va rang', 'Mentor tahlili'],
        },
        {
          id: '03',
          title: "Raqamli San'at, 3D va Motion",
          subtitle:
            "Haykaltaroshlik 3D shakllari, kinetik tipografiya va yorug'lik effektlarini jonli san'atga aylantiring.",
          tags: ['3D Haykaltaroshlik', 'Kinetik animatsiya', 'Interaktiv vizual'],
        },
        {
          id: '04',
          title: "Ko'rgazmalar va Galereya",
          subtitle:
            "Tayyor asarlar seriyasini mavsumiy ko'rgazmalar, pop-ap tadbirlar va bosma nashrlarda namoyish eting.",
          tags: ['Ko‘rgazma tashkili', 'Print nashrlar', 'Kolleksioner kechalari'],
        },
      ],
    },
    works: {
      badge: 'Tanlangan Asarlar',
      title: "Klub Ko'rgazma Namunalari",
      subtitle: "Batafsil ma'lumot va jarayonni ko'rish uchun istalgan asarni bosing.",
      filters: ['Barchasi', 'Rangtasvir', '3D va Motion', 'Installyatsiya'],
      items: [
        {
          id: 1,
          title: 'Bioluminescent Drift',
          artist: 'Madina Rakhimova',
          category: '3D va Motion',
          year: '2026',
          image: '/images/hero-jellyfish.jpg',
          description:
            "Chuqur dengiz nurlanishi va organik harakat dinamikasini o'rganuvchi qizil nurli generativ asar.",
        },
        {
          id: 2,
          title: 'Crimson Impasto IV',
          artist: 'Sardor Alimov',
          category: 'Rangtasvir',
          year: '2026',
          image: '/images/work-crimson-abstract.jpg',
          description:
            "Qishki rezidensiya davomida qatlamli qizil moybo'yoq va mastixin yordamida yaratilgan abstrakt asar.",
        },
        {
          id: 3,
          title: 'Scarlet Resonance',
          artist: 'Studio Collective',
          category: 'Installyatsiya',
          year: '2025',
          image: '/images/work-neon-sculpture.jpg',
          description:
            "Toshkent tungi galereyasida namoyish etilgan shisha va qizil neon nurli haykaltaroshlik installyatsiyasi.",
        },
        {
          id: 4,
          title: 'Qorong‘u Xona Sessiyasi',
          artist: 'Art Club Ustozlari',
          category: 'Rangtasvir',
          year: '2026',
          image: '/images/studio-red.jpg',
          description:
            "14 nafar rezident rassom bilan qizil studiya yorug'ligida o'tkazilgan tungi ijodiy laboratoriya.",
        },
      ],
    },
    plans: {
      badge: "A'zolik Tariflari",
      title: 'Studiya Ritmiga Qo‘shiling',
      subtitle: "Havaskorlar, doimiy rassomlar va kreativ jamoalar uchun qulay tariflar.",
      cta: 'Joy band qilish',
      items: [
        {
          name: 'Ochiq Studiya',
          price: '$45',
          period: '/oyiga',
          highlight: false,
          desc: "Haftalik molbertlar, studiya yorug'ligi va jamoaviy tahlillarga kirish.",
          perks: [
            'Oyiga 4 ta ochiq studiya sessiyasi',
            'Asosiy akril va ko‘mir materiallari',
            'Juma kungi galereya suhbatlari',
          ],
        },
        {
          name: 'Rezident Ijodkor',
          price: '$110',
          period: '/oyiga',
          highlight: true,
          desc: "Xomaki eskizdan mavsumiy ko'rgazmagacha to'liq mentorlik dasturi.",
          perks: [
            'Cheksiz studiya kirishi (24/7)',
            '1-ga-1 badiiy rahbar maslahati',
            '3D va Motion kompyuter zali',
            "Mavsumiy ko'rgazmada kafolatlangan o'rin",
          ],
        },
        {
          name: 'Shaxsiy Atelye',
          price: '$240',
          period: '/oyiga',
          highlight: false,
          desc: "Alohida ijodiy hudud va ko'rgazma-prodyuserlik ko'magi.",
          perks: [
            'Shaxsiy ish stoli va saqlash joyi',
            'Asarlarni professional suratga olish',
            'Shaxsiy portfolio va kolleksionerlar bilan tanishuv',
          ],
        },
      ],
    },
    footer: {
      ctaTitle: "Unutilmas san'at asari yaratishga tayyormisiz?",
      ctaSubtitle: "Studiyaga tashrif buyuring, intensiv kursga yoziling yoki rezidentlarimiz bilan hamkorlik qiling.",
      ctaButton: 'Sessiyaga yozilish',
      rights: '© 2026 Art Club Studio. Barcha huquqlar himoyalangan.',
      madeWith: 'Qizil energiya va jonli harakat bilan yaratildi.',
    },
    modal: {
      title: 'Studiya Sessiyasiga Yozilish',
      subtitle: "Nima yaratmoqchi ekanligingizni yozing — kuratorlarimiz 24 soat ichida javob berishadi.",
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Jasurbek',
      contactLabel: 'Telegram yoki Email',
      contactPlaceholder: '@username yoki email@domain.com',
      trackLabel: "Yo'nalishni tanlang",
      tracks: ['Rangtasvir', 'Raqamli va 3D Motion', "Ko'rgazma rezidensiyasi", 'Studiya sayohati'],
      messageLabel: 'Ijodiy maqsadingiz',
      messagePlaceholder: "Loyihangiz yoki tajriba darajangiz haqida qisqacha yozing...",
      submit: "So'rov yuborish",
      successTitle: "So'rovingiz qabul qilindi!",
      successDesc: "Art Club'ga xush kelibsiz. Tez orada studiya koordinatori siz bilan bog'lanadi.",
    },
  },
};
