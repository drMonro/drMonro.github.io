export const locales = ['ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export const messages = {
  ru: {
    meta: {
      title: 'Юрий Шустов — веб-разработчик',
      description: 'Проекты и опыт Юрия Шустова: веб-разработка, интернет-магазины, автоматизация и 1С.',
    },
    brand: { mark: 'ЮШ', name: 'ЮРИЙ ШУСТОВ', role: 'WEB DEVELOPER' },
    nav: { work: 'ПРОЕКТЫ', about: 'ОБО МНЕ', contact: 'КОНТАКТЫ' },
    hero: {
      eyebrow: '// ПРИВЕТ, Я',
      title: 'ЮРИЙ\nШУСТОВ',
      role: 'FRONTEND  /  FULLSTACK DEVELOPER',
      description: 'Разрабатываю веб-приложения и интернет-магазины.\nСоединяю интерфейсы, бизнес-процессы и автоматизацию.',
      workAction: 'СМОТРЕТЬ ПРОЕКТЫ',
      aboutAction: 'БОЛЬШЕ ОБО МНЕ',
      experience: '2020', experienceLabel: 'КОММЕРЧЕСКИЙ ВЕБ-ОПЫТ',
      cases: '7', casesLabel: 'ОПУБЛИКОВАННЫХ РАБОТ',
      skills: ['WEB APPS', 'E-COMMERCE', 'AUTOMATION'],
      location: 'Красноярск, Россия',
      focus: 'Веб-разработка и автоматизация',
      scroll: 'SCROLL',
    },
    projects: {
      eyebrow: '/  01   ПРОЕКТЫ',
      intro: 'От учебных работ до действующего интернет-магазина',
      items: [
        {
          title: 'СтройРемонт24', period: 'ДЕЙСТВУЮЩИЙ ПРОЕКТ',
          description: 'Интернет-магазин строительных материалов в Красноярске. Разработка витрины и интеграций с учётной системой.',
          stack: 'Next.js · PCSS · React Aria · Prisma · tRPC · React Query · Turborepo · pnpm',
          href: 'https://stroyrem24.ru/', linkText: 'Открыть магазин', featured: true,
        },
        {
          title: 'Мобильное приложение СтройРемонт24', period: 'В РАЗРАБОТКЕ',
          description: 'Приложение для iOS и Android в общем Turborepo с интернет-магазином. Публикация впереди.',
          stack: 'React Native · Expo · Turborepo',
          href: null, linkText: 'В разработке', featured: false,
        },
        {
          title: 'Сибирский кедровый орех', period: '2021 · КОМАНДНЫЙ ПРОЕКТ',
          description: 'Одностраничный сайт для компании из Красноярска. Разработан вдвоём с напарником, с October CMS для управления контентом.',
          stack: 'October CMS · Frontend',
          href: 'https://www.sib-nut.com/', linkText: 'Открыть сайт', featured: false,
        },
        {
          title: 'Олег SE', period: 'КОММЕРЧЕСКИЙ ПРОЕКТ',
          description: 'Сайт компании, которая строит дома из газобетона.',
          stack: 'Frontend',
          href: 'https://www.olegse.ru/', linkText: 'Открыть сайт', featured: false,
        },
        {
          title: 'СтройРемонт — лендинг', period: 'АРХИВНЫЙ ПРОЕКТ',
          description: 'Одностраничный сайт компании, позднее заменённый интернет-магазином СтройРемонт24.',
          stack: 'PostCSS · Nunjucks · Rsbuild',
          href: 'https://drmonro.github.io/lp-stroyrem/', linkText: 'Открыть лендинг', featured: false,
        },
        {
          title: 'Smart Device', period: 'ТЕСТОВОЕ ЗАДАНИЕ · ЛИГА А',
          description: 'Многостраничный адаптивный сайт с вниманием к доступности. Тестовая работа для Лиги А.',
          stack: 'HTML · CSS · JavaScript · Gulp',
          href: 'https://github.com/drMonro/smart_device', linkText: 'Посмотреть код', featured: false,
        },
        {
          title: 'Cat Energy', period: 'УЧЕБНЫЙ ПРОЕКТ · HTML ACADEMY',
          description: 'Многостраничный адаптивный сайт корма для кошек с упором на доступность.',
          stack: 'HTML · SCSS · JavaScript · Gulp',
          href: 'https://drmonro.github.io/cat/', linkText: 'Открыть сайт', featured: false,
        },
        {
          title: 'Device', period: 'УЧЕБНЫЙ ПРОЕКТ · HTML ACADEMY',
          description: 'Многостраничный сайт магазина гаджетов без адаптивной версии.',
          stack: 'HTML · CSS · Gulp',
          href: 'https://drmonro.github.io/device/', linkText: 'Открыть сайт', featured: false,
        },
      ],
    },
    about: {
      eyebrow: '/  02   ОБО МНЕ',
      title: 'Разработка на стыке интерфейсов и процессов',
      intro: 'С конца 2020 года работаю с коммерческими веб-проектами. Параллельно администрирую ИТ-инфраструктуру небольшой компании по продаже строительных материалов в Красноярске.',
      experienceTitle: 'Опыт',
      experience: [
        {
          period: 'КОНЕЦ 2020 · ОКОЛО ПОЛУГОДА',
          title: 'Лига А · командная разработка',
          description: 'Работал над несколькими проектами. Более трёх месяцев занимался интернет-магазином ламината для Кастамону.',
        },
        {
          period: 'ПО НАСТОЯЩЕЕ ВРЕМЯ',
          title: 'СтройРемонт · системное администрирование и разработка',
          description: 'Администрирую сеть и 1С: Управление торговлей, УНФ и Бухгалтерию предприятия. Пишу обработки, включая XML-выгрузку товаров для интернет-магазина и товарных фидов. Практикую Яндекс Директ и SEO на действующем магазине.',
        },
      ],
      educationTitle: 'Обучение',
      education: [
        { period: '2018', title: 'Фронтенд-разработчик #3', description: 'HTML Academy · большой курс с упором на доступность и базу фронтенд-разработки.' },
        { period: '2019', title: 'JavaScript, уровень 1', description: 'HTML Academy.' },
        { period: '2020', title: 'React. Разработка сложных клиентских приложений', description: 'HTML Academy.' },
      ],
    },
    contact: {
      eyebrow: '/  03   КОНТАКТЫ', title: 'Мои работы и код',
      description: 'Публичные репозитории и другие проекты доступны на GitHub.',
      github: 'ПРОФИЛЬ НА GITHUB',
    },
    theme: 'Переключить тему', language: 'Переключить язык',
  },
  en: {
    meta: {
      title: 'Yuriy Shustov — web developer',
      description: 'Projects and experience of Yuriy Shustov: web development, e-commerce, automation and 1C.',
    },
    brand: { mark: 'YS', name: 'YURIY SHUSTOV', role: 'WEB DEVELOPER' },
    nav: { work: 'WORK', about: 'ABOUT', contact: 'CONTACT' },
    hero: {
      eyebrow: '// HELLO, I AM',
      title: 'YURIY\nSHUSTOV',
      role: 'FRONTEND  /  FULLSTACK DEVELOPER',
      description: 'I build web applications and online stores, connecting\ninterfaces with business processes and automation.',
      workAction: 'VIEW PROJECTS', aboutAction: 'MORE ABOUT ME',
      experience: '2020', experienceLabel: 'COMMERCIAL WEB WORK',
      cases: '7', casesLabel: 'PUBLISHED PROJECTS',
      skills: ['WEB APPS', 'E-COMMERCE', 'AUTOMATION'],
      location: 'Krasnoyarsk, Russia', focus: 'Web development and automation', scroll: 'SCROLL',
    },
    projects: {
      eyebrow: '/  01   PROJECTS',
      intro: 'From training projects to a live online store',
      items: [
        {
          title: 'StroyRemont24', period: 'LIVE PROJECT',
          description: 'An online building materials store in Krasnoyarsk. I develop its storefront and integrations with the accounting system.',
          stack: 'Next.js · PCSS · React Aria · Prisma · tRPC · React Query · Turborepo · pnpm',
          href: 'https://stroyrem24.ru/', linkText: 'Visit store', featured: true,
        },
        {
          title: 'StroyRemont24 mobile app', period: 'IN DEVELOPMENT',
          description: 'An iOS and Android app in the same Turborepo as the online store. It has not been released yet.',
          stack: 'React Native · Expo · Turborepo',
          href: null, linkText: 'In development', featured: false,
        },
        {
          title: 'Siberian Pine Nuts', period: '2021 · TEAM PROJECT',
          description: 'A landing page for a company in Krasnoyarsk, built with a teammate and managed with October CMS.',
          stack: 'October CMS · Frontend',
          href: 'https://www.sib-nut.com/', linkText: 'Visit site', featured: false,
        },
        {
          title: 'Oleg SE', period: 'CLIENT PROJECT',
          description: 'A website for a company building aerated concrete houses.',
          stack: 'Frontend',
          href: 'https://www.olegse.ru/', linkText: 'Visit site', featured: false,
        },
        {
          title: 'StroyRemont landing page', period: 'ARCHIVED PROJECT',
          description: 'A company landing page later replaced by the StroyRemont24 online store.',
          stack: 'PostCSS · Nunjucks · Rsbuild',
          href: 'https://drmonro.github.io/lp-stroyrem/', linkText: 'Visit landing page', featured: false,
        },
        {
          title: 'Smart Device', period: 'TEST ASSIGNMENT · LIGA A',
          description: 'A responsive multi-page site with attention to accessibility, built as a test assignment for Liga A.',
          stack: 'HTML · CSS · JavaScript · Gulp',
          href: 'https://github.com/drMonro/smart_device', linkText: 'View source', featured: false,
        },
        {
          title: 'Cat Energy', period: 'TRAINING PROJECT · HTML ACADEMY',
          description: 'A responsive, accessible multi-page cat food website.',
          stack: 'HTML · SCSS · JavaScript · Gulp',
          href: 'https://drmonro.github.io/cat/', linkText: 'Visit site', featured: false,
        },
        {
          title: 'Device', period: 'TRAINING PROJECT · HTML ACADEMY',
          description: 'A multi-page gadget store website without a responsive layout.',
          stack: 'HTML · CSS · Gulp',
          href: 'https://drmonro.github.io/device/', linkText: 'Visit site', featured: false,
        },
      ],
    },
    about: {
      eyebrow: '/  02   ABOUT',
      title: 'Building interfaces that work with real business processes',
      intro: 'I have worked on commercial web projects since late 2020. In parallel, I administer the IT infrastructure of a small building materials company in Krasnoyarsk.',
      experienceTitle: 'Experience',
      experience: [
        {
          period: 'LATE 2020 · ABOUT SIX MONTHS', title: 'Liga A · team development',
          description: 'I worked across several projects, including more than three months on a laminate online store for Kastamonu.',
        },
        {
          period: 'ONGOING', title: 'StroyRemont · systems administration and development',
          description: 'I administer the network and 1C systems: Trade Management, Small Business Management and Accounting. I write custom tools, including XML product exports for the online store and product feeds. I also work with Yandex Direct and SEO for the live store.',
        },
      ],
      educationTitle: 'Education',
      education: [
        { period: '2018', title: 'Frontend Developer #3', description: 'HTML Academy · an extensive course focused on accessibility and frontend fundamentals.' },
        { period: '2019', title: 'JavaScript, Level 1', description: 'HTML Academy.' },
        { period: '2020', title: 'React. Developing Complex Client Applications', description: 'HTML Academy.' },
      ],
    },
    contact: {
      eyebrow: '/  03   CONTACT', title: 'My work and code',
      description: 'Public repositories and other projects are available on GitHub.',
      github: 'GITHUB PROFILE',
    },
    theme: 'Switch theme', language: 'Switch language',
  },
} as const;
