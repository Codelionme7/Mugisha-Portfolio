export const profile = {
  name: "Mugisha Lionel",
  handle: "Codelionme7",
  role: "Backend & AI Systems Engineer",
  location: "Nairobi, Kenya",
  bio: "I turn fragile AI prototypes into production systems. Python, Django, and the pipelines that keep models running without taking the server down.",
  audience:
    "I help early-stage founders get a backend that stays up when real users arrive.",
  status: "GCI World 2026 · University of Tokyo",
  statusNote:
    "A remote apprenticeship in Global Consumer Intelligence — a data placement at the University of Tokyo, not a degree.",
  github: "https://github.com/Codelionme7",
  linkedin: "https://ke.linkedin.com/in/mugisha-lionel",
  email: "mugishalionel02@gmail.com",
  booking:
    "mailto:mugishalionel02@gmail.com?subject=Free%2020-minute%20backend%20review",
  avatar: "/images/avatar.jpg",
  avatarAlt: "Portrait of Mugisha Lionel",
} as const;

export type FeaturedLink = {
  title: string;
  subtitle: string;
  href: string;
  icon: "work" | "note" | "resume" | "mail" | "code" | "services";
  external?: boolean;
};

export const featuredLinks: FeaturedLink[] = [
  {
    title: "Services",
    subtitle: "Health Check, MVP Sprint, Monthly Care",
    href: "/services",
    icon: "services",
  },
  {
    title: "EchoVault AI",
    subtitle: "Dockerized NestJS API, Postgres, tests, and CI",
    href: "https://github.com/Codelionme7/EchoVault-Ai",
    icon: "code",
    external: true,
  },
  {
    title: "StudySquad",
    subtitle: "Django REST API with token auth and OpenAPI",
    href: "https://github.com/Codelionme7/StudySquad",
    icon: "code",
    external: true,
  },
  {
    title: "SafeZone",
    subtitle: "Live product preview, not the production API",
    href: "https://safezone-amber-one.vercel.app/",
    icon: "work",
    external: true,
  },
  {
    title: "AFMAS",
    subtitle: "Rerunnable Python scoring pipeline",
    href: "https://github.com/Codelionme7/AFMAS",
    icon: "code",
    external: true,
  },
  {
    title: "ShadowForge",
    subtitle: "A financial-shock model, not a deployed API",
    href: "https://github.com/Codelionme7/ShadowForge",
    icon: "code",
    external: true,
  },
  {
    title: "Resume",
    subtitle: "ALX, the Tokyo apprenticeship, and shipped work",
    href: "/resume",
    icon: "resume",
  },
];

export type Social = {
  id: "github" | "x" | "linkedin" | "mail";
  label: string;
  href?: string;
  copy?: string;
};

export const socials: Social[] = [
  { id: "github", label: "GitHub", href: profile.github },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin },
];

export type Project = {
  id: string;
  title: string;
  year: string;
  lede: string;
  body: string;
  meta: string;
  href: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    id: "echovault",
    title: "EchoVault AI",
    year: "2026",
    lede: "Proves a service can be booted, tested, and built the same way twice.",
    body: "NestJS API with a Dockerfile and a compose file that runs Postgres 16, Redis, and the API. Unit tests cover storage, crypto helpers, export, and the audio engine, including crash recovery. GitHub Actions typechecks, runs those tests, and builds the backend image. CI itself does not start Postgres.",
    meta: "NestJS · Docker · Postgres · tests · CI",
    href: "https://github.com/Codelionme7/EchoVault-Ai",
  },
  {
    id: "studysquad",
    title: "StudySquad",
    year: "2025–26",
    lede: "Proves a Django REST API with a real domain model, not a reliability pipeline.",
    body: "Matchmaking for students who share courses and free time. Django REST Framework, token auth, serializers, and OpenAPI docs via drf-spectacular. The database checked into settings is SQLite, with a comment that PostgreSQL can be swapped in later. The repo has no test suite, Dockerfile, or GitHub Actions workflow.",
    meta: "Django · REST · token auth · OpenAPI",
    href: "https://github.com/Codelionme7/StudySquad",
  },
  {
    id: "safezone",
    title: "SafeZone",
    year: "2026",
    lede: "Proves the product flow in a browser. It does not prove a production backend.",
    body: "A deployed Next.js preview: register a child, raise an alert, assign a search, submit a sighting, and resolve it. Matching in this build is a client-side demo.",
    meta: "Next.js · live preview",
    href: "https://safezone-amber-one.vercel.app/",
    linkLabel: "Open the app",
  },
  {
    id: "afmas",
    title: "AFMAS",
    year: "2026",
    lede: "Proves a scoring run can be repeated. It is not a hosted API.",
    body: "Python pipeline for a Sovereign Safety Score on model output: linguistic fit, governance, and auditability, then green, yellow, or red. The repo has a pyproject and a demo script. It does not include Docker, a test suite, or CI.",
    meta: "Python · evaluation pipeline",
    href: "https://github.com/Codelionme7/AFMAS",
  },
  {
    id: "shadowforge",
    title: "ShadowForge",
    year: "2026",
    lede: "Proves a shock can be simulated and replayed. It is not a backend for a product.",
    body: "Python model of how a personal or SME balance sheet fails under a calibrated African macroeconomic shock, using Monte Carlo runs. MIT licensed. Treat it as a model, not as evidence of deploys, tests, or an API a founder can call.",
    meta: "Python · simulation",
    href: "https://github.com/Codelionme7/ShadowForge",
  },
];

export const services = [
  {
    name: "Health Check",
    price: "Fixed price, quoted on the call",
    body: "I read the API, the schema, and how you deploy. You get a short memo of what breaks when real users arrive, and the order to fix it.",
  },
  {
    name: "MVP Sprint",
    price: "Fixed price, quoted on the call",
    body: "I build the first backend the product can run on: the API, the database, and a deploy you can repeat.",
  },
  {
    name: "Monthly Care",
    price: "Monthly fee, quoted on the call",
    body: "After launch I keep it up. Small fixes, deploys, and a monthly look at what is failing.",
  },
] as const;

export type Note = {
  slug: string;
  title: string;
  date: string;
  body: string[];
};

export const notes: Note[] = [
  {
    slug: "production",
    title: "Prototypes are not products",
    date: "2026",
    body: [
      "A notebook that scores a model once is not a system. The system is the queue, the retry, the schema, and the log you can trust when the same job runs tomorrow.",
      "I care about that layer: Python and Django services, APIs, PostgreSQL, and the async path that lets a model run in production without pinning the server.",
      "If the demo dies when the laptop sleeps, it was never finished.",
    ],
  },
  {
    slug: "afmas",
    title: "A score you can rerun",
    date: "2026",
    body: [
      "AFMAS exists because a model can look fluent and still be a poor fit for an African language or a local rule. A vibe check does not travel. A pipeline does.",
      "The Sovereign Safety Score splits linguistic fit, governance, and auditability, then paints the result green, yellow, or red. The point is that someone else can run the same demo and get the same number.",
    ],
  },
  {
    slug: "reliability",
    title: "What reliable means in practice",
    date: "2025–26",
    body: [
      "ALX was a year of shipping backend work with a paper trail: containerized services, relational schemas, and REST APIs that stay under version control.",
      "The habit I kept is boring on purpose. Small changes, a migration you can read, a pipeline that fails in public, and a README that says how to run it.",
    ],
  },
];

export const resume = {
  headline:
    "Backend and AI systems engineer. I design Python and Django services, APIs, and the infrastructure that keeps models running in production.",
  sections: [
    {
      title: "Experience",
      items: [
        {
          label: "Data Science Trainee · GCI World 2026",
          detail: "Apr 2026 — present",
          body: "Remote apprenticeship at the University of Tokyo. GCI World 2026 means Global Consumer Intelligence: a data-science placement, not a degree.",
        },
        {
          label: "Backend Software Engineering Trainee · ALX Africa",
          detail: "Jun 2025 — Mar 2026",
          body: "Shipped containerized backends, designed PostgreSQL schemas, and built REST APIs with strict version control and documentation.",
        },
        {
          label: "Backend Engineer · EchoVault AI",
          detail: "2026",
          body: "NestJS API in Docker with Postgres and Redis, unit tests, and a GitHub Actions pipeline that typechecks, tests, and builds the image.",
        },
        {
          label: "Backend Engineer · AFMAS",
          detail: "2026",
          body: "Open-source evaluation engine for LLMs. Python pipelines that ingest, score, and compare model outputs on a fixed rubric.",
        },
      ],
    },
    {
      title: "Education",
      items: [
        {
          label: "ALX Kenya · Back-end Development",
          detail: "Jun 2025 — Mar 2026",
          body: "Software engineering program focused on backend systems, APIs, and databases.",
        },
        {
          label: "ALX Kenya · Professional Foundations",
          detail: "Jun 2025 — Sep 2025",
          body: "Professional foundations for working and communicating in a technical team.",
        },
      ],
    },
    {
      title: "Certification",
      items: [
        {
          label: "Quantum Enigmas · IBM",
          detail: "Issued Jun 2026",
          body: "IBM Quantum Enigmas.",
        },
      ],
    },
  ],
};
