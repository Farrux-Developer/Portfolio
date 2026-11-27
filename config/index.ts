import type { Locale } from './i18n';

export type ProjectCategory = 'Full-stack' | 'Frontend' | 'Tools';

export interface LocalizedText {
  us: string;
  ru: string;
  uz: string;
}

export interface BuildDetail {
  title: LocalizedText;
  description: LocalizedText;
  code?: {
    filename: string;
    language: string;
    snippet: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  subtitle: LocalizedText;
  category: ProjectCategory;
  classTag: LocalizedText;
  typeTag: LocalizedText;
  year: string;
  role: LocalizedText;
  featured: boolean;
  summary: LocalizedText;
  problemSummary: LocalizedText;
  resultSummary: LocalizedText;
  scopeNote: LocalizedText;
  targetNote: LocalizedText;
  impactNote: LocalizedText;
  highlightMetric: { value: string; label: LocalizedText };
  capabilities: LocalizedText[];
  metrics: { label: LocalizedText; value: string }[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  imageAlt: string;
  caseStudy: {
    problem: LocalizedText;
    approach: LocalizedText;
    tradeoffs: LocalizedText[];
    buildDetails: BuildDetail[];
    result: LocalizedText;
    learnings: LocalizedText;
  };
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  context: LocalizedText;
  items: { name: string; icon: string }[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: string;
  period: string;
  achievements: LocalizedText[];
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  organization: string;
}

export function pickLocale(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.us;
}

export const siteConfig = {
  name: 'Farrux',
  brandMark: 'FARRUX',
  githubUsername: 'Farrux-Developer',
  // [EDIT ME]: Replace with your custom production domain when connected on Vercel
  siteUrl: process.env.APP_URL || 'https://core-code-rho.vercel.app',
  title: 'Farrux — Full-Stack Web Architect · UMOMAX, KINORA & RepoAudit',
  description:
    'Portfolio of Farrux (Farrux-Developer): production Next.js, TypeScript, and PostgreSQL web architecture featuring UMOMAX, KINORA, RepoAudit, and Play-Learn.',
  keywords: [
    'Farrux Developer',
    'Farrux-Developer',
    'Full-Stack Developer',
    'Next.js Architect',
    'React TypeScript Developer',
    'UMOMAX',
    'KINORA',
    'RepoAudit',
    'Play-Learn',
    'Web Developer Uzbekistan',
  ],
  location: 'Tashkent / Remote',
  availability: 'Open to Senior Full-Stack & Frontend roles',
  // [EDIT ME]: Confirm your preferred direct contact email & LinkedIn profile URL
  email: 'hello@farrux.dev',
  resumeUrl: '/Farrux-CV.pdf', // [EDIT ME]: Replace public/Farrux-CV.pdf with your exported PDF resume
  socials: {
    github: 'https://github.com/Farrux-Developer',
    linkedin: 'https://linkedin.com/in/farrux-developer', // [EDIT ME]: Verify exact LinkedIn slug
    email: 'mailto:hello@farrux.dev', // [EDIT ME]: Match your real contact email
    telegram: 'https://t.me/FrontEndandBackEndDevelopement',
    youtube: 'https://www.youtube.com/channel/UC96bbw9mTZi9bT_QZcKBnSA',
  },
  projects: [
    {
      slug: 'umomax',
      title: 'UMOMAX',
      subtitle: {
        us: 'Multilingual Commercial Architecture & Kinetic Scroll Showcase',
        ru: 'Мультиязычная коммерческая платформа с кинетической физикой скролла',
        uz: 'Ko‘p tilli tijoriy arxitektura va kinetik skroll platformasi',
      },
      category: 'Frontend',
      classTag: {
        us: 'Kinetic UI',
        ru: 'Кинетика',
        uz: 'Kinetik UI',
      },
      typeTag: {
        us: 'React + GSAP',
        ru: 'React + GSAP',
        uz: 'React + GSAP',
      },
      year: '2026',
      role: {
        us: 'Lead Frontend Architect',
        ru: 'Ведущий Frontend-архитектор',
        uz: 'Yetakchi Frontend Arxitektor',
      },
      featured: true,
      summary: {
        us: 'Multilingual showcase on React and TypeScript that eliminates scroll jank and layout shifts by synchronizing GSAP + Lenis timelines with dictionary-backed i18next routes.',
        ru: 'Мультиязычная платформа на React и TypeScript: синхронизированные GSAP + Lenis таймлайны и типизированные словари i18next убирают фризы и скачки вёрстки.',
        uz: 'React va TypeScript asosidagi ko‘p tilli platforma: GSAP + Lenis taymlaynlari va i18next lug‘atlari skroll qotishi va dizayn siljishini bartaraf etadi.',
      },
      problemSummary: {
        us: 'Animation-heavy brand sites routinely drop below 30 FPS on mid-range laptops and suffer layout shifts when switching languages.',
        ru: 'Сайты с насыщенной анимацией часто проседают ниже 30 FPS и ломают геометрию сетки при смене языка.',
        uz: 'Animatsiyaga boy saytlar o‘rta darajadagi noutbuklarda 30 FPS dan tushib ketadi va til almashganda dizayn siljiydi.',
      },
      resultSummary: {
        us: 'Engineered GPU-composited GSAP + Framer Motion timelines paired with react-i18next dictionaries, holding 60 FPS scroll fluidity ([EDIT ME: add conversion/Lighthouse score]).',
        ru: 'Внедрил GPU-ускоренные таймлайны GSAP + Framer Motion и словари react-i18next со стабильными 60 FPS ([EDIT ME: добавьте конверсию/Lighthouse]).',
        uz: 'GPU tezlashtirilgan GSAP + Framer Motion taymlaynlari va react-i18next lug‘atlari orqali 60 FPS barqaror ishlash ta’minlandi ([EDIT ME: konversiya/Lighthouse]).',
      },
      scopeNote: {
        us: 'Custom MUI + Emotion theme tokens, GSAP ScrollTrigger choreography, Lenis inertia, and react-i18next localization.',
        ru: 'Токены темы MUI + Emotion, хореография GSAP ScrollTrigger, инерция Lenis и локализация react-i18next.',
        uz: 'Maxsus MUI + Emotion mavzu tokenlari, GSAP ScrollTrigger xoreografiyasi, Lenis va react-i18next lokalizatsiyasi.',
      },
      targetNote: {
        us: 'Enterprise brand launches, commercial showcases, and multilingual product landing systems.',
        ru: 'Коммерческие витрины брендов и международные B2B-презентации.',
        uz: 'Korporativ brend vitrinalari va xalqaro B2B taqdimot tizimlari.',
      },
      impactNote: {
        us: 'Zero page reload on locale change and stable 60 FPS compositing; [EDIT ME: insert measured bounce-rate or lead-gen delta].',
        ru: 'Смена языка без перезагрузки и стабильные 60 FPS; [EDIT ME: укажите реальный рост заявок или Lighthouse].',
        uz: 'Sahifani qayta yuklamasdan til almashtirish va 60 FPS; [EDIT ME: konversiya yoki Lighthouse natijasi].',
      },
      highlightMetric: {
        value: '60 FPS',
        label: {
          us: 'GSAP + Lenis Scroll Fluidity',
          ru: 'GSAP + Lenis плавность скролла',
          uz: 'GSAP + Lenis skroll tezligi',
        },
      },
      capabilities: [
        {
          us: 'Instant react-i18next multi-language switching',
          ru: 'Мгновенное переключение языков через react-i18next',
          uz: 'react-i18next orqali tezkor ko‘p tilli tizim',
        },
        {
          us: 'GSAP + Framer Motion GPU-composited transitions',
          ru: 'GPU-ускоренные переходы на GSAP и Framer Motion',
          uz: 'GSAP va Framer Motion GPU animatsiyalari',
        },
        {
          us: 'Strict TypeScript MUI + Emotion token layer',
          ru: 'Типизированный слой дизайн-токенов MUI + Emotion',
          uz: 'TypeScript MUI + Emotion dizayn tokenlari qatlami',
        },
        {
          us: 'Synchronized Lenis smooth scroll ticker',
          ru: 'Синхронизированный тикер скролла на базе Lenis',
          uz: 'Lenis asosidagi sinxronlashtirilgan skroll tizimi',
        },
      ],
      metrics: [
        { label: { us: 'Frame Rate', ru: 'Частота кадров', uz: 'Kadr tezligi' }, value: '60 FPS' },
        { label: { us: 'Locales', ru: 'Локализация', uz: 'Lokalizatsiya' }, value: 'i18next' },
        { label: { us: 'Measured Lift [EDIT ME]', ru: 'Метрика результата [EDIT ME]', uz: 'Natija ko‘rsatkichi [EDIT ME]' }, value: '[EDIT ME]' },
      ],
      techStack: ['TypeScript', 'React', 'GSAP', 'Framer Motion', 'Lenis', 'i18next', 'MUI'],
      liveUrl: 'https://umomax-premium-real-m3mk.bolt.host',
      githubUrl: 'https://github.com/Farrux-Developer/UMOMAX',
      image: '/images/projects/umomax.svg',
      imageAlt: 'UMOMAX multilingual interactive platform preview',
      caseStudy: {
        problem: {
          us: 'UMOMAX needed an editorial-grade multilingual platform where kinetic scroll transitions and localized typography behave consistently across languages without dropping frames on everyday laptops.',
          ru: 'Для UMOMAX требовалась коммерческая мультиязычная витрина, где кинетический скролл и локализованная типографика работают одинаково плавно на разных языках без падения FPS.',
          uz: 'UMOMAX uchun bir nechta tillarda tabiiy ishlaydigan, kinetik skrolli va o‘rta darajadagi qurilmalarda ham kadr tezligini yo‘qotmaydigan platforma zarur edi.',
        },
        approach: {
          us: 'Separated animation choreography (GSAP + Lenis) from localized copy using strict i18next namespaces and GPU-only transform animations.',
          ru: 'Разделил хореографию анимаций (GSAP + Lenis) и слой контента через строгие пространства имён i18next, ограничив ScrollTrigger только GPU-свойствами.',
          uz: 'Animatsiya mantiqini (GSAP + Lenis) kontent qatlamidan qat’iy i18next lug‘atlari orqali ajratib, ScrollTrigger’ni faqat GPU xossalariga bog‘ladim.',
        },
        tradeoffs: [
          {
            us: 'WHY @fontsource over Google CDN links: bundled Manrope and Playfair Display locally so heading metrics never flash or shift during initial hydration.',
            ru: 'ПОЧЕМУ @fontsource вместо CDN: локальная сборка шрифтов полностью исключила FOUT и смещение макета при гидратации.',
            uz: 'NEGA CDN o‘rniga @fontsource: lokal shriftlar sahifa yuklanganda matn sakrashi (CLS) ni nolga tushirdi.',
          },
          {
            us: 'WHY transform/opacity-only ScrollTrigger: animating layout properties triggers costly browser reflows; restricting GSAP to composited layers holds 60 FPS.',
            ru: 'ПОЧЕМУ только transform/opacity в ScrollTrigger: отказ от анимации геометрии (width/top) убрал перерасчёт макета браузером и удержал 60 FPS.',
            uz: 'NEGA faqat transform/opacity: geometrik xossalarni animatsiya qilishdan voz kechib, brauzer qayta hisoblashini (reflow) oldini oldik.',
          },
          {
            us: 'WHY MUI + Emotion design tokens: centralized spacing, palette, and typography scales so multi-language text expansion stays aligned inside grid breakpoints.',
            ru: 'ПОЧЕМУ токены MUI + Emotion: централизованная шкала отступов и шрифтов сохраняет сетку при разной длине переводов.',
            uz: 'NEGA MUI + Emotion tokenlari: markazlashtirilgan o‘lchamlar turli tillardagi matn uzunligida ham panjarani buzmaydi.',
          },
        ],
        buildDetails: [
          {
            title: {
              us: 'Synchronized Lenis + GSAP ScrollTrigger Ticker',
              ru: 'Синхронизация Lenis и GSAP ScrollTrigger',
              uz: 'Lenis va GSAP ScrollTrigger sinxronizatsiyasi',
            },
            description: {
              us: 'Bound Lenis RAF scroll updates directly to ScrollTrigger.update and turned off GSAP lagSmoothing so parallax sections never drift out of phase.',
              ru: 'Привязал тикер Lenis напрямую к ScrollTrigger.update и отключил lagSmoothing, чтобы параллакс-секции не отставали от скролла.',
              uz: 'Lenis RAF yangilanishlarini to‘g‘ridan-to‘g‘ri ScrollTrigger.update ga ulab, paralaks bo‘limlar siljishini bartaraf etdik.',
            },
            code: {
              filename: 'src/lib/scroll-sync.ts',
              language: 'typescript',
              snippet: `lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);`,
            },
          },
          {
            title: {
              us: 'Namespace-Driven i18next Localization',
              ru: 'Модульная локализация на i18next',
              uz: 'Modulli i18next lokalizatsiya tizimi',
            },
            description: {
              us: 'Isolated translation dictionaries per section with TypeScript key safety so copy updates require zero component edits.',
              ru: 'Разбил словари переводов по секциям с типобезопасными ключами — правки текста не затрагивают React-компоненты.',
              uz: 'Tarjima lug‘atlari bo‘limlar bo‘yicha ajratilgan bo‘lib, matnni tahrirlash komponentlarga ta’sir qilmaydi.',
            },
          },
        ],
        result: {
          us: 'Shipped a live multi-language brand showcase with zero-reload locale switching and consistent 60 FPS scroll performance ([EDIT ME: add measured Lighthouse Performance score & client conversion metrics]).',
          ru: 'Запущен продакшн-сайт с мгновенным переключением языков и плавными 60 FPS ([EDIT ME: вставьте реальные показатели Lighthouse и конверсии]).',
          uz: 'Sahifani qayta yuklamasdan til almashtiruvchi va 60 FPS tezlikda ishlovchi jonli sayt ishga tushirildi ([EDIT ME: Lighthouse va konversiya raqamlari]).',
        },
        learnings: {
          us: 'Motion polish only pays off when font loading, GPU compositing, and i18n text lengths are engineered together from day one.',
          ru: 'Анимации работают на продукт только тогда, когда локальные шрифты, композитинг GPU и длина переводов продуманы с первого дня.',
          uz: 'Animatsiya sifati faqat lokal shriftlar, GPU qatlamlari va tarjima matnlari boshidan birga loyihalansa natija beradi.',
        },
      },
    },
    {
      slug: 'kinora',
      title: 'KINORA',
      subtitle: {
        us: 'Cinema Discovery Platform, 3D Hero & Server-Cached TMDB Engine',
        ru: 'Кино-платформа с 3D-сценой, PostgreSQL/Prisma и серверным кэшем TMDB',
        uz: 'Kino va seriallar katalogi, 3D sahna hamda server keshli TMDB tizimi',
      },
      category: 'Full-stack',
      classTag: {
        us: 'Full-Stack',
        ru: 'Full-Stack',
        uz: 'Full-Stack',
      },
      typeTag: {
        us: 'Next.js + Prisma',
        ru: 'Next.js + Prisma',
        uz: 'Next.js + Prisma',
      },
      year: '2026',
      role: {
        us: 'Full-Stack Architect',
        ru: 'Full-Stack Архитектор',
        uz: 'Full-Stack Arxitektor',
      },
      featured: true,
      summary: {
        us: 'Full-stack movie and anime catalog that eliminates exposed API keys and client waterfalls by isolating TMDB fetches in Zod-validated server-only modules backed by PostgreSQL + Prisma.',
        ru: 'Full-stack платформа фильмов и аниме: перенос запросов TMDB в серверные модули с валидацией Zod и PostgreSQL + Prisma убрал клиентские водопады и раскрытие ключей.',
        uz: 'TMDB so‘rovlarini server-only modullar va Zod tekshiruviga o‘tkazib, PostgreSQL + Prisma bilan shaxsiy ro‘yxatlarni ta’minlovchi kino platformasi.',
      },
      problemSummary: {
        us: 'Client-side TMDB calls leak API credentials, create multi-shelf request waterfalls, and cannot persist personal watchlists securely.',
        ru: 'Клиентские запросы к TMDB раскрывают ключи, создают каскадные задержки рендера и не поддерживают защищённые списки.',
        uz: 'Mijoz tomonidan TMDB API’ga murojaat qilish kalitlarni ochiq qoldiradi va shaxsiy ro‘yxatlarni xavfsiz saqlashga imkon bermaydi.',
      },
      resultSummary: {
        us: 'Moved catalog reads into cached Next.js Server Components with NextAuth + Prisma persistence and a React Three Fiber hero ([EDIT ME: add TTFB/MAU stats]).',
        ru: 'Перенёс каталог в кэшируемые Next.js Server Components, подключил NextAuth + Prisma и 3D-сцену Three.js ([EDIT ME: добавьте TTFB/метрики]).',
        uz: 'Katalog Next.js Server Components keshiga ko‘chirildi, NextAuth + Prisma hamda Three.js 3D sahna ulandi ([EDIT ME: TTFB/foydalanuvchi statistikasi]).',
      },
      scopeNote: {
        us: 'Server-only TMDB caching, NextAuth + bcryptjs auth, Prisma PostgreSQL schema, lazy-loaded episodes, and Three.js hero.',
        ru: 'Серверное кэширование TMDB, авторизация NextAuth + bcryptjs, схема PostgreSQL + Prisma и 3D-hero на Three.js.',
        uz: 'Server keshli TMDB, NextAuth + bcryptjs himoyasi, PostgreSQL + Prisma sxemasi va Three.js 3D sahna.',
      },
      targetNote: {
        us: 'Media discovery portals, authenticated content catalogs, and serverless Next.js + Postgres apps.',
        ru: 'Стриминговые витрины, медиа-каталоги и serverless-приложения на Next.js + PostgreSQL.',
        uz: 'Media kataloglar, striming vitrinalari va serverless Next.js + PostgreSQL tizimlari.',
      },
      impactNote: {
        us: 'Zero API key exposure in browser bundles, authenticated PostgreSQL watchlists, and compact initial title payloads.',
        ru: 'Полная изоляция API-ключей, защищённое хранение избранного в PostgreSQL и лёгкий первый рендер.',
        uz: 'API kalitlarining to‘liq himoyasi, PostgreSQL’da saqlanuvchi ro‘yxatlar va yengil boshlang‘ich yuklanish.',
      },
      highlightMetric: {
        value: 'SSR + 3D',
        label: {
          us: 'Server-Only Cache + Three.js',
          ru: 'Серверный кэш SSR + Three.js',
          uz: 'Server SSR kesh + Three.js',
        },
      },
      capabilities: [
        {
          us: 'Server-only TMDB caching & Zod schema validation',
          ru: 'Серверное кэширование TMDB и валидация Zod',
          uz: 'Server keshli TMDB va Zod sxema tekshiruvi',
        },
        {
          us: 'NextAuth + PostgreSQL + Prisma Adapter persistence',
          ru: 'Авторизация NextAuth с PostgreSQL и Prisma Adapter',
          uz: 'NextAuth, PostgreSQL va Prisma Adapter tizimi',
        },
        {
          us: 'React Three Fiber + Drei interactive 3D hero scene',
          ru: 'Интерактивная 3D-сцена на React Three Fiber',
          uz: 'React Three Fiber va Drei 3D hero sahnasi',
        },
        {
          us: 'Dedicated Anime filter, trailers & lazy episode loading',
          ru: 'Раздел аниме, трейлеры и ленивая подгрузка серий',
          uz: 'Anime filtri, treylerlar va qismlarni tezkor yuklash',
        },
      ],
      metrics: [
        { label: { us: 'Database', ru: 'База данных', uz: 'Ma’lumotlar bazasi' }, value: 'PostgreSQL' },
        { label: { us: 'Auth', ru: 'Авторизация', uz: 'Avtorizatsiya' }, value: 'NextAuth' },
        { label: { us: 'Production KPI [EDIT ME]', ru: 'Метрика продакшена [EDIT ME]', uz: 'Ishlash ko‘rsatkichi [EDIT ME]' }, value: '[EDIT ME]' },
      ],
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'Three.js', 'Zod'],
      liveUrl: 'https://kinora-gilt.vercel.app/',
      githubUrl: 'https://github.com/Farrux-Developer/Kinora',
      image: '/images/projects/kinora.svg',
      imageAlt: 'KINORA streaming discovery catalog and 3D hero preview',
      caseStudy: {
        problem: {
          us: 'Public media catalogs frequently call external APIs directly from the browser, leaking secret tokens, triggering rate-limit failures, and leaving user favorites stranded in unauthenticated localStorage.',
          ru: 'Медиа-каталоги нередко вызывают внешние API прямо из браузера, что приводит к утечке ключей, каскадным задержкам и потере избранного при смене устройства.',
          uz: 'Ko‘plab kino kataloglari API so‘rovlarini brauzerdan yuboradi, natijada kalitlar ochiq qoladi va foydalanuvchi ro‘yxatlari qurilmalararo saqlanmaydi.',
        },
        approach: {
          us: 'Enforced `server-only` TMDB data modules validated through Zod schemas, backed by NextAuth + Prisma PostgreSQL sessions and a decoupled React Three Fiber hero.',
          ru: 'Изолировал работу с TMDB внутри `server-only` модулей со строгой валидацией Zod, подключил сессии NextAuth + Prisma в PostgreSQL и отделил 3D-сцену Three.js от потоков данных.',
          uz: 'TMDB bilan ishlash `server-only` va Zod bilan himoyalandi, foydalanuvchi sessiyalari NextAuth + Prisma PostgreSQL’ga ulandi, Three.js 3D sahna esa alohida qatlamga ajratildi.',
        },
        tradeoffs: [
          {
            us: 'WHY `@prisma/adapter-pg` over raw edge REST calls: keeps connection pooling lean in serverless Vercel functions while retaining full Prisma type inference.',
            ru: 'ПОЧЕМУ `@prisma/adapter-pg`: обеспечивает предсказуемый пул соединений в serverless-среде Vercel с полной типизацией Prisma.',
            uz: 'NEGA `@prisma/adapter-pg`: Vercel serverless muhitida PostgreSQL ulanishlarini yengil va to‘liq tiplangan holda ushlab turadi.',
          },
          {
            us: 'WHY `server-only` + Zod at the TMDB boundary: external API fields occasionally arrive nullable; parsing on the server stops runtime UI crashes before HTML streams.',
            ru: 'ПОЧЕМУ `server-only` + Zod на границе TMDB: внешние API нередко возвращают null-поля; проверка на сервере предотвращает падение интерфейса.',
            uz: 'NEGA `server-only` + Zod: tashqi API ba’zan kutilmagan bo‘sh qiymat qaytaradi; serverda tekshirish UI xatolarining oldini oladi.',
          },
          {
            us: 'WHY on-demand season episode loading: fetching 10+ seasons upfront bloats title pages; lazy fetching per selected season keeps initial payload compact.',
            ru: 'ПОЧЕМУ ленивая подгрузка серий по сезонам: загрузка всех сезонов сразу раздувает страницу, а запрос по выбору держит TTFB минимальным.',
            uz: 'NEGA mavsum qismlarini talab bo‘yicha yuklash: barcha mavsumlarni birdan yuklash sahifani og‘irlashtiradi, tanlanganda yuklash esa tezlikni saqlaydi.',
          },
        ],
        buildDetails: [
          {
            title: {
              us: 'Server-Only TMDB Boundary with Zod',
              ru: 'Серверная граница TMDB с валидацией Zod',
              uz: 'Zod bilan himoyalangan server TMDB qatlami',
            },
            description: {
              us: 'Marks TMDB clients with `import "server-only"`, applies Next.js `revalidate` caching, and parses every payload through Zod before reaching Server Components.',
              ru: 'Защищает клиент TMDB директивой `server-only`, применяет ревалидацию кэша Next.js и прогоняет ответы через схему Zod.',
              uz: 'TMDB mijozini `server-only` bilan himoyalaydi, Next.js keshini qo‘llaydi va har bir javobni Zod orqali tekshiradi.',
            },
            code: {
              filename: 'src/lib/tmdb.server.ts',
              language: 'typescript',
              snippet: `import 'server-only';
import { z } from 'zod';

const MovieSchema = z.object({
  id: z.number(),
  title: z.string(),
  poster_path: z.string().nullable(),
});`,
            },
          },
          {
            title: {
              us: 'Interactive 3D Hero with React Three Fiber',
              ru: 'Интерактивный 3D-hero на React Three Fiber',
              uz: 'React Three Fiber bilan 3D Hero sahna',
            },
            description: {
              us: 'Combines atmospheric WebGL lighting with Lenis smooth scrolling while deferring 3D canvas hydration so catalog shelves remain interactive immediately.',
              ru: 'Сочетает WebGL-освещение и плавный скролл Lenis без блокировки основной ветки каталога.',
              uz: 'WebGL sahna va Lenis skrolli katalog bilan birga asosiy oqimni bloklamasdan ishlaydi.',
            },
          },
        ],
        result: {
          us: 'Deployed live on Vercel with authenticated PostgreSQL watchlists, drag-enabled genre carousels, YouTube trailer embeds, and anime filtering ([EDIT ME: add measured Lighthouse/API cache hit metrics]).',
          ru: 'Развёрнуто в продакшене на Vercel: авторизация, карусели с drag-скроллом, трейлеры YouTube и фильтр аниме ([EDIT ME: добавьте метрики кэша и Lighthouse]).',
          uz: 'Vercel’da PostgreSQL ro‘yxatlari, treylerlar va anime filtri bilan ishga tushirildi ([EDIT ME: Lighthouse va kesh natijalari]).',
        },
        learnings: {
          us: 'Treating third-party APIs as untrusted inputs validated at the server boundary makes complex media apps crash-proof and predictable.',
          ru: 'Отношение к внешним API как к недоверенному вводу с проверкой на сервере делает сложные интерфейсы предсказуемыми.',
          uz: 'Tashqi API ma’lumotlarini server chegarasida Zod bilan tekshirish murakkab media ilovalarni barqaror qiladi.',
        },
      },
    },
    {
      slug: 'repoaudit',
      title: 'RepoAudit',
      subtitle: {
        us: 'AI-Assisted Repository Architecture & Code Quality Auditor',
        ru: 'Инструмент аудита архитектуры и качества кода репозиториев',
        uz: 'Repozitoriy arxitekturasi va kod sifatini tahlil qiluvchi vosita',
      },
      category: 'Tools',
      classTag: {
        us: 'AI + DevTools',
        ru: 'DevTools / AI',
        uz: 'DevTools / AI',
      },
      typeTag: {
        us: 'Gemini + TS',
        ru: 'Gemini + TS',
        uz: 'Gemini + TS',
      },
      year: '2026',
      role: {
        us: 'Creator & Architect',
        ru: 'Создатель и архитектор',
        uz: 'Muallif va arxitektor',
      },
      featured: true,
      summary: {
        us: 'Engineering productivity tool that turns hours of manual GitHub repo due diligence into structured architectural audits, security hygiene checks, and prioritized refactor checklists.',
        ru: 'Инженерный инструмент, сокращающий часы ручного разбора GitHub-репозиториев до структурного аудита архитектуры, проверки секретов и приоритетного плана рефакторинга.',
        uz: 'GitHub repozitoriylarini qo‘lda tekshirish o‘rniga arxitektura, xavfsizlik va refaktoring bo‘yicha aniq hisobot yaratuvchi muhandislik vositasi.',
      },
      problemSummary: {
        us: 'Evaluating an unfamiliar repository for production readiness requires tedious manual traversal of configs, route trees, and dependency boundaries.',
        ru: 'Оценка незнакомого репозитория перед релизом требует долгого ручного анализа конфигов, маршрутов и зависимостей.',
        uz: 'Notanish repozitoriyni ishga tushirishdan oldin tekshirish konfiguratsiya va marshrutlarni uzoq vaqt qo‘lda ko‘rishni talab qiladi.',
      },
      resultSummary: {
        us: 'Built a rubric-constrained Gemini pipeline that surfaces coupling risks, secret-hygiene gaps, and ordered refactor steps ([EDIT ME: add real audit turnaround/benchmark numbers]).',
        ru: 'Создал пайплайн на базе Gemini со строгой инженерной матрицей оценки архитектуры и безопасности ([EDIT ME: добавьте реальные замеры времени]).',
        uz: 'Aniq muhandislik mezonlariga asoslangan Gemini tahlil tizimi yaratildi ([EDIT ME: tahlil tezligi va natija raqamlari]).',
      },
      scopeNote: {
        us: 'Repository tree ingestion, structured engineering rubric, Gemini API analysis pipeline, and prioritized checklist export.',
        ru: 'Парсинг дерева репозитория, матрица оценки архитектуры, интеграция Gemini API и экспорт чек-листов.',
        uz: 'Repozitoriy daraxtini o‘qish, baholash mezonlari, Gemini API tahlili va ustuvor ro‘yxat eksporti.',
      },
      targetNote: {
        us: 'Tech leads, solo founders, and engineers conducting pre-production repository reviews.',
        ru: 'Тимлиды, техдиректора и инженеры при техническом аудите кода перед масштабированием.',
        uz: 'Texnik rahbarlar, asoschilar va kodni ishlab chiqarishdan oldin tekshiruvchi dasturchilar.',
      },
      impactNote: {
        us: 'Flags missing env templates, tight module coupling, and exposed secret patterns before code hits production.',
        ru: 'Находит проблемы переменных среды, сильную связность и уязвимости до попадания в продакшн.',
        uz: 'Muhit fayllari yetishmasligi, kuchli bog‘lanish va xavfsizlik xatolarini ishga tushirishdan oldin aniqlaydi.',
      },
      highlightMetric: {
        value: '[EDIT ME]',
        label: {
          us: 'Measured Audit Speedup / Stars',
          ru: 'Реальное ускорение аудита [EDIT ME]',
          uz: 'O‘lchangan audit tezligi [EDIT ME]',
        },
      },
      capabilities: [
        {
          us: 'Automated codebase structure & dependency review',
          ru: 'Автоматический разбор структуры и зависимостей проекта',
          uz: 'Loyiha tuzilmasi va bog‘liqliklarini avtomatik tahlil',
        },
        {
          us: 'Gemini-powered prioritized refactoring checklist',
          ru: 'Приоритизированный чек-лист улучшений на базе Gemini',
          uz: 'Gemini asosidagi ustuvor refaktoring ro‘yxati',
        },
        {
          us: 'Security & secret-hygiene pattern detection',
          ru: 'Проверка гигиены секретов и границ безопасности',
          uz: 'Xavfsizlik va maxfiy kalitlar gigiyenasi tekshiruvi',
        },
        {
          us: 'Focused developer productivity reporting UI',
          ru: 'Лаконичный интерфейс отчётов для разработчиков',
          uz: 'Dasturchilar uchun tezkor hisobot interfeysi',
        },
      ],
      metrics: [
        { label: { us: 'AI Engine', ru: 'AI-ядро', uz: 'AI tizimi' }, value: 'Gemini' },
        { label: { us: 'Focus', ru: 'Фокус', uz: 'Yo‘nalish' }, value: 'Code Audit' },
        { label: { us: 'Benchmark [EDIT ME]', ru: 'Замер времени [EDIT ME]', uz: 'Vaqt o‘lchovi [EDIT ME]' }, value: '[EDIT ME]' },
      ],
      techStack: ['TypeScript', 'Next.js', 'Gemini API', 'Tailwind CSS', 'Node.js'],
      liveUrl: 'https://github.com/Farrux-Developer/RepoAudit',
      githubUrl: 'https://github.com/Farrux-Developer/RepoAudit',
      image: '/images/projects/repoaudit.svg',
      imageAlt: 'RepoAudit architecture inspection and code quality report UI',
      caseStudy: {
        problem: {
          us: 'Reviewing an unfamiliar GitHub repo for production readiness means manually checking folder boundaries, error handling, env hygiene, and build scripts under tight deadlines.',
          ru: 'Проверка готовности нового репозитория к продакшену требует одновременного аудита границ модулей, обработки ошибок, переменных окружения и сборки.',
          uz: 'Repozitoriyning ishga tayyorligini tekshirish modul chegaralari, xatolarni boshqarish va muhit sozlamalarini qo‘lda ko‘rib chiqishni talab qiladi.',
        },
        approach: {
          us: 'Built RepoAudit around a deterministic manifest-first scanner paired with a strict Gemini architectural rubric so findings are concrete and prioritized.',
          ru: 'Построил RepoAudit вокруг детерминированного сканера ключевых конфигов и строгой матрицы Gemini, чтобы отчёт содержал конкретные действия без «воды».',
          uz: 'RepoAudit avval asosiy konfiguratsiya fayllarini o‘qiydi va qat’iy Gemini baholash mezonlari asosida aniq harakatlar rejasini tuzadi.',
        },
        tradeoffs: [
          {
            us: 'WHY manifest-first ingestion over raw full-repo dumps: reading `package.json`, routes, and boundary configs first reduces token cost and cuts analysis latency.',
            ru: 'ПОЧЕМУ приоритет манифестов и конфигов: анализ `package.json`, маршрутов и конфигов в первую очередь снижает задержку и расход токенов.',
            uz: 'NEGA avval manifest va konfiguratsiya fayllari: `package.json` va marshrutlarni birinchi o‘qish tahlil vaqtini va token sarfini kamaytiradi.',
          },
          {
            us: 'WHY constrained severity rubrics over freeform chat summaries: engineers need Critical / High / Medium action items tied to real file paths, not generic advice.',
            ru: 'ПОЧЕМУ строгая шкала критичности вместо свободного текста: разработчикам нужен приоритизированный список с путями к файлам, а не общие советы.',
            uz: 'NEGA qat’iy ustuvorlik mezonlari: dasturchilarga umumiy maslahat emas, fayl manzili ko‘rsatilgan aniq ro‘yxat kerak.',
          },
        ],
        buildDetails: [
          {
            title: {
              us: 'Structured Architectural Rubric Pipeline',
              ru: 'Пайплайн матрицы архитектурного аудита',
              uz: 'Tuzilgan arxitektura baholash oqimi',
            },
            description: {
              us: 'Evaluates type safety, secret hygiene, coupling risks, and runtime boundaries with deterministic JSON scoring.',
              ru: 'Системно оценивает типизацию, гигиену секретов, связность модулей и границы выполнения в едином формате отчёта.',
              uz: 'Tiplar xavfsizligi, maxfiy kalitlar gigiyenasi va modul bog‘lanishini yagona hisobot shaklida baholaydi.',
            },
            code: {
              filename: 'src/lib/audit-rubric.ts',
              language: 'typescript',
              snippet: `export type FindingSeverity = 'critical' | 'high' | 'medium';

export interface AuditFinding {
  category: 'architecture' | 'security' | 'performance';
  severity: FindingSeverity;
  filePath: string;
  recommendation: string;
}`,
            },
          },
          {
            title: {
              us: 'Secret-Hygiene & Env Template Verifier',
              ru: 'Проверка гигиены секретов и `.env.example`',
              uz: 'Maxfiy kalitlar va `.env.example` tekshiruvi',
            },
            description: {
              us: 'Cross-checks `process.env` reads against `.env.example` and flags hardcoded credential candidates early.',
              ru: 'Сверяет все обращения к `process.env` с `.env.example` и предупреждает об отсутствии шаблона или утечке ключей.',
              uz: 'Barcha `process.env` murojaatlarini `.env.example` bilan solishtiradi va xavfli kalitlarni aniqlaydi.',
            },
          },
        ],
        result: {
          us: 'Published open source on GitHub as a focused codebase inspection utility ([EDIT ME: add average audit duration & GitHub adoption metrics]).',
          ru: 'Опубликован на GitHub как открытый инструмент для быстрого аудита архитектуры ([EDIT ME: добавьте среднее время аудита и метрики]).',
          uz: 'GitHub’da ochiq kodli arxitektura tahlil vositasi sifatida e’lon qilindi ([EDIT ME: o‘rtacha tahlil vaqti va statistika]).',
        },
        learnings: {
          us: 'AI engineering tools only earn trust when constrained by deterministic file context and strict architectural rubrics.',
          ru: 'AI-инструменты для разработки вызывают доверие только при строгой привязке к реальным файлам и инженерным критериям.',
          uz: 'AI dasturlash vositalari faqat real fayllar konteksti va aniq muhandislik mezonlariga tayansa ishonchli bo‘ladi.',
        },
      },
    },
    {
      slug: 'play-learn',
      title: 'Play-Learn',
      subtitle: {
        us: 'Offline-Capable EdTech Playground with Three.js, Rough.js & Vitest',
        ru: 'Интерактивная EdTech-платформа с Three.js, Rough.js, IndexedDB и Vitest',
        uz: 'Three.js, Rough.js, IndexedDB va Vitest asosidagi interaktiv ta’lim muhiti',
      },
      category: 'Frontend',
      classTag: {
        us: 'EdTech / 3D',
        ru: 'EdTech / 3D',
        uz: 'EdTech / 3D',
      },
      typeTag: {
        us: 'Next.js + Three.js',
        ru: 'Next.js + Three.js',
        uz: 'Next.js + Three.js',
      },
      year: '2026',
      role: {
        us: 'Frontend & Interactive Engineer',
        ru: 'Frontend и Interactive-разработчик',
        uz: 'Frontend va Interaktiv Muhandis',
      },
      featured: false,
      summary: {
        us: 'Interactive STEM learning environment that decouples spatial Three.js/Rough.js visuals from pure simulation logic, backed by IndexedDB offline persistence, fast-check property tests, and axe-core accessibility audits.',
        ru: 'Интерактивная образовательная платформа: разделение 3D/скетч-рендеринга (Three.js + Rough.js) и чистой логики, офлайн-сохранение в IndexedDB, тесты fast-check и аудит axe-core.',
        uz: 'Three.js va Rough.js vizualizatsiyasini sof simulyatsiya mantiqidan ajratuvchi, IndexedDB oflayn xotirasi va axe-core tekshiruviga ega ta’lim platformasi.',
      },
      problemSummary: {
        us: 'Interactive learning apps frequently tangle UI state with simulation math, breaking offline reliability, keyboard accessibility, and automated testing.',
        ru: 'Интерактивные обучающие приложения часто смешивают расчётную логику с UI, из-за чего страдают тесты, офлайн-режим и доступность.',
        uz: 'Interaktiv ta’lim ilovalarida hisoblash mantiqi va UI aralashib ketishi oflayn ishlash, qulaylik va testlashni murakkablashtiradi.',
      },
      resultSummary: {
        us: 'Built an offline-capable Next.js playground verified with Vitest, fast-check property tests, and automated axe-core accessibility gates.',
        ru: 'Создан офлайн-совместимый портал на Next.js, подтверждённый тестами Vitest, fast-check и автоматическим аудитом доступности axe-core.',
        uz: 'Vitest, fast-check property-based testlari va axe-core qulaylik tekshiruvi bilan tasdiqlangan oflayn ta’lim platformasi yaratildi.',
      },
      scopeNote: {
        us: 'Three.js + Rough.js rendering, IndexedDB (`idb`) offline persistence, Vitest + fast-check, and ESLint architectural boundaries.',
        ru: 'Рендеринг Three.js + Rough.js, офлайн-база IndexedDB, тесты Vitest + fast-check и ESLint-границы модулей.',
        uz: 'Three.js + Rough.js grafikasi, IndexedDB xotirasi, Vitest + fast-check testlari va ESLint modul chegaralari.',
      },
      targetNote: {
        us: 'EdTech platforms, interactive STEM simulations, and accessible browser learning tools.',
        ru: 'EdTech-платформы, интерактивные STEM-симуляторы и доступные обучающие веб-приложения.',
        uz: 'EdTech platformalar, STEM simulyatorlar va barcha uchun qulay o‘quv ilovalari.',
      },
      impactNote: {
        us: 'Enforces strict domain/UI separation and automated accessibility checks with offline learner progress storage.',
        ru: 'Строгое разделение доменной логики и UI, офлайн-прогресс в IndexedDB и нулевые нарушения доступности axe-core.',
        uz: 'Mantiq va UI qatlamlarining qat’iy ajratilishi, oflayn saqlash va axe-core bilan tasdiqlangan qulaylik.',
      },
      highlightMetric: {
        value: 'A11y + 3D',
        label: {
          us: 'axe-core + Vitest + Three.js',
          ru: 'axe-core + Vitest + Three.js',
          uz: 'axe-core + Vitest + Three.js',
        },
      },
      capabilities: [
        { us: 'Three.js & Rough.js visual simulations', ru: 'Визуальные симуляции Three.js и Rough.js', uz: 'Three.js va Rough.js vizual simulyatsiyalari' },
        { us: 'IndexedDB offline progress storage', ru: 'Офлайн-сохранение прогресса в IndexedDB', uz: 'IndexedDB oflayn natijalarni saqlash' },
        { us: 'Property-based testing with fast-check', ru: 'Property-based тесты на fast-check', uz: 'fast-check bilan property-based testlar' },
        { us: 'Automated axe-core accessibility gates', ru: 'Автопроверка доступности axe-core', uz: 'axe-core avtomatik qulaylik tekshiruvi' },
      ],
      metrics: [
        { label: { us: 'Testing', ru: 'Тесты', uz: 'Testlar' }, value: 'Vitest' },
        { label: { us: 'Storage', ru: 'Хранилище', uz: 'Xotira' }, value: 'IndexedDB' },
        { label: { us: 'Learner KPI [EDIT ME]', ru: 'Метрика обучения [EDIT ME]', uz: 'O‘quvchi natijasi [EDIT ME]' }, value: '[EDIT ME]' },
      ],
      techStack: ['Next.js', 'TypeScript', 'Three.js', 'Rough.js', 'IndexedDB', 'Vitest', 'axe-core'],
      liveUrl: 'https://play-learn-fzcxg99i8-farrux2.vercel.app/',
      githubUrl: 'https://github.com/Farrux-Developer/Play-Learn',
      image: '/images/projects/play-learn.svg',
      imageAlt: 'Play-Learn interactive educational workspace preview',
      caseStudy: {
        problem: {
          us: 'Interactive STEM apps often mix Three.js canvas loops and DOM handlers with scoring math, causing brittle regressions and excluding keyboard or screen-reader learners.',
          ru: 'Образовательные веб-приложения часто смешивают циклы Three.js с расчётной логикой, что ломает тесты и делает интерфейс недоступным с клавиатуры.',
          uz: 'Interaktiv ta’lim ilovalarida Three.js sikllari va baholash mantiqining aralashib ketishi testlashni va klaviatura boshqaruvini buzadi.',
        },
        approach: {
          us: 'Decoupled pure domain simulations (verified with Vitest + fast-check) from Three.js / Rough.js renderers and persisted learner progress offline in IndexedDB (`idb`).',
          ru: 'Вынес чистую доменную логику в изолированные модули под тестами Vitest + fast-check, подключил IndexedDB для офлайн-прогресса и настроил рендереры Three.js / Rough.js.',
          uz: 'Sof hisoblash mantiqini Vitest + fast-check testlari ostidagi alohida modullarga ajratdim, oflayn saqlash uchun IndexedDB uladim.',
        },
        tradeoffs: [
          {
            us: 'WHY ESLint module boundary rules: prevents UI components from importing raw storage internals and forces pure simulation functions to remain framework-agnostic.',
            ru: 'ПОЧЕМУ жёсткие границы модулей в ESLint: запрещают UI напрямую лезть в хранилище и сохраняют расчётное ядро чистым.',
            uz: 'NEGA ESLint modul chegaralari: UI komponentlarining to‘g‘ridan-to‘g‘ri xotiraga kirishini cheklab, mantiqni toza saqlaydi.',
          },
          {
            us: 'WHY fast-check property-based testing alongside Vitest: randomized inputs catch numerical and state-transition edge cases that hand-written examples miss.',
            ru: 'ПОЧЕМУ property-based тесты fast-check: тысячи случайных входных данных находят редкие граничные баги в симуляциях.',
            uz: 'NEGA fast-check testlari: minglab tasodifiy qiymatlar oddiy unit-testlarda ko‘rinmaydigan chekka xatolarni topadi.',
          },
          {
            us: 'WHY IndexedDB over localStorage: asynchronous structured storage handles richer learner progress snapshots without blocking the main thread.',
            ru: 'ПОЧЕМУ IndexedDB вместо localStorage: асинхронное хранение структурированного прогресса не блокирует основной поток рендеринга.',
            uz: 'NEGA localStorage o‘rniga IndexedDB: asinxron tuzilgan saqlash asosiy oqimni bloklamasdan katta o‘quv ma’lumotlarini saqlaydi.',
          },
        ],
        buildDetails: [
          {
            title: {
              us: 'Property-Based Simulation Verification',
              ru: 'Property-based верификация симуляций',
              uz: 'Property-based simulyatsiya tekshiruvi',
            },
            description: {
              us: 'Verified edge cases across randomized inputs using fast-check and Vitest before connecting the 3D/sketch visual layer.',
              ru: 'Проверил граничные сценарии на тысячах сгенерированных входных данных через fast-check до подключения визуального слоя.',
              uz: 'Vizual qatlamni ulashdan oldin fast-check yordamida minglab tasodifiy kirish qiymatlarida barqarorlik tekshirildi.',
            },
            code: {
              filename: 'src/domain/progress.test.ts',
              language: 'typescript',
              snippet: `import fc from 'fast-check';

fc.assert(
  fc.property(fc.nat({ max: 100 }), fc.nat({ max: 100 }), (done, total) => {
    const clamped = total === 0 ? 0 : Math.min(100, Math.round((done / total) * 100));
    return clamped >= 0 && clamped <= 100;
  })
);`,
            },
          },
          {
            title: {
              us: 'Automated axe-core Accessibility Gates',
              ru: 'Автоматический аудит доступности axe-core',
              uz: 'axe-core avtomatik qulaylik nazorati',
            },
            description: {
              us: 'Paired interactive canvas controls with keyboard-navigable semantic controls audited continuously via axe-core.',
              ru: 'Связал интерактивные 3D-элементы с семантическим клавиатурным управлением под автоматической проверкой axe-core.',
              uz: 'Interaktiv 3D boshqaruv elementlari klaviaturaga mos semantik tugmalar va axe-core tekshiruvi bilan ta’minlandi.',
            },
          },
        ],
        result: {
          us: 'Deployed to Vercel as an offline-ready, property-tested interactive learning environment ([EDIT ME: add learner completion or Lighthouse Accessibility score]).',
          ru: 'Опубликовано на Vercel как офлайн-готовая образовательная платформа с автотестами и аудитом доступности ([EDIT ME: добавьте метрики учащихся]).',
          uz: 'Vercel’da oflayn ishlovchi va to‘liq testlangan ta’lim platformasi sifatida ishga tushirildi ([EDIT ME: o‘quvchilar statistikasi]).',
        },
        learnings: {
          us: 'Enforcing module boundaries and property tests early keeps interactive 3D educational software maintainable as lessons multiply.',
          ru: 'Архитектурные границы в ESLint и property-тесты защищают интерактивный EdTech-продукт при росте числа модулей.',
          uz: 'ESLint modul chegaralari va property-testlar interaktiv ta’lim ilovasi kengaygan sari kod sifatini saqlab qoladi.',
        },
      },
    },
  ] satisfies Project[],

  skills: [
    {
      id: 'core',
      title: { us: 'Core Stack', ru: 'Основной стек', uz: 'Asosiy Stek' },
      context: {
        us: 'React 19, Next.js App Router, TypeScript & PostgreSQL — my daily production stack.',
        ru: 'React 19, Next.js App Router, TypeScript и PostgreSQL — мой ежедневный продакшн-стек.',
        uz: 'React 19, Next.js App Router, TypeScript va PostgreSQL — kundalik ishlab chiqarish stekim.',
      },
      items: [
        { name: 'TypeScript (Strict)', icon: 'code' },
        { name: 'React 19 / Next.js', icon: 'globe' },
        { name: 'Node.js & REST/RPC', icon: 'server' },
        { name: 'PostgreSQL / Prisma', icon: 'database' },
        { name: 'Tailwind CSS v4', icon: 'palette' },
        { name: 'Zod & React Hook Form', icon: 'shield' },
        { name: 'Framer Motion / GSAP', icon: 'sparkles' },
        { name: 'Technical SEO', icon: 'layers' },
      ],
    },
    {
      id: 'comfortable',
      title: { us: 'Also Comfortable With', ru: 'Также уверенно использую', uz: 'Qo‘shimcha vositalar' },
      context: {
        us: 'Tools I reach for when solving 3D scenes, offline storage, caching, and automated QA.',
        ru: 'Инструменты для 3D-графики, офлайн-хранилищ, кэширования и автоматического тестирования.',
        uz: '3D sahnalar, oflayn xotira, keshlash va avtomatik testlash uchun vositalar.',
      },
      items: [
        { name: 'Three.js / R3F', icon: 'box' },
        { name: 'NextAuth & Auth', icon: 'cloud' },
        { name: 'shadcn/ui & Radix', icon: 'layout' },
        { name: 'Python / Telegram Bots', icon: 'terminal' },
        { name: 'Playwright & Vitest', icon: 'check' },
        { name: 'IndexedDB & i18next', icon: 'workflow' },
        { name: 'Lenis & Rough.js', icon: 'zap' },
        { name: 'Vercel & CI/CD', icon: 'network' },
      ],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      id: 'exp-1',
      role: {
        us: 'Full-Stack Web Architect & Lead Engineer',
        ru: 'Full-Stack Web Architect и ведущий разработчик',
        uz: 'Full-Stack Web Arxitektor va Yetakchi Muhandis',
      },
      company: 'Independent / Client & Open-Source Delivery', // [EDIT ME]: Replace with company name if applicable
      location: 'Tashkent / Remote',
      period: '2024 — Present',
      achievements: [
        {
          us: 'Architected server-cached Next.js + PostgreSQL applications (KINORA, Play-Learn) with Zod validation, NextAuth sessions, and automated Vitest/axe-core checks ([EDIT ME: add measured Lighthouse/latency metric]).',
          ru: 'Спроектировал приложения на Next.js и PostgreSQL (KINORA, Play-Learn) с серверным кэшированием, Zod, NextAuth и автотестами Vitest/axe-core ([EDIT ME: добавьте замер Lighthouse]).',
          uz: 'Next.js va PostgreSQL asosida KINORA va Play-Learn ilovalarini Zod, NextAuth va Vitest/axe-core testlari bilan ishlab chiqdim ([EDIT ME: Lighthouse ko‘rsatkichi]).',
        },
        {
          us: 'Engineered multilingual commercial frontends (UMOMAX) synchronizing GSAP ScrollTrigger + Lenis inertia with i18next localization at 60 FPS.',
          ru: 'Создал мультиязычные коммерческие интерфейсы (UMOMAX) на базе GSAP ScrollTrigger, Lenis и i18next при стабильных 60 FPS.',
          uz: 'UMOMAX kabi ko‘p tilli tijoriy interfeyslarni GSAP ScrollTrigger, Lenis va i18next asosida 60 FPS tezlikda yaratdim.',
        },
        {
          us: 'Built RepoAudit to automate GitHub repository architecture reviews, secret-hygiene checks, and prioritized refactoring checklists.',
          ru: 'Разработал инструмент RepoAudit для автоматического аудита архитектуры репозиториев и проверки безопасности конфигурации.',
          uz: 'GitHub repozitoriylari arxitekturasi va xavfsizligini avtomatik tekshiruvchi RepoAudit vositasini yaratdim.',
        },
      ],
    },
    {
      id: 'exp-2',
      role: {
        us: 'Frontend & Full-Stack Developer',
        ru: 'Frontend и Full-Stack разработчик',
        uz: 'Frontend va Full-Stack Dasturchi',
      },
      company: '[EDIT ME: Studio / Company Name]',
      location: 'Tashkent / Hybrid',
      period: '2022 — 2024',
      achievements: [
        {
          us: 'Delivered React, Next.js, and TypeScript admin dashboards, multilingual landing systems, and interactive 3D web experiences ([EDIT ME: add number of shipped products/impact]).',
          ru: 'Разработал админ-панели на React, Next.js и TypeScript, мультиязычные витрины и интерактивные 3D-презентации ([EDIT ME: укажите число релизов]).',
          uz: 'React, Next.js va TypeScript asosida admin panellar, ko‘p tilli saytlar va interaktiv 3D taqdimotlar yaratdim ([EDIT ME: loyihalar soni]).',
        },
        {
          us: 'Built Python automation workflows and Telegram bot integrations connected to production web APIs.',
          ru: 'Создал сервисы автоматизации на Python и Telegram-ботов с интеграцией в продакшн-API.',
          uz: 'Veb-API’larga ulangan Python avtomatlashtirish va Telegram bot xizmatlarini ishlab chiqdim.',
        },
      ],
    },
  ] satisfies ExperienceItem[],

  testimonials: [
    {
      id: 'test-1',
      quote: {
        us: '[EDIT ME: Replace with real manager/client quote about architecture, communication, and delivery impact.] Farrux delivers clean TypeScript, predictable Next.js data boundaries, and crisp visual craft on schedule.',
        ru: '[EDIT ME: Замените на реальный отзыв руководителя или клиента.] Farrux проектирует чистую архитектуру на TypeScript и Next.js и сдаёт продуманный интерфейс точно в срок.',
        uz: '[EDIT ME: Haqiqiy mijoz yoki rahbar fikri bilan almashtiring.] Farrux toza TypeScript va Next.js arxitekturasini aniq muddatda va yuqori sifatda topshiradi.',
      },
      author: '[EDIT ME: Engineering Lead Name]',
      role: {
        us: 'VP of Engineering',
        ru: 'VP of Engineering',
        uz: 'Muhandislik direktori',
      },
      organization: '[EDIT ME: Company Name]',
    },
    {
      id: 'test-2',
      quote: {
        us: '[EDIT ME: Replace with real designer/teammate endorsement.] From multilingual GSAP motion to strict Zod contracts, Farrux catches edge cases early and keeps Core Web Vitals green.',
        ru: '[EDIT ME: Замените на реальную рекомендацию дизайнера или тимлида.] От мультиязычных анимаций GSAP до строгих контрактов Zod — Farrux заранее закрывает граничные сценарии.',
        uz: '[EDIT ME: Dizayner yoki hamkasb tavsiyasi bilan almashtiring.] Ko‘p tilli GSAP animatsiyalaridan Zod shartnomalarigacha — Farrux chekka holatlarni oldindan hal qiladi.',
      },
      author: '[EDIT ME: Product Designer Name]',
      role: {
        us: 'Staff Product Designer',
        ru: 'Ведущий продакт-дизайнер',
        uz: 'Yetakchi mahsulot dizayneri',
      },
      organization: '[EDIT ME: Studio Name]',
    },
  ] satisfies TestimonialItem[],

  about: {
    headline: {
      us: 'Engineering web software where clear typography meets resilient full-stack architecture.',
      ru: 'Создаю веб-продукты, где ясность интерфейса встречается с надёжной full-stack архитектурой.',
      uz: 'Aniq interfeys va mustahkam full-stack arxitektura uyg‘unlashgan dasturlar yarataman.',
    },
    // [EDIT ME]: Replace with a real portrait photo under public/images/ when ready
    photoUrl: '/images/farrux-portrait.svg',
    photoCaption: 'Farrux · Full-Stack Web Architect · Tashkent / Remote',
    bio: [
      {
        us: "I'm Farrux — a full-stack developer and web architect building fast, accessible, and conversion-focused software with React 19, Next.js App Router, TypeScript, and PostgreSQL.",
        ru: 'Меня зовут Farrux — я full-stack разработчик и веб-архитектор. Создаю быстрые и доступные веб-продукты на React 19, Next.js App Router, TypeScript и PostgreSQL.',
        uz: 'Men Farrux — React 19, Next.js App Router, TypeScript va PostgreSQL asosida tezkor va qulay veb-mahsulotlar yaratuvchi full-stack dasturchiman.',
      },
      {
        us: 'Across repositories like UMOMAX, KINORA, RepoAudit, and Play-Learn, I design server data boundaries, technical SEO, accessibility, and 60 FPS interaction as one cohesive engineering system. [EDIT ME: Add a 1-sentence personal origin story or career highlight.]',
        ru: 'В проектах UMOMAX, KINORA, RepoAudit и Play-Learn я проектирую серверные границы данных, техническое SEO, доступность и 60 FPS анимации как единую систему. [EDIT ME: Добавьте личный факт о начале пути.]',
        uz: 'UMOMAX, KINORA, RepoAudit va Play-Learn loyihalarida server ma’lumotlar chegarasi, texnik SEO, qulaylik va 60 FPS interaktivlikni yagona tizim sifatida loyihalayman. [EDIT ME: Shaxsiy hikoyangizni qo‘shing.]',
      },
    ],
    values: [
      {
        title: { us: 'Speed by Architecture', ru: 'Скорость на уровне архитектуры', uz: 'Arxitekturaviy tezlik' },
        description: {
          us: 'Server Components, edge caching, and lean client islands keep initial paint fast and main-thread latency low.',
          ru: 'Server Components, серверное кэширование и точечные client-острова держат быстрый старт и плавный рендер.',
          uz: 'Server Components, keshlash va kichik client orollari sahifa yuklanishini tezkor ushlab turadi.',
        },
      },
      {
        title: { us: 'Type-Safe End to End', ru: 'Сквозная типизация', uz: 'To‘liq tiplar xavfsizligi' },
        description: {
          us: 'Strict TypeScript + Zod schemas bind PostgreSQL tables, API routes, and UI forms into one verified contract.',
          ru: 'Строгий TypeScript и схемы Zod связывают таблицы PostgreSQL, API и формы в единый контракт.',
          uz: 'Qat’iy TypeScript va Zod sxemalari PostgreSQL jadvallari, API va formalarni yagona shartnomaga bog‘laydi.',
        },
      },
      {
        title: { us: 'Search & Accessibility First', ru: 'SEO и доступность с первого дня', uz: 'SEO va qulaylik ustuvorligi' },
        description: {
          us: 'Semantic landmarks, JSON-LD structured data, keyboard navigation, and WCAG 2.1 AA contrast built in upfront.',
          ru: 'Семантический HTML, JSON-LD разметка, клавиатурная навигация и контраст WCAG 2.1 AA заложены изначально.',
          uz: 'Semantik HTML, JSON-LD belgilash, klaviatura boshqaruvi va WCAG 2.1 AA kontrast boshidan ta’minlanadi.',
        },
      },
    ],
    techPhilosophy: {
      us: 'Start with clean relational schemas (PostgreSQL), render HTML on the server by default, validate every boundary with Zod, and keep client JavaScript strictly scoped to high-leverage interactivity.',
      ru: 'Начинайте с чистых реляционных схем (PostgreSQL), рендерите HTML на сервере по умолчанию, проверяйте каждую границу через Zod и оставляйте клиентский JS только там, где он даёт реальную ценность.',
      uz: 'Toza PostgreSQL sxemalaridan boshlang, HTML’ni serverda yarating, har bir chegarani Zod bilan tekshiring va mijoz JS’ini faqat zarur interaktivlik uchun ishlating.',
    },
    currentlyLearning: {
      us: 'WebGPU shaders, distributed edge caching, and deterministic AI repository analysis workflows (RepoAudit).',
      ru: 'WebGPU-шейдеры, распределённое edge-кэширование и детерминированный AI-аудит кода (RepoAudit).',
      uz: 'WebGPU shaderlar, taqsimlangan keshlash va AI kod tahlili tizimlari (RepoAudit).',
    },
    funDetail: {
      us: 'Sharing engineering builds on YouTube (Git-Commit-Coffee), studying Swiss grid typography, and dialing in pour-over coffee.',
      ru: 'Делюсь разборами на YouTube (Git-Commit-Coffee), изучаю швейцарскую модульную сетку и завариваю воронку.',
      uz: 'YouTube’da Git-Commit-Coffee kanalini yuritaman, Shveytsariya modulli panjarasini o‘rganaman va qahva damlayman.',
    },
  },
};
