export type Locale = 'uz' | 'ru' | 'us';

export const LOCALES: readonly { code: Locale; label: string; htmlLang: string; name: string }[] = [
  { code: 'uz', label: 'UZ', htmlLang: 'uz', name: "O'zbek" },
  { code: 'ru', label: 'RU', htmlLang: 'ru', name: 'Русский' },
  { code: 'us', label: 'US', htmlLang: 'en', name: 'English' },
] as const;

export interface UiDictionary {
  nav: {
    brandSub: string;
    projects: string;
    calculator: string;
    about: string;
    blog: string;
    contact: string;
    startProject: string;
    openMenu: string;
    closeMenu: string;
    commandHint: string;
  };
  hero: {
    kicker: string;
    titleBefore: string;
    titleGradient: string;
    titleAfter: string;
    roles: [string, string, string];
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    downloadCv: string;
    codeFilename: string;
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
  };
  showcase: {
    kicker: string;
    headingBefore: string;
    headingGradient: string;
    subheading: string;
    problemLabel: string;
    resultLabel: string;
    scopeLabel: string;
    targetLabel: string;
    impactLabel: string;
    metricLabel: string;
    stackLabel: string;
    viewGithub: string;
    liveDemo: string;
    readCaseStudy: string;
    discussProject: string;
    viewAllProjects: string;
  };
  calculator: {
    kicker: string;
    headingBefore: string;
    headingGradient: string;
    subheading: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    specTitle: string;
    budgetLabel: string;
    timelineLabel: string;
    weeksUnit: string;
    daysUnit: string;
    selectedComplexity: string;
    selectedScale: string;
    selectedAddons: string;
    noAddons: string;
    lockSpecCta: string;
    disclaimer: string;
    solutions: Record<'promo' | 'ecommerce' | 'saas' | 'design-system', string>;
    complexities: Record<'minimalist' | 'interactive' | 'immersive', { title: string; desc: string }>;
    scales: Record<'landing' | 'small' | 'medium' | 'portal', string>;
    addons: Record<'i18n' | 'cms' | 'payments' | 'seo', string>;
  };
  skills: {
    heading: string;
    subheading: string;
  };
  experience: {
    heading: string;
    subheading: string;
  };
  testimonials: {
    heading: string;
    subheading: string;
  };
  footer: {
    kicker: string;
    headingBefore: string;
    headingGradient: string;
    body: string;
    cta: string;
    roleLine: string;
    rights: string;
  };
  projectsPage: {
    heading: string;
    subheading: string;
    showingPrefix: string;
    projectSingular: string;
    projectPlural: string;
    backToAll: string;
    problemHeading: string;
    approachHeading: string;
    buildHeading: string;
    resultHeading: string;
    takeawayLabel: string;
    nextCaseStudy: string;
  };
  aboutPage: {
    kicker: string;
    downloadResume: string;
    contactLink: string;
    philosophyTitle: string;
    learningTitle: string;
    offlineTitle: string;
  };
  blogPage: {
    heading: string;
    subheading: string;
    readArticle: string;
    backToAll: string;
    minRead: string;
  };
  contactPage: {
    kicker: string;
    heading: string;
    subheading: string;
    directEmail: string;
    locationLabel: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    responsePromise: string;
    successPrefix: string;
    errorFallback: string;
  };
  notFound: {
    kicker: string;
    heading: string;
    body: string;
    homeCta: string;
    projectsCta: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    navigateGroup: string;
    projectsGroup: string;
    actionsGroup: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
  };
}

export const dictionaries: Record<Locale, UiDictionary> = {
  us: {
    nav: {
      brandSub: 'Web Architect',
      projects: 'Projects',
      calculator: 'Calculator',
      about: 'About',
      blog: 'Blog',
      contact: 'Contact',
      startProject: 'Start Project',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      commandHint: 'Quick menu',
    },
    hero: {
      kicker: "Hi, I'm Farrux · Open to Senior Roles",
      titleBefore: 'I build ',
      titleGradient: 'production web apps',
      titleAfter: ' that ship fast and scale cleanly.',
      roles: [
        'Full-Stack Developer',
        'React & Next.js Specialist',
        'Open-Source Contributor',
      ],
      lead: 'From PostgreSQL + Prisma backends to 60 FPS React interfaces—engineered with strict TypeScript, technical SEO, and zero runtime bloat. [EDIT ME: Add your signature metric or team impact.]',
      primaryCta: 'View My Work',
      secondaryCta: 'Discuss Project',
      downloadCv: 'Download CV',
      codeFilename: 'kinora/tmdb.server.ts',
      metrics: [
        { value: '60 FPS', label: 'Motion Fluidity' },
        { value: '4 Repos', label: 'Case Studies' },
        { value: '100%', label: 'Strict TypeScript' },
      ],
    },
    showcase: {
      kicker: 'Selected Work · Problem → Architecture → Result',
      headingBefore: 'Software engineered for ',
      headingGradient: 'measurable speed & clarity',
      subheading:
        'Three production repositories inspected by architecture, technical trade-offs, and shipped outcomes.',
      problemLabel: 'Problem',
      resultLabel: 'Result',
      scopeLabel: 'Scope of Work',
      targetLabel: 'Built For',
      impactLabel: 'Outcome',
      metricLabel: 'Key Metric',
      stackLabel: 'Capabilities & Stack',
      viewGithub: 'GitHub Repo',
      liveDemo: 'Live Demo',
      readCaseStudy: 'Read Case Study',
      discussProject: 'Discuss Similar Build',
      viewAllProjects: 'View All Projects',
    },
    calculator: {
      kicker: 'Smart Estimation · Project Scope Calculator',
      headingBefore: 'Estimate scope for your ',
      headingGradient: 'next web product',
      subheading:
        'Select your target architecture below. Estimates update immediately from engineering benchmarks.',
      step1Title: '1. Digital Solution Type',
      step2Title: '2. Interaction & Motion Tier',
      step3Title: '3. Application Scale',
      step4Title: '4. Integrations & SEO',
      specTitle: '01. Specification Summary',
      budgetLabel: 'Estimated Investment',
      timelineLabel: 'Projected Timeline',
      weeksUnit: 'weeks',
      daysUnit: 'working days',
      selectedComplexity: 'Design & Motion',
      selectedScale: 'Scope Volume',
      selectedAddons: 'Active Modules',
      noAddons: 'Core build only',
      lockSpecCta: 'Lock Specification & Inquire',
      disclaimer: '* Indicative estimate. Final scope is confirmed after a 20-minute technical discovery call.',
      solutions: {
        promo: 'Immersive Brand / Promo Site',
        ecommerce: 'Premium Headless Storefront',
        saas: 'Custom Web Service / SaaS',
        'design-system': 'Design System & UI Kit',
      },
      complexities: {
        minimalist: {
          title: 'Clean Minimalist',
          desc: 'Structured typography, crisp hover states',
        },
        interactive: {
          title: 'Fluid Interactive',
          desc: 'Spring physics, micro-interactions, smooth transitions',
        },
        immersive: {
          title: 'Immersive 3D / Cinematic',
          desc: 'Three.js scenes, custom shaders, kinetic scroll',
        },
      },
      scales: {
        landing: '1 Page (High-Impact Landing)',
        small: '2 – 5 Pages',
        medium: '6 – 10 Pages',
        portal: 'Multi-Page Portal / SaaS',
      },
      addons: {
        i18n: 'Multi-language (UZ / RU / EN)',
        cms: 'Custom CMS / Admin Dashboard',
        payments: 'Payment Gateway Integration',
        seo: 'Technical SEO & Analytics Suite',
      },
    },
    skills: {
      heading: 'Technical Stack',
      subheading: 'Focused production mastery over logo clutter—what I ship daily versus supporting tools.',
    },
    experience: {
      heading: 'Engineering Experience',
      subheading: 'Production delivery across Next.js platforms, API boundaries, and interactive frontends.',
    },
    testimonials: {
      heading: 'Endorsements',
      subheading: 'Replace placeholders with verified notes from leads and designers you partnered with.',
    },
    footer: {
      kicker: 'Ready to Ship?',
      headingBefore: 'Ready to build something ',
      headingGradient: 'fast and resilient?',
      body: 'Let’s pair your product goals with strict Next.js architecture, technical SEO, and clean execution.',
      cta: 'Start a Project',
      roleLine: 'Full-Stack Web Architect',
      rights: 'All rights reserved.',
    },
    projectsPage: {
      heading: 'Projects & Repositories',
      subheading: 'Filter by category to inspect live demos, GitHub repositories, and engineering case studies.',
      showingPrefix: 'Showing',
      projectSingular: 'project',
      projectPlural: 'projects',
      backToAll: 'Back to all projects',
      problemHeading: 'The Problem',
      approachHeading: 'The Approach & Trade-offs',
      buildHeading: 'The Build',
      resultHeading: 'The Result & What I Learned',
      takeawayLabel: 'Key Engineering Takeaway',
      nextCaseStudy: 'Next Case Study',
    },
    aboutPage: {
      kicker: 'About Farrux',
      downloadResume: 'Download Resume',
      contactLink: 'Get in Touch',
      philosophyTitle: 'Technical Philosophy',
      learningTitle: 'Currently Exploring',
      offlineTitle: 'Offline',
    },
    blogPage: {
      heading: 'Engineering Notes',
      subheading: 'Field notes on Next.js App Router performance, React 19 architecture, and technical SEO.',
      readArticle: 'Read article',
      backToAll: 'Back to all articles',
      minRead: 'min read',
    },
    contactPage: {
      kicker: 'Contact',
      heading: "Let's build something fast and reliable.",
      subheading: 'Looking for a senior full-stack engineer or technical partner? Send a brief below.',
      directEmail: 'Direct Email',
      locationLabel: 'Location & Availability',
      nameLabel: 'Name',
      emailLabel: 'Email',
      messageLabel: 'Project Brief / Message',
      namePlaceholder: 'Elena Rostova',
      emailPlaceholder: 'elena@company.com',
      messagePlaceholder: 'Tell me about your product goals, timeline, or role...',
      submit: 'Send Message',
      sending: 'Sending...',
      responsePromise: 'I usually reply within 24 hours.',
      successPrefix: 'Thanks',
      errorFallback: 'Could not send message right now. Please email directly.',
    },
    notFound: {
      kicker: '404 · Route Not Found',
      heading: 'This route did not make it to production.',
      body: 'The page may have moved or the URL contains a typo. Return home or browse active repositories.',
      homeCta: 'Return Home',
      projectsCta: 'Browse Projects',
    },
    commandPalette: {
      placeholder: 'Jump to page, repository, or action...',
      empty: 'No matching routes or repositories.',
      navigateGroup: 'Pages',
      projectsGroup: 'Repositories',
      actionsGroup: 'Productivity Actions',
      copyEmail: 'Copy Direct Email',
      copiedEmail: 'Email Copied!',
      downloadCv: 'Download PDF Resume',
    },
  },
  ru: {
    nav: {
      brandSub: 'Web Architect',
      projects: 'Проекты',
      calculator: 'Калькулятор',
      about: 'Обо мне',
      blog: 'Блог',
      contact: 'Контакты',
      startProject: 'Обсудить проект',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      commandHint: 'Поиск',
    },
    hero: {
      kicker: 'Привет, я Farrux · Открыт к Senior-ролям',
      titleBefore: 'Создаю ',
      titleGradient: 'быстрые веб-продукты',
      titleAfter: ', которые держат нагрузку.',
      roles: [
        'Full-Stack Разработчик',
        'Специалист по React и Next.js',
        'Open-Source Разработчик',
      ],
      lead: 'От бэкендов на PostgreSQL + Prisma до интерфейсов со стабильными 60 FPS — строгий TypeScript, техническое SEO и чистая архитектура без лишнего кода. [EDIT ME: Добавьте ваш ключевой карьерный результат.]',
      primaryCta: 'Смотреть работы',
      secondaryCta: 'Обсудить проект',
      downloadCv: 'Скачать CV',
      codeFilename: 'kinora/tmdb.server.ts',
      metrics: [
        { value: '60 FPS', label: 'Плавность' },
        { value: '4 Кейса', label: 'В продакшене' },
        { value: '100%', label: 'TypeScript' },
      ],
    },
    showcase: {
      kicker: 'Избранные кейсы · Проблема → Архитектура → Результат',
      headingBefore: 'Проекты, созданные для ',
      headingGradient: 'скорости и надёжности',
      subheading:
        'Три ключевых репозитория с разбором проблемы, принятых архитектурных компромиссов и итогового результата.',
      problemLabel: 'Проблема',
      resultLabel: 'Результат',
      scopeLabel: 'Спектр работ',
      targetLabel: 'Назначение',
      impactLabel: 'Эффект',
      metricLabel: 'Ключевая метрика',
      stackLabel: 'Стек и ключевые решения',
      viewGithub: 'GitHub',
      liveDemo: 'Live-демо',
      readCaseStudy: 'Разбор кейса',
      discussProject: 'Обсудить проект',
      viewAllProjects: 'Все проекты',
    },
    calculator: {
      kicker: 'Смарт-оценка · Калькулятор проекта',
      headingBefore: 'Оцените бюджет ',
      headingGradient: 'будущего продукта',
      subheading:
        'Выберите ключевые параметры ниже. Калькулятор мгновенно рассчитывает ориентировочную стоимость и сроки разработки.',
      step1Title: '1. Тип цифрового решения',
      step2Title: '2. Сложность интерактива',
      step3Title: '3. Масштаб структуры',
      step4Title: '4. Интеграции и SEO',
      specTitle: '01. Спецификация',
      budgetLabel: 'Ориентировочный бюджет',
      timelineLabel: 'Приблизительные сроки',
      weeksUnit: 'недель',
      daysUnit: 'рабочих дней',
      selectedComplexity: 'Сложность дизайна',
      selectedScale: 'Объём страниц',
      selectedAddons: 'Доп. модули',
      noAddons: 'Базовая комплектация',
      lockSpecCta: 'Зафиксировать спецификацию',
      disclaimer: '* Смета ориентировочная. Точная стоимость фиксируется после технического брифа.',
      solutions: {
        promo: 'Иммерсивный промо-сайт',
        ecommerce: 'Премиум Headless E-Commerce',
        saas: 'Индивидуальный веб-сервис / SaaS',
        'design-system': 'Брендинг и дизайн-система',
      },
      complexities: {
        minimalist: {
          title: 'Clean Minimalist',
          desc: 'Чёткая типографика, аккуратные состояния наведения',
        },
        interactive: {
          title: 'Fluid Interactive',
          desc: 'Пружинные анимации, микро-интерактивы',
        },
        immersive: {
          title: 'Immersive 3D / Cinematic',
          desc: 'Three.js сцены, шейдеры, кинетический скролл',
        },
      },
      scales: {
        landing: '1 страница (Лендинг)',
        small: '2 – 5 страниц',
        medium: '6 – 10 страниц',
        portal: 'Многостраничный портал / SaaS',
      },
      addons: {
        i18n: 'Мультиязычность (UZ / RU / EN)',
        cms: 'Кастомная CMS / Админ-панель',
        payments: 'Интеграция платёжных шлюзов',
        seo: 'Полное техническое SEO и аналитика',
      },
    },
    skills: {
      heading: 'Технологический стек',
      subheading: 'Честное разделение на ежедневный стек продакшена и вспомогательные инструменты.',
    },
    experience: {
      heading: 'Опыт разработки',
      subheading: 'Проектирование Next.js-платформ, границ данных API и быстрых фронтендов.',
    },
    testimonials: {
      heading: 'Рекомендации',
      subheading: 'Замените плейсхолдеры на реальные отзывы руководителей и дизайнеров.',
    },
    footer: {
      kicker: 'Готовы к запуску?',
      headingBefore: 'Создадим быстрый и ',
      headingGradient: 'надёжный продукт?',
      body: 'Объединим ваши бизнес-цели с архитектурой Next.js, техническим SEO и чистым TypeScript.',
      cta: 'Связаться со мной',
      roleLine: 'Full-Stack Web Architect',
      rights: 'Все права защищены.',
    },
    projectsPage: {
      heading: 'Проекты и репозитории',
      subheading: 'Фильтруйте по категории, изучайте живые демо, код на GitHub и инженерные разборы.',
      showingPrefix: 'Показано',
      projectSingular: 'проект',
      projectPlural: 'проекта',
      backToAll: 'Назад ко всем проектам',
      problemHeading: 'Проблема и контекст',
      approachHeading: 'Архитектурный подход и компромиссы',
      buildHeading: 'Детали реализации',
      resultHeading: 'Результат и выводы',
      takeawayLabel: 'Ключевой инженерный вывод',
      nextCaseStudy: 'Следующий кейс',
    },
    aboutPage: {
      kicker: 'О разработчике',
      downloadResume: 'Скачать резюме',
      contactLink: 'Связаться',
      philosophyTitle: 'Инженерная философия',
      learningTitle: 'Сейчас изучаю',
      offlineTitle: 'Вне кода',
    },
    blogPage: {
      heading: 'Инженерные заметки',
      subheading: 'Статьи о производительности Next.js App Router, React 19 и техническом SEO.',
      readArticle: 'Читать статью',
      backToAll: 'Ко всем статьям',
      minRead: 'мин чтения',
    },
    contactPage: {
      kicker: 'Контакты',
      heading: 'Создадим быстрый и надёжный продукт.',
      subheading: 'Ищете опытного full-stack разработчика или технического партнёра? Оставьте заявку ниже.',
      directEmail: 'Прямая почта',
      locationLabel: 'Локация и статус',
      nameLabel: 'Имя',
      emailLabel: 'Email',
      messageLabel: 'Описание задачи',
      namePlaceholder: 'Алексей Морозов',
      emailPlaceholder: 'alexey@company.com',
      messagePlaceholder: 'Расскажите о проекте, сроках или позиции...',
      submit: 'Отправить сообщение',
      sending: 'Отправка...',
      responsePromise: 'Обычно отвечаю в течение 24 часов.',
      successPrefix: 'Спасибо',
      errorFallback: 'Не удалось отправить сообщение. Напишите напрямую на почту.',
    },
    notFound: {
      kicker: '404 · Страница не найдена',
      heading: 'Этот маршрут не попал в продакшен.',
      body: 'Возможно, адрес изменился или содержит опечатку. Вернитесь на главную или откройте проекты.',
      homeCta: 'На главную',
      projectsCta: 'Смотреть проекты',
    },
    commandPalette: {
      placeholder: 'Перейти к странице, репозиторию или действию...',
      empty: 'Ничего не найдено.',
      navigateGroup: 'Страницы',
      projectsGroup: 'Репозитории',
      actionsGroup: 'Быстрые действия',
      copyEmail: 'Скопировать Email',
      copiedEmail: 'Email скопирован!',
      downloadCv: 'Скачать резюме (PDF)',
    },
  },
  uz: {
    nav: {
      brandSub: 'Web Architect',
      projects: 'Loyihalar',
      calculator: 'Kalkulyator',
      about: 'Men haqimda',
      blog: 'Blog',
      contact: 'Aloqa',
      startProject: 'Bog‘lanish',
      openMenu: 'Menyuni ochish',
      closeMenu: 'Menyuni yopish',
      commandHint: 'Tezkor menyu',
    },
    hero: {
      kicker: 'Salom, men Farrux · Senior Muhandis',
      titleBefore: 'Men ',
      titleGradient: 'tezkor veb-mahsulotlar',
      titleAfter: ' arxitekturasini yarataman.',
      roles: [
        'Full-Stack Dasturchi',
        'React va Next.js Mutaxassisi',
        'Open-Source Muallifi',
      ],
      lead: 'PostgreSQL + Prisma backenddan 60 FPS React interfeyslarigacha — qat’iy TypeScript, texnik SEO va ortiqcha yuklamasiz toza kod. [EDIT ME: Asosiy natijangizni kiriting.]',
      primaryCta: 'Ishlarni ko‘rish',
      secondaryCta: 'Loyihani muhokama qilish',
      downloadCv: 'CV yuklab olish',
      codeFilename: 'kinora/tmdb.server.ts',
      metrics: [
        { value: '60 FPS', label: 'Tezlik' },
        { value: '4 Loyiha', label: 'Tahlillar' },
        { value: '100%', label: 'TypeScript' },
      ],
    },
    showcase: {
      kicker: 'Tanlangan ishlar · Muammo → Arxitektura → Natija',
      headingBefore: 'Tezlik va barqarorlik uchun ',
      headingGradient: 'qurilgan dasturlar',
      subheading:
        'Uchta asosiy repozitoriy: hal qilingan muammo, arxitektura qarorlari va erishilgan natijalar.',
      problemLabel: 'Muammo',
      resultLabel: 'Natija',
      scopeLabel: 'Ish ko‘lami',
      targetLabel: 'Maqsad',
      impactLabel: 'Samarasi',
      metricLabel: 'Asosiy ko‘rsatkich',
      stackLabel: 'Texnologiyalar va yechimlar',
      viewGithub: 'GitHub',
      liveDemo: 'Jonli demo',
      readCaseStudy: 'Batafsil tahlil',
      discussProject: 'Loyiha muhokamasi',
      viewAllProjects: 'Barcha loyihalar',
    },
    calculator: {
      kicker: 'Aqlli baholash · Loyiha kalkulyatori',
      headingBefore: 'Keyingi mahsulotingiz ',
      headingGradient: 'byudjetini hisoblang',
      subheading:
        'Quyidagi parametrlarni tanlang. Kalkulyator muhandislik standartlari asosida taxminiy smeta va muddatni ko‘rsatadi.',
      step1Title: '1. Raqamli yechim turi',
      step2Title: '2. Interaktivlik va animatsiya darajasi',
      step3Title: '3. Sahifalar hajmi',
      step4Title: '4. Qo‘shimcha modullar va SEO',
      specTitle: '01. Spetsifikatsiya',
      budgetLabel: 'Taxminiy byudjet',
      timelineLabel: 'Taxminiy muddat',
      weeksUnit: 'hafta',
      daysUnit: 'ish kuni',
      selectedComplexity: 'Dizayn murakkabligi',
      selectedScale: 'Sahifalar hajmi',
      selectedAddons: 'Qo‘shimcha modullar',
      noAddons: 'Asosiy to‘plam',
      lockSpecCta: 'Spetsifikatsiyani band qilish',
      disclaimer: '* Narx taxminiy hisoblanadi. Yakuniy smeta texnik topshiriqdan so‘ng tasdiqlanadi.',
      solutions: {
        promo: 'Immersiv promo-sayt',
        ecommerce: 'Premium Headless E-Commerce',
        saas: 'Individual veb-servis / SaaS',
        'design-system': 'Brending va dizayn tizimi',
      },
      complexities: {
        minimalist: {
          title: 'Clean Minimalist',
          desc: 'Aniq tipografiya, toza hover holatlari',
        },
        interactive: {
          title: 'Fluid Interactive',
          desc: 'Prujinali animatsiyalar, mikro-interaksiyalar',
        },
        immersive: {
          title: 'Immersive 3D / Cinematic',
          desc: 'Three.js sahnalar, shaderlar, kinetik skroll',
        },
      },
      scales: {
        landing: '1 sahifa (Lending)',
        small: '2 – 5 sahifa',
        medium: '6 – 10 sahifa',
        portal: 'Ko‘p sahifali portal / SaaS',
      },
      addons: {
        i18n: 'Ko‘p tillilik (UZ / RU / EN)',
        cms: 'Maxsus CMS / Admin-panel',
        payments: 'To‘lov tizimlari integratsiyasi',
        seo: 'To‘liq texnik SEO va analitika',
      },
    },
    skills: {
      heading: 'Texnologik Stek',
      subheading: 'Kundalik ishlab chiqarishda qo‘llaniladigan asosiy texnologiyalar va yordamchi vositalar.',
    },
    experience: {
      heading: 'Ish Tajribasi',
      subheading: 'Next.js platformalari, API chegaralari va tezkor interfeyslar bo‘yicha tajriba.',
    },
    testimonials: {
      heading: 'Tavsiyalar',
      subheading: 'Hamkorlik qilgan rahbar va dizaynerlarning haqiqiy fikrlarini kiriting.',
    },
    footer: {
      kicker: 'Boshlashga tayyormisiz?',
      headingBefore: 'Tezkor va ishonchli ',
      headingGradient: 'mahsulot yaratamizmi?',
      body: 'Biznes maqsadlaringizni kuchli Next.js arxitekturasi, texnik SEO va toza TypeScript bilan birlashtiramiz.',
      cta: 'Loyihani boshlash',
      roleLine: 'Full-Stack Web Architect',
      rights: 'Barcha huquqlar himoyalangan.',
    },
    projectsPage: {
      heading: 'Loyihalar va Repozitoriylar',
      subheading: 'Kategoriya bo‘yicha saralang, jonli demolarni va GitHub kodlarini ko‘zdan kechiring.',
      showingPrefix: 'Ko‘rsatilmoqda:',
      projectSingular: 'loyiha',
      projectPlural: 'loyiha',
      backToAll: 'Barcha loyihalarga qaytish',
      problemHeading: 'Muammo va kontekst',
      approachHeading: 'Arxitektura yondashuvi',
      buildHeading: 'Texnik tafsilotlar',
      resultHeading: 'Natija va xulosalar',
      takeawayLabel: 'Asosiy muhandislik xulosasi',
      nextCaseStudy: 'Keyingi loyiha',
    },
    aboutPage: {
      kicker: 'Farrux haqida',
      downloadResume: 'Rezyumeni yuklash',
      contactLink: 'Bog‘lanish',
      philosophyTitle: 'Texnik falsafa',
      learningTitle: 'Hozir o‘rganayotganlarim',
      offlineTitle: 'Kundan tashqari',
    },
    blogPage: {
      heading: 'Muhandislik maqolalari',
      subheading: 'Next.js App Router tezligi, React 19 arxitekturasi va texnik SEO haqida qaydlari.',
      readArticle: 'Maqolani o‘qish',
      backToAll: 'Barcha maqolalarga',
      minRead: 'daqiqa o‘qish',
    },
    contactPage: {
      kicker: 'Aloqa',
      heading: 'Tez va ishonchli mahsulot yaratamiz.',
      subheading: 'Tajribali full-stack dasturchi yoki texnik hamkor kerakmi? Quyida xabar qoldiring.',
      directEmail: 'To‘g‘ridan-to‘g‘ri Email',
      locationLabel: 'Joylashuv va holat',
      nameLabel: 'Ism',
      emailLabel: 'Email',
      messageLabel: 'Loyiha haqida qisqacha',
      namePlaceholder: 'Sardor Karimov',
      emailPlaceholder: 'sardor@company.uz',
      messagePlaceholder: 'Loyiha maqsadi, muddati yoki vakansiya haqida yozing...',
      submit: 'Xabar yuborish',
      sending: 'Yuborilmoqda...',
      responsePromise: 'Odatda 24 soat ichida javob beraman.',
      successPrefix: 'Rahmat',
      errorFallback: 'Xabar yuborishda xatolik. To‘g‘ridan-to‘g‘ri email yuboring.',
    },
    notFound: {
      kicker: '404 · Sahifa topilmadi',
      heading: 'Bu sahifa ishlab chiqarishga yetib bormagan.',
      body: 'Manzil o‘zgargan yoki xato kiritilgan bo‘lishi mumkin. Bosh sahifaga qayting.',
      homeCta: 'Bosh sahifa',
      projectsCta: 'Loyihalar',
    },
    commandPalette: {
      placeholder: 'Sahifa, repozitoriy yoki amalni qidiring...',
      empty: 'Mos natija topilmadi.',
      navigateGroup: 'Sahifalar',
      projectsGroup: 'Repozitoriylar',
      actionsGroup: 'Tezkor amallar',
      copyEmail: 'Email manzilni nusxalash',
      copiedEmail: 'Email nusxalandi!',
      downloadCv: 'Rezyumeni yuklash (PDF)',
    },
  },
};
