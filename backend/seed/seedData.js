export const initialProfile = {
  name: 'Musawir Rehman',
  title: 'Full Stack Developer & AI Learner',
  tagline: 'Full Stack Web Developer with 6+ months of practical software house experience in MERN & SQL, currently learning Agentic AI.',
  about:
    'I am Musawir Rehman, a dedicated Full Stack Developer with 6+ months of hands-on practical experience at LiveTalk Software House. I build reliable and responsive web applications using HTML5, CSS3, JavaScript (ES6+), React, Node.js, Express, MongoDB, and SQL. Currently expanding my skill set by actively learning Agentic AI and exploring autonomous workflows.',
  experience: '6+ Months Experience at LiveTalk Software House',
  experienceYears: '6+ Months Practical Experience',
  company: 'LiveTalk Software House',
  location: 'Pakistan / Remote Worldwide',
  email: 'musawirrehman0808@gmail.com',
  github: 'https://github.com/MusawirRehman',
  linkedin: 'https://www.linkedin.com/in/musawir-rehman/',
  twitter: 'https://twitter.com',
  projectsCompleted: 'Ready for Real Projects',
  statusText: 'Available for Full-time Roles & High-Impact Projects',
  agenticAiStatus: 'Currently Learning & Exploring: Studying Autonomous Agents, LLM Workflows, and Prompt Engineering',
  avatarUrl: '/profile.jpg',
};

export const initialSkills = [
  // Frontend
  { name: 'HTML5 & Semantic Markup', category: 'Frontend', proficiency: 98, icon: 'Layout', isHighlight: true, order: 1 },
  { name: 'CSS3 / Modern Styling', category: 'Frontend', proficiency: 95, icon: 'Palette', isHighlight: true, order: 2 },
  { name: 'JavaScript (ES6+ / Modern JS)', category: 'Frontend', proficiency: 94, icon: 'FileCode', isHighlight: true, order: 3 },
  { name: 'React.js (Hooks, Context, State)', category: 'Frontend', proficiency: 92, icon: 'Atom', isHighlight: true, order: 4 },
  { name: 'Tailwind CSS & Responsive UI', category: 'Frontend', proficiency: 95, icon: 'Sparkles', isHighlight: true, order: 5 },

  // Backend
  { name: 'Node.js Runtime', category: 'Backend', proficiency: 92, icon: 'Server', isHighlight: true, order: 1 },
  { name: 'Express.js Framework', category: 'Backend', proficiency: 93, icon: 'Cpu', isHighlight: true, order: 2 },
  { name: 'RESTful API Architecture', category: 'Backend', proficiency: 95, icon: 'Network', isHighlight: true, order: 3 },
  { name: 'Authentication & Security', category: 'Backend', proficiency: 88, icon: 'ShieldCheck', isHighlight: false, order: 4 },

  // Database & SQL
  { name: 'MongoDB (Primary DB in Projects)', category: 'Database & SQL', proficiency: 95, icon: 'Database', isHighlight: true, order: 1 },
  { name: 'SQL (MySQL / PostgreSQL)', category: 'Database & SQL', proficiency: 90, icon: 'Table', isHighlight: true, order: 2 },
  { name: 'Relational Database Schema Design', category: 'Database & SQL', proficiency: 88, icon: 'GitBranch', isHighlight: true, order: 3 },

  // Agentic AI (Learning Track)
  { name: 'Agentic AI Concepts (Learning)', category: 'Agentic AI', proficiency: 75, icon: 'Bot', isHighlight: true, order: 1 },
  { name: 'Autonomous Agent Workflows (Learning)', category: 'Agentic AI', proficiency: 70, icon: 'Workflow', isHighlight: true, order: 2 },
  { name: 'LLM Function & Tool Calling (Exploring)', category: 'Agentic AI', proficiency: 72, icon: 'Wrench', isHighlight: true, order: 3 },
  { name: 'Prompt Engineering & Directives', category: 'Agentic AI', proficiency: 85, icon: 'Terminal', isHighlight: true, order: 4 },

  // Tools & DevOps
  { name: 'Git & GitHub Collaboration', category: 'Tools & DevOps', proficiency: 92, icon: 'GitPullRequest', isHighlight: true, order: 1 },
  { name: 'Postman & API Testing', category: 'Tools & DevOps', proficiency: 94, icon: 'CheckCircle', isHighlight: true, order: 2 },
  { name: 'Vite & Build Tooling', category: 'Tools & DevOps', proficiency: 90, icon: 'Flame', isHighlight: false, order: 3 },
];

export const initialProjects = [
  {
    title: 'Weather Now — Multi-Provider Weather App',
    slug: 'weather-now-app',
    tagline: 'API-driven React + Vite weather platform with 3-provider auto-fallback chain, offline caching & Urdu/English toggle',
    description:
      'A full-featured, API-driven weather application built with React 19, Vite, and Material UI. Uses a resilient 3-provider fallback chain (OpenWeatherMap, key-less Open-Meteo, and wttr.in) plus multi-API geocoding covering 160+ Pakistan provinces, cities, and districts worldwide, with localStorage offline caching so recent data remains available even if upstream APIs go down.',
    category: 'Frontend',
    tags: ['React 19', 'Vite', 'Material UI', 'Open-Meteo API', 'OpenWeatherMap', 'Geolocation'],
    image: '/projects/weather-now.svg',
    liveUrl: 'https://weather-app-musawir-space.vercel.app',
    githubUrl: 'https://github.com/MusawirRehman/weather-app',
    features: [
      '3-provider weather fallback chain (OpenWeatherMap -> Open-Meteo -> wttr.in) with offline cache',
      'Smart multi-API autocomplete indexing 160+ Pakistan provinces, cities, and global locations',
      'Next 24-hour SVG temperature chart, 10-day forecast, precipitation & Air Quality (AQI, PM2.5, PM10)',
      'English / Urdu (اردو) language toggle, °C / °F conversion, GPS location & OpenStreetMap view',
    ],
    metrics: 'Live • 3-API Fallback',
    featured: true,
    order: 1,
  },
  {
    title: 'AuthApp — Full-Stack Auth & Profile Manager',
    slug: 'auth-app-mern',
    tagline: 'Production-style MERN authentication system with HTTP-only JWT cookies, Google/GitHub OAuth & Cloudinary avatars',
    description:
      'A responsive full-stack authentication and profile management application powered by React, Node.js, Express, and MongoDB (Mongoose). Implements registration and email verification, signed HTTP-only auth cookies, Google and GitHub OAuth sign-in via Passport.js, rate-limited 6-digit email OTP password reset, and Cloudinary avatar uploads.',
    category: 'Full Stack',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT Cookies', 'Passport OAuth', 'Cloudinary'],
    image: '/projects/auth-app.svg',
    liveUrl: '#',
    githubUrl: 'https://github.com/MusawirRehman/AuthApp',
    features: [
      'Signed HTTP-only JWT cookie authentication with protected routes and bcrypt password hashing',
      'Google & GitHub OAuth 2.0 social sign-in alongside email/password login and verification',
      'Rate-limited 6-digit email OTP password recovery (10-minute expiry and attempt limits)',
      'Cloudinary avatar upload pipeline (Multer, JPG/PNG/WebP up to 5 MB) plus Postman collection',
    ],
    metrics: 'JWT + OAuth 2.0',
    featured: true,
    order: 2,
  },
  {
    title: 'LittleFork — Full-Stack E-Commerce Platform',
    slug: 'littlefolk-commerce',
    tagline: 'MERN e-commerce storefront & /admin dashboard with MongoDB transactions, guest order lookup & Express 5 API',
    description:
      'A full-stack e-commerce platform (Littlefolk Commerce) built with React 19, Express 5, and MongoDB Atlas (Mongoose). Includes storefront search, category filtering, persistent cart & favourites, server-validated checkout with transactional stock decrement, guest order lookup/edit/cancel, Google OAuth, and a role-protected /admin workspace.',
    category: 'Full Stack',
    tags: ['React 19', 'Express 5', 'MongoDB', 'Mongoose', 'Zod', 'Google OAuth', 'Nodemailer'],
    image: '/projects/littlefork.svg',
    liveUrl: '#',
    githubUrl: 'https://github.com/MusawirRehman/LittleFork',
    features: [
      'Storefront search, sorting, categories, favourites, and browser-persisted shopping cart',
      'Transactional MongoDB checkout validating prices server-side, stock decrement & delivery fees',
      'Guest order lookup by order number & email with pre-confirmation editing and stock-restoring cancel',
      'Dedicated /admin console for product CRUD, low-inventory alerts, order status & payment verification',
    ],
    metrics: 'Full MERN + Admin',
    featured: true,
    order: 3,
  },
];
