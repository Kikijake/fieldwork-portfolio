export type ProjectLink = {
  label: string;
  href: string;
  kind?: "demo" | "code";
};

export const projectLinks = {
  zayos: { label: "zayos.com.mm", href: "https://zayos.com.mm/" },
  tokenation: { label: "tokenation.shop", href: "https://www.tokenation.shop/" },
  tdwh: { label: "thadarwinthtallogistics.com", href: "https://www.thadarwinthtallogistics.com/" },
  greenParadise: { label: "greenparadisetravellaos.com", href: "https://greenparadisetravellaos.com/" },
} as const;

export const zayosWorkstreams = [
  "Orders & payments",
  "Inventory & delivery",
  "Messenger & Telegram",
  "Subscription billing",
];

export const zayosTags = ["PostgreSQL LISTEN/NOTIFY", "WebSockets", "TanStack Query", "Zustand"];

export const tokenationPillars = [
  {
    title: "Storefront",
    detail: "React 19, Vite, HeroUI and TanStack Query — catalog, cart, checkout and customer account flows.",
  },
  {
    title: "Core API",
    detail: "Express 5 and TypeScript on Prisma/PostgreSQL, with WebSockets, JWT and Google OAuth 2.0.",
  },
  {
    title: "Admin dashboard",
    detail: "A separate role-based workspace for orders, inventory, vouchers, wallets, finance and analytics.",
  },
] as const;

export const tokenationFeatures = [
  "Three-application monorepo: storefront, admin dashboard and REST API",
  "Digital fulfillment, vouchers, brand wallets and reporting",
  "WebSocket order chat with extensible messaging integrations",
  "Nginx, PM2 and Docker Compose in production",
];

export type ProjectCard = {
  id: string;
  title: string;
  kind: string;
  tone: "green" | "marigold" | "leaf" | "lime";
  image: string;
  imageAlt: string;
  sentence: string;
  tags: string[];
  links: ProjectLink[];
};

export const projectCards: ProjectCard[] = [
  {
    id: "thadar",
    title: "Thadar Wint Htal Logistics",
    kind: "Freelance · Client work",
    tone: "marigold",
    image: "/media/tdwh.webp",
    imageAlt: "Thadar Wint Htal Logistics homepage with a cargo ship hero, service cards and latest news",
    sentence:
      "I built a full corporate site and an admin CMS for a logistics company, so its team can keep services, portfolio and blog posts up to date.",
    tags: ["Next.js", "NestJS", "MySQL"],
    links: [{ label: "Visit the website", href: projectLinks.tdwh.href }],
  },
  {
    id: "green-paradise",
    title: "Green Paradise Travel Laos",
    kind: "Freelance · Travel",
    tone: "green",
    image: "/media/greenparadise.webp",
    imageAlt:
      "Green Paradise Travel Laos homepage with a golden-hour river landscape and a Discover the Magic of Laos headline",
    sentence:
      "I refined the pages and kept tour packages current for a Laos-based travel company.",
    tags: ["WordPress", "Elementor"],
    links: [{ label: "Visit the website", href: projectLinks.greenParadise.href }],
  },
  {
    id: "phoo-phoo",
    title: "Ye Htet Loves Phoo Phoo",
    kind: "Valentine's gift",
    tone: "marigold",
    image: "/media/projects/phoo-phoo.webp",
    imageAlt: "Ye Htet Loves Phoo Phoo landing screen with a bright pink heart-filled background",
    sentence:
      "A quiz and puzzle site I made as a Valentine's gift for my girlfriend. It has points, logic puzzles and trivia — and I finished it on time for 14 February.",
    tags: ["React", "Bootstrap", "LottieFiles", "SCSS"],
    links: [
      { label: "Live site", href: "https://yeyelovesphoophoo.onrender.com" },
      { label: "GitHub", href: "https://github.com/Kikijake/For_my_love", kind: "code" },
    ],
  },
  {
    id: "lian-za-biak",
    title: "Lian Za Biak Portfolio",
    kind: "For a friend",
    tone: "lime",
    image: "/media/projects/lian-za-biak.webp",
    imageAlt: "Lian Za Biak portfolio homepage with bread photography and a welcome message",
    sentence:
      "A portfolio for my friend Lian, who was moving abroad to work in a bakery. It puts his baking front and centre and works nicely on a phone.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: [
      { label: "Live site", href: "https://kikijake.github.io/LianZaBiak-Portfolio" },
      { label: "GitHub", href: "https://github.com/Kikijake/LianZaBiak-Portfolio", kind: "code" },
    ],
  },
  {
    id: "htet-htet-oo-lwin",
    title: "Htet Htet Oo Lwin Portfolio",
    kind: "For a friend",
    tone: "lime",
    image: "/media/projects/htet-htet-oo-lwin.webp",
    imageAlt: "Htet Htet Oo Lwin portfolio homepage with a pink stack-of-books hero and an introduction",
    sentence:
      "A personal site for my friend Htet Htet Oo Lwin, who is working toward becoming a teacher — her background, teaching philosophy and achievements on one clean, responsive page.",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    links: [
      { label: "Live site", href: "https://htet-htet-oo-lwin-portfolio.netlify.app" },
      { label: "GitHub", href: "https://github.com/Kikijake/Portfolio_HtetHtetOoLwin", kind: "code" },
    ],
  },
  {
    id: "easy-card",
    title: "Easy Card",
    kind: "Personal project",
    tone: "green",
    image: "/media/projects/easy-card.webp",
    imageAlt:
      "Easy Card editor with a finished sticker card on the canvas and backgrounds and stickers panels on the right",
    sentence:
      "A little browser tool I built for making card designs: set the proportions, pick a background colour or upload an image, add stickers and download the result.",
    tags: ["React", "html-to-image", "Bootstrap", "SCSS"],
    links: [
      { label: "Live demo", href: "https://easy-card.onrender.com/" },
      { label: "GitHub", href: "https://github.com/Kikijake/Easy-Card", kind: "code" },
    ],
  },
  {
    id: "kiki-todo",
    title: "KiKiToDoList",
    kind: "Personal project",
    tone: "green",
    image: "/media/projects/kiki-todo.webp",
    imageAlt: "KiKiToDoList welcome screen with a small robot illustration and a Start button",
    sentence:
      "A to-do app I built to get comfortable with Redux. You can add, edit, check off and delete tasks, and a small JSON backend keeps them in place.",
    tags: ["React", "Redux", "JSON Server", "Bootstrap", "LottieFiles", "SCSS"],
    links: [
      { label: "Live demo", href: "https://kikitodolist.onrender.com" },
      { label: "GitHub", href: "https://github.com/Kikijake/TodolistWithReactRedux", kind: "code" },
    ],
  },
  {
    id: "kikis-pet-store",
    title: "Kiki's Pet Store",
    kind: "Storefront + admin",
    tone: "leaf",
    image: "/media/projects/kikis-pet-store.webp",
    imageAlt: "Kiki's Pet Store homepage with a sidebar of product categories and a large dog photo",
    sentence:
      "A pet store platform with a customer shop for food and care products, plus an admin side for managing products, orders and articles.",
    tags: ["Blade", "Laravel", "Bootstrap", "SCSS"],
    links: [{ label: "GitHub", href: "https://github.com/Kikijake/kiki-s_petstore", kind: "code" }],
  },
  {
    id: "pizza-order",
    title: "Pizza Order System",
    kind: "Web app",
    tone: "marigold",
    image: "/media/projects/pizza-order-system.webp",
    imageAlt: "Pizza Order System admin menu with a list of pizzas, prices and categories",
    sentence:
      "A pizza ordering system where customers browse the menu, choose sizes and toppings, build a cart and place an order.",
    tags: ["Vue", "Laravel", "MySQL"],
    links: [],
  },
];
