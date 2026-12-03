import type { PersonalData } from "../types";

export const PERSONAL_DATA: PersonalData = {
  fullName: "Gahasa Timothius B.P. Purba",
  shortName: "Gahasa Purba",
  headline: "Software Engineer Assistant Manager of IT Wholesale Banking Development at PT Bank Mandiri (Persero) Tbk",
  location: "Jakarta, Indonesia",
  subLocation: "Lebak, Banten & Jakarta Metropolitan",
  email: "gahasapurba@gahasapurba.com",
  whatsapp: "+628116120030",
  whatsappNumber: "628116120030",
  whatsappLink: "https://api.whatsapp.com/send?phone=628116120030",
  linktree: "https://linktr.ee/gahasapurba",
  resumeUrl: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/gahasapurba",
  github: "https://github.com/gahasapurba",
  portfolio: "https://gahasapurba.com",
  oldPortfolio: "https://gahasapurba.github.io",
  twitter: "@gahasa_purba",
  status: "Available for High-Impact Enterprise Projects & Tech Collaborations",
  avatar: "/images/gahasa-avatar.webp",
  about: "Software Engineer with deep expertise in enterprise wholesale banking architectures, mission-critical financial systems, and modern fullstack applications. Graduated Cum Laude in Software Engineering Technology from Institut Teknologi Del. Currently driving core digital solutions at PT Bank Mandiri (Persero) Tbk across IT Wholesale Banking Development, enterprise integrations, and corporate digital initiatives.",
  summaryNote: "Specialized in translating mission-critical banking business logic into high-performance, resilient, and elegant digital products.",
  
  stats: [
    { label: "Role & Level", value: "Asst. Manager", highlight: "IT Wholesale Banking" },
    { label: "Award", value: "Most Outstanding", highlight: "IT Del Batch 2021" },
    { label: "Graduation", value: "3.57 / 4.00", highlight: "Cum Laude IT Del" },
    { label: "Stack Reach", value: "Full Lifecycle", highlight: "Spring Boot, Laravel, React" }
  ],

  workExperiences: [
    {
      period: "Jun 2024 – Present",
      role: "Software Engineer Assistant Manager",
      department: "IT Wholesale Banking Development (Onboarding & Services)",
      company: "PT. Bank Mandiri (Persero) Tbk",
      type: "Full-time Enterprise",
      location: "Jakarta, Indonesia",
      badge: "Assistant Manager",
      isCurrent: true,
      description: "Spearheading backend and fullstack software development for Bank Mandiri's Wholesale Banking division. Designing resilient APIs, financial ecosystem modules, and mission-critical corporate tools.",
      bullets: [
        "Designing and delivering backend APIs for wholesale banking ecosystem analytics used by relationship managers.",
        "Building data services for multi-period corporate portfolio performance reporting.",
        "Played a key role in designing, developing, and optimizing digital onboarding and service solutions to enhance customer experience across cross-functional teams."
      ],
      tags: ["Java", "Spring Boot", "Enterprise Microservices", "REST API", "SQL", "Wholesale Banking"]
    },
    {
      period: "Jun 2023 – Jun 2024",
      role: "Back End Developer",
      department: "Financial Services Digital Solution",
      company: "PT. Infosys Solusi Terpadu (IST)",
      type: "Full-time Professional",
      location: "Jakarta, Indonesia",
      badge: "Back End Developer",
      isCurrent: false,
      description: "Delivered digital products and solutions to fulfill the need of rapid digital transformation in the Financial Services Industry.",
      bullets: [
        "Collaborated with the agile engineering team in building the BSI (Bank Syariah Indonesia) Mobile Banking application using the Sprint methodology.",
        "Implemented backend microservices using the Java Spring Boot framework with robust API integrations, high-resilience transactional flows, and strict security compliance."
      ],
      tags: ["Java", "Spring Boot", "BSI Mobile Banking", "RESTful API", "Agile / Scrum", "Microservices"]
    },
    {
      period: "Aug 2022 – Dec 2022",
      role: "Full Stack Engineer Intern",
      department: "Full Stack Engineering Division",
      company: "PT. Investree Radhika Jaya Group",
      type: "Fintech Apprenticeship",
      location: "Jakarta, Indonesia",
      badge: "Top 3 Best Apprentice",
      isCurrent: false,
      description: "Built financial marketplace technology solutions connecting funding needs with borrowers in Indonesia's pioneering fintech lending platform.",
      bullets: [
        "Collaborated with the team to build an online book buying & selling marketplace called BukuKu integrated with Laravel framework and Vue.js.",
        "Awarded as one of the Top 3 Best Apprentices judged by final evaluations, comprehensive post-tests, and final project excellence across the Full Stack Engineer division."
      ],
      tags: ["Fintech Lending", "Laravel", "Vue.js", "Full Stack", "Top 3 Apprentice Award"]
    }
  ],

  organizationalExperiences: [
    {
      period: "2024 – Present",
      role: "Pimpro Creative Media",
      organization: "Culture Network Team (CNT) — Group IT APD",
      institution: "PT Bank Mandiri (Persero) Tbk",
      location: "Jakarta, Indonesia",
      badge: "Corporate Leadership Lead",
      description: "Leading creative technology, digital event architecture, and corporate branding kit for Group IT Application Delivery (IT APD).",
      bullets: [
        "Built and maintain the CNT IT APD official portal: events with QR check-in and e-certificates, committee registrations, AKHLAK kudos, aspirations, and role-based admin access.",
        "Built an event attendance and lucky-draw web platform for an internal appreciation dinner, with one-registration-per-device and on-site location checks.",
        "Built an interactive presentation deck and organization portal for the team's leadership.",
        "Spearheaded multimedia workflows and digital communications across internal group officers."
      ],
      tags: ["React", "TypeScript", "Supabase", "Next.js", "Web Audio API", "Corporate Branding"]
    },
    {
      period: "Mar 2021 – Mar 2022",
      role: "Chairman (Ketua Umum)",
      organization: "General Election Commission (KPU IT Del)",
      institution: "Del Institute of Technology",
      location: "Toba, North Sumatra",
      badge: "Chairman",
      description: "Led and oversaw the democratic election process for student leadership across Del Institute of Technology.",
      bullets: [
        "Responsible for organizing the Student Executive Board (BEM) Elections at Del Institute of Technology with utmost fairness and transparency.",
        "Pioneered and implemented a brand-new digital election mechanism: Unique Voting Code (UVC) as a secure, tamper-proof, and efficient election method."
      ],
      tags: ["Leadership", "Electoral Governance", "Unique Voting Code (UVC)", "Campus Democracy"]
    },
    {
      period: "Jun 2021 – Jun 2022",
      role: "Deputy Head of Communication and Information Department",
      organization: "Student Executive Board (BEM IT Del)",
      institution: "Del Institute of Technology",
      location: "Toba, North Sumatra",
      badge: "Deputy Head (Wakil Kepala Departemen)",
      description: "Governing student representative body facilitating communication between the student body and university administration.",
      bullets: [
        "Managed and executed communication and information work programs for BEM IT Del.",
        "Led event media documentations and organized student creative competitions including institutional photography and videography competitions."
      ],
      tags: ["Media Production", "Public Relations", "Student Leadership", "Videography"]
    },
    {
      period: "Sep 2021 – Sep 2022",
      role: "Web Developer Core Member",
      organization: "Google Developer Students Club (GDSC IT Del)",
      institution: "Google Developers / IT Del",
      location: "Toba, North Sumatra",
      badge: "Core Team",
      description: "Hub for students passionate about Google technologies, modern software development, and community learning.",
      bullets: [
        "Designed and coordinated educational workshops to foster tech skills among students, specifically in web development.",
        "Organized fundamental web development webinars attended by 100+ students from Del Institute of Technology."
      ],
      tags: ["Google Technologies", "Web Development", "Tech Community", "Workshops"]
    }
  ],

  projects: [
    {
      id: "cnt-it-apd-web",
      title: "CNT IT APD Official Web Portal",
      subtitle: "Culture Portal for Group IT Application Delivery, Bank Mandiri",
      category: "Enterprise System",
      featured: true,
      metrics: "Live Production • WCAG 2.1 AA",
      image: "/images/projects/cntitapd.webp",
      description: "Official portal of the Culture Network Team (CNT), Group IT Application Delivery, Bank Mandiri: programs and events, committee registrations, multi-period organization charts, a gallery, the brand kit, AKHLAK kudos, and employee aspirations.",
      highlights: [
        "Supabase Auth with super admin and division admin roles; Row Level Security on every table and validated RPCs for public submissions, so registrant data (employee ID, email, WhatsApp, attachments) is readable only by authorized admins.",
        "Event tooling: RSVP, calendar reminders, QR check-in, e-certificates, anonymous post-event pulse surveys (eNPS), and a doorprize draw that can exclude selected attendees.",
        "AKHLAK Kudos with moderation, a server-side rate limit on hashed IPs, a monthly AKHLAK Champion, and shareable kudos cards; an aspirations board with status and replies, including a private channel for personal-data requests under Indonesia's PDP Law.",
        "Encrypted daily backups through GitHub Actions, a strict Content Security Policy, and an 87-scenario master checklist run in 4 matrices (web/mobile × light/dark)."
      ],
      tech: ["React 19", "TypeScript", "Tailwind CSS v4", "TanStack Query", "Supabase (Auth, RLS, RPC, Storage)", "Netlify Edge Functions", "Vitest", "Puppeteer + axe-core"],
      caseStudy: {
        problem: "Committee registrations, event attendance, and recognition for Group IT Application Delivery ran on Excel sheets and Microsoft Forms, so data lived in separate files that admins had to compile and check by hand.",
        approach: [
          "One portal for events, registrations, kudos, and aspirations, with super admin and division admin roles.",
          "Rules such as quotas, unique fields, and deadlines enforced in the database, not in each form.",
          "Row Level Security so personal data is visible only to the admins who need it."
        ],
        outcome: [
          "Built to serve hundreds of employees a day in place of the Excel and Microsoft Forms workflow.",
          "Registrations, QR check-in, and reports live in one place instead of scattered files.",
          "Tested against an 87-scenario master checklist in 4 matrices (web/mobile × light/dark)."
        ]
      },
      links: {
        demo: "https://cntitapd.netlify.app",
        github: "https://github.com/gahasapurba/cntitapd-web",
        internal: false,
        badge: "Bank Mandiri Live Hub"
      }
    },
    {
      id: "bapekkris-web",
      title: "Bapekkris Mandiri Official Web Portal",
      subtitle: "Christian Fellowship Portal for Bank Mandiri Employees",
      category: "Enterprise System",
      featured: true,
      metrics: "Live Production • Installable PWA",
      image: "/images/projects/bapekkris.webp",
      description: "Official website of Bapekkris (Badan Pembinaan Kerohanian Kristen) Bank Mandiri: services and events, registrations, daily devotionals, a Bible reader, a catalogue of 1,000+ hymns, a prayer wall, a gallery, and a live worship-projection console.",
      highlights: [
        "Registration forms with quota, unique-field, and WIB deadline checks enforced atomically in the database; QR check-in at the venue, and status tracking that returns only the status, never the submitted personal data.",
        "Multimedia Live console that drives projector screens on other devices through Supabase Realtime Broadcast, without database writes.",
        "Installable PWA with offline devotionals, Bible, and lyrics; global search (Ctrl/⌘+K); per-page SEO with JSON-LD and a dynamic sitemap; cookie-free page-view analytics.",
        "Role-based admin portal on Supabase Auth and Row Level Security, encrypted daily backups with automatic storage reconciliation, and a 187-case master checklist passed in 4 matrices."
      ],
      tech: ["React 19", "TypeScript", "Tailwind CSS v4", "TanStack Query", "Supabase (Auth, RLS, Realtime, Storage)", "PWA (Workbox)", "Netlify Edge Functions", "Vitest", "Playwright"],
      caseStudy: {
        problem: "Service registrations, attendance, and announcements for Bapekkris Bank Mandiri ran on Excel sheets and Microsoft Forms, so each event meant new forms and manual recaps.",
        approach: [
          "Reusable registration forms with quota, unique-field, and WIB deadline checks enforced atomically in the database.",
          "QR check-in at the venue and a status tracker that never exposes submitted personal data.",
          "Worship tools in the same site: devotionals, a Bible reader, a hymn catalogue, and a live projection console."
        ],
        outcome: [
          "Built to serve hundreds of employees a day in place of the Excel and Microsoft Forms workflow.",
          "Admins manage events and registrants from one role-based portal with encrypted daily backups.",
          "Tested against a 187-case master checklist in 4 matrices (web/mobile × light/dark)."
        ]
      },
      links: {
        demo: "https://bapekkris-mandiri.netlify.app",
        github: "https://github.com/gahasapurba/bapekkris-web",
        internal: false,
        badge: "Bank Mandiri Live Hub"
      }
    },
    {
      id: "ces-wholesale",
      title: "Wholesale Banking Ecosystem Analytics API",
      subtitle: "Corporate Portfolio Analytics for Relationship Managers",
      category: "Fintech & Enterprise",
      featured: true,
      metrics: "Bank Mandiri • Internal System",
      image: null,
      description: "Backend services at Bank Mandiri that give relationship managers a consolidated view of corporate customer performance across banking products.",
      highlights: [
        "Consistent API contracts shared across services and consuming dashboards.",
        "Period-over-period performance comparisons for portfolio monitoring.",
        "Backward-compatible changes so existing dashboards keep working during rollout."
      ],
      tech: ["Java", "Spring Boot", "SQL", "REST API"],
      links: {
        demo: null,
        github: null,
        internal: true,
        badge: "Bank Mandiri Enterprise Core"
      }
    },
    {
      id: "fingrow",
      title: "FinGrow — Digital Banking App",
      subtitle: "Smart Savings Application for Younger Generation",
      category: "Fintech & Enterprise",
      featured: true,
      metrics: "My Digital Academy • Mandiri Bootcamp",
      image: null,
      description: "Digital banking application designed to increase financial literacy and saving motivation among youth, built as the capstone final project during the intensive My Digital Academy Bootcamp by Bank Mandiri.",
      highlights: [
        "Engineered goal-based saving vaults with automated progress tracking.",
        "Built under the direct mentorship of senior Bank Mandiri digital product leaders.",
        "Integrated financial gamification and habit-forming notification hooks."
      ],
      tech: ["Digital Banking", "Java", "Spring Boot", "Fintech UX", "My Digital Academy"],
      links: {
        demo: null,
        github: null,
        internal: false,
        badge: "Bank Mandiri Academy"
      }
    },
    {
      id: "livin-bullion",
      title: "Livin' Bullion & Food Appreciation Engine",
      subtitle: "Realtime Geofenced Attendance & Grand Prize Lucky Draw",
      category: "Fintech & Enterprise",
      featured: true,
      metrics: "325+ Attendees • Live Event",
      image: null,
      description: "Event attendance and lucky-draw platform for an internal Bank Mandiri appreciation dinner, designed to keep check-in fair and the prize draw engaging.",
      highlights: [
        "One registration per device to discourage proxy attendance.",
        "Location check so only guests at the venue can check in.",
        "Admin lucky-draw console with suspense sound effects built on the Web Audio API."
      ],
      tech: ["Next.js", "React 19", "Web Audio API", "Geolocation", "Canvas Confetti", "TailwindCSS"],
      links: {
        demo: null,
        github: null,
        internal: false,
        badge: "Internal Event Platform"
      }
    },
    {
      id: "gahasa-finance",
      title: "Gahasa Finance — Personal Finance Dashboard",
      subtitle: "Budgeting, Spending & Asset Tracker as an Installable Web App",
      category: "Personal Software",
      featured: true,
      metrics: "v2.0 • Owner-Only Access",
      image: null,
      description: "Personal finance web app for daily spending, monthly budgets with automatic savings allocation, and asset tracking, built for long-term daily use on phone and laptop.",
      highlights: [
        "AI Chat parser that turns free-form notes (e.g. 'coffee 28k at 09:15') into several transactions, reviewed before saving.",
        "Configurable allocation rules, budget alerts, recurring expenses generated by a database function, and Excel/CSV export written in-house with formula-injection protection.",
        "Row Level Security limited to the owner account, a privacy PIN that hides amounts, a strict Content Security Policy, a PWA that never caches financial data, and encrypted daily backups.",
        "Tested with Vitest, RLS tests on PGlite, Puppeteer flows against a mock Supabase with synthetic data, axe-core, and a 101-case master checklist in 4 matrices."
      ],
      tech: ["React 19", "TypeScript", "React Router", "TanStack Query", "Recharts", "Supabase (Auth, RLS, RPC)", "PWA", "Vitest"],
      caseStudy: {
        problem: "I wanted one place to manage my money and keep daily spending, monthly budgets, and savings under control.",
        approach: [
          "An AI Chat parser that turns a free-form note into several transactions, reviewed before saving.",
          "Allocation rules that split income into budgets and savings automatically, with alerts and recurring expenses.",
          "Owner-only access, a privacy PIN that hides amounts, and no offline caching of financial data."
        ],
        outcome: [
          "Daily expenses can be logged from one note instead of a form per item.",
          "Budgets, spending, and assets are visible together on phone and laptop.",
          "Tested against a 101-case master checklist in 4 matrices (web/mobile × light/dark)."
        ]
      },
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/gahasa-financial-dashboard",
        internal: false,
        badge: "Personal App \u00b7 v2.0"
      }
    },
    {
      id: "quick-drop",
      title: "QuickDrop — Cross-Device Clipboard",
      subtitle: "Realtime Text, Image & File Transfer Across Networks",
      category: "Tool & Utility",
      featured: true,
      metrics: "v2.0 • Owner-Only Access",
      image: "/images/projects/quickdrop.webp",
      description: "Personal web app for sending text, images, and files between phone and laptop instantly, even on different networks, built as a replacement for AirDrop where office device policies block it.",
      highlights: [
        "Realtime delivery with Supabase Realtime and catch-up after going offline; paste or drag-and-drop anything, and copy images straight to the clipboard.",
        "Resumable large uploads (TUS, 6 MB chunks) that continue after a page reload, plus pinning, server-side search, and automatic expiry that runs only after the nightly backup succeeds.",
        "Supabase Auth with owner-only Row Level Security, a private storage bucket served through 1-hour signed URLs, and a strict Content Security Policy.",
        "Encrypted daily backups of database and storage, and a 69-case master checklist automated with Playwright and axe-core in 4 matrices."
      ],
      tech: ["React 19", "TypeScript", "Tailwind CSS v4", "TanStack Query", "Supabase (Auth, RLS, Realtime, Storage)", "Vitest", "Playwright"],
      caseStudy: {
        problem: "Moving text, screenshots, and files between my laptop and phone was a hassle, especially across different networks or where AirDrop is not available.",
        approach: [
          "Realtime delivery with Supabase Realtime, plus catch-up for anything sent while a device was offline.",
          "Resumable uploads in 6 MB chunks, so large files continue after a page reload.",
          "Owner-only access with files in a private bucket served through short-lived signed URLs."
        ],
        outcome: [
          "Paste or drop on one device and it appears on the other in real time.",
          "Works across networks and on office devices where AirDrop is blocked.",
          "Tested against a 69-case master checklist automated with Playwright and axe-core in 4 matrices."
        ]
      },
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/quick-drop-tools",
        internal: false,
        badge: "Personal App \u00b7 v2.0"
      }
    },
    {
      id: "meat-nauli",
      title: "MeatNauli Tourism & Artisan Commerce",
      subtitle: "Community Tourism & E-Commerce for Toba Regency",
      category: "Fullstack Web",
      featured: true,
      metrics: "National Impact • Toba Lake Culture",
      image: "/images/projects/meatnauli.webp",
      description: "Tourism website for a tourist village called Meat in Toba, North Sumatra. Features tourist information, blogs, Q&A forums, and an artisan marketplace.",
      highlights: [
        "Built using Laravel with Laravel Socialite, Laravel Excel, and PDF Export.",
        "Integrated RajaOngkir API for dynamic shipping calculations and Instagram API.",
        "Delivered direct digital visibility for local Lake Toba weavers and homestays."
      ],
      tech: ["PHP", "Laravel", "MySQL", "RajaOngkir API", "Instagram API", "Bootstrap"],
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/meatnauli",
        internal: false,
        badge: "Live Community Project"
      }
    },
    {
      id: "nusabelajar",
      title: "NusaBelajar — Online Learning Platform",
      subtitle: "E-Learning Ecosystem with Midtrans Payment Gateway",
      category: "Fullstack Web",
      featured: true,
      metrics: "Interactive Classes • Mentor Q&A",
      image: "/images/projects/nusabelajar.webp",
      description: "An online learning platform that provides interactive classes, technical articles, and direct mentor discussion forums.",
      highlights: [
        "Integrated Midtrans payment gateway for automated class enrollment checkouts.",
        "Google Sign-In authentication via Laravel Socialite and automated certificate generation using Laravel DOM PDF.",
        "High-performance course listing with server-side Laravel DataTables."
      ],
      tech: ["PHP", "Laravel", "Midtrans Gateway", "Laravel Socialite", "MySQL"],
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/nusabelajar",
        internal: false,
        badge: "Education Platform"
      }
    },
    {
      id: "laelaekalam-store",
      title: "Laelaekalam Store — Fullstack Marketplace",
      subtitle: "Multi-Vendor Marketplace with Payment Gateway & Admin Panel",
      category: "Fullstack Web",
      featured: false,
      metrics: "Payment Gateway • Admin Panel",
      image: "/images/projects/store.webp",
      description: "Marketplace application built using Laravel and Vue.js featuring complete transaction lifecycle, payment gateway integration, and administrative controls.",
      highlights: [
        "Seamless buyer-seller transaction flows backed by secure payment gateway.",
        "Admin control panel for managing vendors, catalog items, and payout balances.",
        "Reactive frontend catalog powered by Vue.js components."
      ],
      tech: ["Laravel", "Vue.js", "Payment Gateway", "MySQL", "REST API"],
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/laelaekalam-store",
        internal: false,
        badge: "E-Commerce"
      }
    },
    {
      id: "sip-del",
      title: "SIP Del — Logistics & Commodity System",
      subtitle: "Campus Procurement Management for Del Institute of Technology",
      category: "Enterprise System",
      featured: false,
      metrics: "Campus Operations • Approval Flow",
      image: "/images/projects/sipdel.webp",
      description: "Information system engineered for managing submissions, receipts, and payments of campus commodities at the Del Institute of Technology.",
      highlights: [
        "Automated PDF invoice generation and audit receipt printing via Laravel DOM PDF.",
        "Multi-tier departmental approval workflow for items procurement.",
        "Structured relational database schema for asset tracking."
      ],
      tech: ["PHP", "Laravel", "MySQL", "DOM PDF", "IT Del Core"],
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/sip-del",
        internal: false,
        badge: "Campus System"
      }
    },
    {
      id: "kawanpeduli",
      title: "KawanPeduli — COVID-19 Information Portal",
      subtitle: "Realtime Statistics & Community Discussion Forum",
      category: "Fullstack Web",
      featured: false,
      metrics: "Realtime Statistics • QnA Forum",
      image: "/images/projects/kawanpeduli.webp",
      description: "Public health information hub presenting realtime COVID-19 statistics in Indonesia alongside community blogs and moderation forums.",
      highlights: [
        "Integrated KawalCorona API for live case counts, recoveries, and active medical alerts.",
        "Community discussion board with user authentication and comment threads.",
        "PDF statistical export and SweetAlerts UX."
      ],
      tech: ["PHP", "Laravel", "KawalCorona API", "Socialite", "MySQL"],
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/kawanpeduli",
        internal: false,
        badge: "Social Platform"
      }
    },
    {
      id: "spk-jenis-pupuk",
      title: "SPK Jenis Pupuk (COPRAS Method)",
      subtitle: "Decision Support System for Agricultural Fertilizer Selection",
      category: "Tool & Utility",
      featured: false,
      metrics: "COPRAS Algorithm • Multi-Criteria",
      image: "/images/projects/spkjenispupuk.webp",
      description: "Decision Support System to determine optimal artificial fertilizer types for rice crops using the Complex Proportional Assessment (COPRAS) mathematical algorithm.",
      highlights: [
        "Rigorous multi-attribute decision-making calculations implemented in PHP.",
        "Ranking matrix calculation with dynamic weighting for agricultural criteria.",
        "Clean interactive dashboard for agronomists and farmers."
      ],
      tech: ["PHP", "Laravel", "COPRAS Algorithm", "Decision Support", "MySQL"],
      links: {
        demo: null,
        github: "https://github.com/gahasapurba/spk-jenis-pupuk",
        internal: false,
        badge: "Scientific DSS"
      }
    },
    {
      id: "cnt-presentation",
      title: "CNT IT APD Strategic Portal & Deck",
      subtitle: "Corporate Culture Network Organigram & Budget Cloud Sync",
      category: "Enterprise System",
      featured: false,
      metrics: "Live Sync • Dual Mode (Deck & Web)",
      image: null,
      description: "Interactive executive portal for Group IT APD's Culture Network Team. Unifies organizational structures, Pimpro budget allocations (RAB), and digital presentation slides.",
      highlights: [
        "Dual presentation mode: responsive web view and high-impact 16:9 full-screen slide deck.",
        "Cloud sync fallback engine with local storage offline persistence.",
        "Interactive organigram nodes with division badges and portfolio metrics."
      ],
      tech: ["Vite", "React", "Netlify Blobs", "CSS Glassmorphism"],
      links: {
        demo: null,
        github: null,
        internal: false,
        badge: "Internal Executive Tool"
      }
    },
  ],

  skills: {
    backend: [
      "Java (Spring Boot)",
      "PHP (Laravel)",
      "Node.js / Express",
      "Microservices Architecture",
      "RESTful API Contract Design",
      "SQL & Relational DBs (PostgreSQL, MySQL, Oracle)",
      "Supabase (PostgreSQL RLS, RPC, Realtime, Storage)"
    ],
    frontend: [
      "React / Next.js",
      "TypeScript",
      "TanStack Query",
      "Vue.js",
      "Modern CSS & Responsive UI",
      "TailwindCSS & Design Tokens",
      "Web Audio API & Canvas Graphics"
    ],
    architecture: [
      "Wholesale Banking & Financial Tech",
      "System Security & Device Fingerprinting",
      "Geofencing & Location Verification",
      "Application Security (RLS, CSP, Encrypted Backups)",
      "Automated Testing (Vitest, Playwright, axe-core)",
      "Accessibility (WCAG 2.1 AA)",
      "CI/CD & Cloud Deployments (GitHub Actions, Netlify, Docker, Git)"
    ]
  },

  recommendations: [
    {
      author: "Raymond Gandi Saor Simamora",
      role: "Business System Testing & Implementation Staff",
      company: "Mandiri Utama Finance",
      text: "Gahasa is a passionate and talented individual who brings a unique perspective and strong work ethic to every task he takes on. I am confident he will succeed in any professional environment and am happy to recommend Gahasa for any opportunities he pursues.",
      date: "August 2024",
      relation: "Professional Peer & Collaborator"
    }
  ],

  education: [
    {
      institution: "Del Institute of Technology (IT Del)",
      degree: "Undergraduate Applied Bachelor of Software Engineering Technology (SET)",
      honor: "GPA 3.57 / 4.00 (Cum Laude)",
      period: "Aug 2019 – Aug 2023",
      location: "Laguboti, Toba, North Sumatera, Indonesia",
      award: "Awarded as The Most Outstanding Student of IT Del Batch 2021 ('Sisean Na Pantas')",
      details: "Top percentile graduate with specialization in Software Engineering, relational database systems, enterprise programming, and leadership in student government (BEM IT Del)."
    },
    {
      institution: "SMA Swasta Budi Mulia Pematangsiantar",
      degree: "High School Diploma (Science & Mathematics)",
      honor: "Alumnus 2019",
      period: "2016 – 2019",
      location: "Pematangsiantar, Sumatera Utara",
      details: "Rigorous analytical training in exact sciences, computer science basics, and extracurricular activities."
    }
  ]
};
