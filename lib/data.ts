// Single source for every fact on the site. Dates are month and year as listed on the résumé.

export type Img = { src: string; alt: string; width: number; height: number };

export type Agent = {
  id: "arator" | "opener" | "hiraku";
  name: string;
  date: string;
  stack: string[];
  summary: string;
  steps: { title: string; body: string }[];
  url: string;
  linkLabel: string;
  image: Img;
  note: string;
};

export type ClientSite = {
  id: string;
  name: string;
  kind: string;
  date: string;
  stack: string[];
  summary: string;
  url: string;
  /** Tall stitched screenshot. Omitted for login-only back offices. */
  image?: Img;
  /** Shown instead of a screenshot when the site holds private data. */
  privateNote?: { label: string; title: string[]; modules: string[] };
};

export type App = {
  id: string;
  name: string;
  date: string;
  stack: string[];
  summary: string;
  figure: { value: string; countTo?: number; label: string };
  bullets: string[];
  link: { href: string; label: string };
};

export const profile = {
  name: "Omar Abo-Elmaaty",
  firstName: "Omar",
  lastName: "Abo-Elmaaty",
  initials: "OA",
  title: "Full-Stack Engineer",
  siteUrl: "https://portfolio-azure-eight-54.vercel.app",
  intro:
    "I build websites, online stores and the systems behind them, from the first screen to the deploy script.",
  statement:
    "Since July 2024 I have shipped client stores, brand sites and back offices, three agent products at GRINDA AI and two apps. Most of them run in English and Arabic, right to left included.",
  stats: [
    { value: "760", countTo: 760, label: "tests in Arator’s CI suite" },
    { value: "3", countTo: 3, label: "agent products" },
    { value: "2024", label: "at GRINDA AI since Jul" },
  ],
  photo: { src: "/images/omar.webp", alt: "Omar Abo-Elmaaty in a black linen shirt", width: 720, height: 960 },
  aboutLead:
    "Full-stack engineer at GRINDA AI since 2024. I like owning the whole path: interface, API, auth, CI and the deploy that puts it live.",
  roles: [
    { title: "Full-Stack Engineer, GRINDA AI", detail: "Aug 2024 to now · Remote, Seoul and Egypt" },
    { title: "Front-End Intern, GRINDA AI", detail: "Jul to Aug 2024" },
    { title: "B.Sc. Software Industry and Multimedia", detail: "Alexandria University, 2020 to 2024 · GPA 3.0" },
  ],
  skills: [
    { group: "Front end", items: "React, Next.js, React Native, Expo, Tailwind CSS, GSAP" },
    { group: "Back end", items: "Node.js, Express, FastAPI, Flask, REST, GraphQL, tRPC, AWS" },
    { group: "Data and auth", items: "PostgreSQL, Prisma, Supabase, Firebase, SQLite, JWT" },
    { group: "Shipping", items: "Git, GitHub Actions, Docker, Linux, Redis, Sentry" },
    { group: "Languages", items: "TypeScript, JavaScript, Python, SQL. Arabic and English." },
  ],
  contact: {
    email: "omaraboulmaaty.11@gmail.com",
    phone: "+20 106 620 6278",
    phoneHref: "tel:+201066206278",
    linkedin: { href: "https://www.linkedin.com/in/omar-aboulmaaty-983b66277", label: "omar-aboulmaaty" },
    github: { href: "https://github.com/OMar22112", label: "OMar22112" },
    resume: "/Omar-Abo-Elmaaty-Resume.pdf",
  },
  updated: "Dec 2026",
};

export const agents: Agent[] = [
  {
    id: "arator",
    name: "Arator",
    date: "Sep 2026",
    stack: ["Next.js", "TanStack Query", "PostgreSQL"],
    summary: "A platform for running AI employees, with live run status and safe execution.",
    steps: [
      { title: "Live run view", body: "Real-time call counts and last-event age for every run." },
      { title: "Stall detector", body: "Tells a slow run from a hung one." },
      { title: "Errors people can act on", body: "Raw harness errors mapped to plain failure messages." },
      { title: "760-test CI suite", body: "Every change shipped through mockup-first approvals." },
    ],
    url: "https://arator.rinda.ai/",
    linkLabel: "arator.rinda.ai",
    image: { src: "/images/arator.webp", alt: "Arator landing page", width: 1200, height: 593 },
    note: "Illustration of the run view. Values are not real data.",
  },
  {
    id: "opener",
    name: "Opener",
    date: "Jun 2026",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Playwright"],
    summary: "Finds buyers on Reddit and drafts replies. Nothing posts without a person.",
    steps: [
      { title: "Two-tier scoring", body: "Each post is scored for buying intent, then for product fit." },
      { title: "Approval queue", body: "Drafted replies wait for a human to approve them." },
      {
        title: "Fallback ladder",
        body: "OAuth, then public JSON, then RSS, then the browser, so reads keep working when a host cuts it off.",
      },
      {
        title: "Account health",
        body: "Spots shadowbans from RSS visibility and counts removals over a true rolling 7 days.",
      },
    ],
    url: "https://autonomous-reddit-markter.rinda.ai",
    linkLabel: "Preview",
    image: { src: "/images/opener.webp", alt: "Opener dashboard", width: 1200, height: 596 },
    note: "Illustration of how it works.",
  },
  {
    id: "hiraku",
    name: "HIRAKU",
    date: "Jun 2026",
    stack: ["Next.js", "Playwright", "Prisma", "n8n"],
    summary: "Fills and submits Japanese contact forms end to end, for B2B outreach in Japan.",
    steps: [
      {
        title: "Fills the form",
        body: "Playwright with an LLM field mapper and deterministic fallbacks, so it works even without an AI key.",
      },
      { title: "Learns once", body: "Remembers answers to fields it couldn't fill and stops asking after the first time." },
      { title: "Sends safely", body: "SSRF protection, no-solicitation checks, CAPTCHA handed to a person." },
      { title: "340 unit tests", body: "Dashboard and site in Japanese, English and Korean, with a WebGL hero." },
    ],
    url: "https://japan-b2b-agent.rinda.ai",
    linkLabel: "Preview",
    image: { src: "/images/hiraku.webp", alt: "HIRAKU landing page", width: 1200, height: 592 },
    note: "Illustration with sample form values.",
  },
];

const tall = (id: string, name: string): Img => ({
  src: `/images/${id}-tall.webp`,
  alt: `${name} website`,
  width: 900,
  height: 1599,
});

export const clientSites: ClientSite[] = [
  {
    id: "rfoof",
    name: "Rfoof",
    kind: "Store platform website",
    date: "Oct 2026",
    stack: ["Next.js", "Tailwind", "GitHub Actions"],
    summary:
      "Bilingual company site with Rfoof Market, a store directory on the live API, forms into the backend, FTPS deploys and an app /download link with cookieless tracking.",
    url: "https://rfoof.online/",
    image: tall("rfoof", "Rfoof"),
  },
  {
    id: "velor",
    name: "Velor House",
    kind: "Jewellery boutique",
    date: "Dec 2026",
    stack: ["Next.js", "GSAP", "Lenis"],
    summary:
      "Cinematic intro, filters by category and occasion, product pages, cart and checkout, one catalog service over the API, and a client admin.",
    url: "https://velor-house.com/",
    image: tall("velor", "Velor House"),
  },
  {
    id: "shalfa",
    name: "Shalfa",
    kind: "Gents tailoring store",
    date: "Nov 2026",
    stack: ["Next.js", "GSAP", "Lenis"],
    summary:
      "A scroll-driven home film for an Emirati tailoring brand, line and grid product views, a zoomable gallery and an admin panel.",
    url: "https://shalfa.ae/en/",
    image: tall("shalfa", "Shalfa"),
  },
  {
    id: "ash",
    name: "Ash Delights",
    kind: "Chocolate store",
    date: "Nov 2026",
    stack: ["Next.js", "GitHub Actions"],
    summary:
      "Bilingual storefront with a cart drawer and a separate admin. Every push builds, uploads through cPanel, clears the NGINX cache and runs a smoke test.",
    url: "https://ashdelights.com/",
    image: tall("ash", "Ash Delights"),
  },
  {
    id: "crumbi",
    name: "Crumbi",
    kind: "Cookie store and admin",
    date: "Nov 2026",
    stack: ["Next.js", "Tailwind"],
    summary:
      "Accounts, server cart, orders and MyFatoorah payments, plus a staff panel with sales, orders, Excel export, stock, discount codes and a page editor.",
    url: "https://crumbi.ae/",
    image: tall("crumbi", "Crumbi"),
  },
  {
    id: "lilly",
    name: "Lilly France",
    kind: "Brand website",
    date: "Nov 2026",
    stack: ["Next.js", "Tailwind"],
    summary:
      "English and French brand site with per-language SEO, a sitemap and self-hosted fonts, shipped as a static export.",
    url: "https://lilly-france.com/en/",
    image: tall("lilly", "Lilly France"),
  },
  {
    id: "roaia",
    name: "ROAIA Herbs",
    kind: "B2B export website",
    date: "Nov 2026",
    stack: ["Next.js", "Tailwind"],
    summary:
      "Export site in 8 languages for an Egyptian herbs and spices exporter, with a client admin and build-time API snapshots.",
    url: "https://roaiaherbs.com/",
    image: tall("roaia", "ROAIA Herbs"),
  },
  {
    id: "elmhoor",
    name: "Elmhoor",
    kind: "Salon admin dashboard",
    date: "Nov 2026",
    stack: ["React", "Vite", "TanStack Query"],
    summary:
      "Reception dashboard in Arabic and English, with live alerts for new bookings, payments and café orders that don't flood staff on first load.",
    url: "https://crm.elmhoor.ae/",
    privateNote: {
      label: "crm.elmhoor.ae, staff login. No screenshot: private client data.",
      title: ["Salon", "back office"],
      modules: ["Bookings", "Café orders", "Customers", "Payments", "Revenue", "Services", "Offers", "Banners", "Settings"],
    },
  },
];

export const apps: App[] = [
  {
    id: "wimmo",
    name: "Wimmo",
    date: "Oct 2026",
    stack: ["React Native", "Expo", "AWS", "RevenueCat"],
    summary: "Offline-first focus app on Google Play that turns a vague task into small first steps.",
    figure: { value: "182", countTo: 182, label: "server tests on the AWS backend" },
    bullets: [
      "On-device SQLite, English and Arabic RTL.",
      "Planner behind an AWS Lambda proxy, with a validator that rejects malformed plans.",
      "Play Billing and RevenueCat, with access decided on the server from verified store webhooks.",
    ],
    link: { href: "https://play.google.com/store/apps/details?id=ai.nexarlabs.focus", label: "Google Play" },
  },
  {
    id: "excel",
    name: "Excel-Smart",
    date: "Jun 2026",
    stack: ["Next.js", "FastAPI", "Better Auth", "Redis"],
    summary: "Bilingual SaaS that turns messy Excel workbooks into clean, verified accounting records.",
    figure: { value: ".xlsx", label: "checked on the server before anything is imported" },
    bullets: [
      "Multi-tenant auth with signed JWT assertions and strict per-tenant isolation.",
      "Excel export and PDF statements.",
      "Full RTL, dark mode, a keyboard command palette, Sentry and Redis rate limiting.",
    ],
    link: {
      href: "https://drive.google.com/file/d/14RssO__HQ3aNVR0SfwXkzb94GXCiIfzy/view?usp=sharing",
      label: "Demo video",
    },
  },
];

/** Work grouped by category. */
export const work = { agents, clientSites, apps };
