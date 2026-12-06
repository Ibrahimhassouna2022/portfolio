// عدّل بياناتك من هنا بسهولة لاحقًا
export const site = {
  name: "Ibrahim Falah Hassouna",
  firstName: "Ibrahim",
  brand: "Ibrahim.",
  role: "Full-Stack Developer · Laravel & React",
  email: "ibrahimhassona785@gmail.com",
  phone: "0593280628",
  whatsapp: "970593280628",
  whatsappLink: "https://wa.me/970593280628",
  location: "Gaza, Palestine",
  linkedin: "https://www.linkedin.com/in/ibrahim-hassoua-b364013aa",
  github: "https://github.com/Ibrahimhassouna2022",
  twitter: "#",
  cvUrl: "/Ibrahim-Hassouna-CV.pdf",
  languages: "Arabic, English",
  freelance: "Available",
  nationality: "Palestinian",
  education:
    "Bachelor's in Software Development — Islamic University of Gaza (2022–2026, Excellent)",
  stats: {
    years: "3+",
    projects: "10+",
    clients: "5+",
  },
  heroText:
    "Full-Stack Developer specializing in Laravel and React — I build reliable products end-to-end: clean APIs, solid databases, and modern React interfaces, with a focus on performance, clarity, and delivery.",
  aboutTitle: "Engineer-minded developer who ships clean, scalable systems",
  aboutText:
    "Software Development graduate from the Islamic University of Gaza with Excellent honors. I work across backend and frontend — Laravel, APIs, auth, databases — and collaborate closely with teams to turn requirements into production-ready features.",
};

export const experiences = [
  {
    title: "AI in Software Development — UCAS",
    des: "Applied AI tools for requirements analysis, planning, code generation, prompt engineering, debugging, testing, and refactoring. Explored AI integration into web applications using APIs and MCP, and developed and presented three practical projects.",
    year: "August 2026 - October 2026",
  },
  {
    title: "Teaching Assistant — Islamic University of Gaza",
    des: "Supported undergraduate Software Development courses through tutorials, lab sessions, student mentoring, assignment grading, and guidance on practical projects involving web development, APIs, and database design.",
    year: "September 2026 - November 2026",
  },
  {
    title: "Frontend Developer Intern — Qafza",
    des: "Trained in modern frontend development by building web applications with React.js and Next.js. Developed reusable and responsive interfaces using JavaScript, React Hooks, React Router, and Tailwind CSS, and integrated applications with RESTful APIs.",
    year: "May 2026 - August 2026",
  },
  {
    title: "Backend Developer Intern & Team Lead — BBD Agency",
    des: "Led a development team in planning, task distribution, and delivery of backend solutions. Designed secure Laravel REST APIs, managed database design and authentication, collaborated with mobile developers, built CI/CD pipelines, automated deployments, configured four Linux VPS servers, and deployed containerized applications using Docker.",
    year: "April 2025 - July 2026",
  },
];

export const skills = [
  {
    title: "Backend",
    skills: [
      { name: "Laravel", level: 88 },
      { name: "PHP", level: 88 },
      { name: "Node.js", level: 78 },
      { name: "Express", level: 75 },
      { name: "REST APIs / JWT", level: 85 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "JavaScript", level: 85 },
      { name: "React.js", level: 80 },
      { name: "Next.js", level: 75 },
      { name: "HTML/CSS", level: 90 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },

   {
    title: "AI Tools",
    skills: [
      { name: "Prompt Engineering", level: 85 },
      { name: "AI-Assisted Development", level: 85 },
      { name: "AI Code Generation", level: 80 },
      { name: "AI Debugging & Refactoring", level: 80 },
      { name: "AI API Integration", level: 75 },
      { name: "MCP", level: 70 },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 78 },
      { name: "Linux / SSH", level: 80 },
      { name: "Jira", level: 75 },
    ],
  },
   {
    title: "Database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 70 },
      { name: "Redis", level: 72 },
      { name: "SQLite", level: 70 },
    ],
  },
];

export const services = [
  {
    title: "Backend Development",
    desc: "Secure RESTful APIs, auth, RBAC, and scalable Laravel backends for web and mobile apps.",
  },
  {
    title: "Full-Stack Web Apps",
    desc: "End-to-end products with Laravel + JavaScript, clean architecture, and production deployment.",
  },
  {
    title: "Database Design",
    desc: "Relational schemas, optimized queries, Redis caching, and reliable data workflows.",
  },
  {
    title: "AI-Powered Features",
    desc: "APIs that use LLMs for automation, natural language queries, and smarter product workflows.",
  },
];

export const projects = [
  {
    title: "OperationGPT",
    desc: "Installable Laravel AI Composer package for Laravel 11+: natural-language database assistant with RBAC, table/column whitelisting, GPT-4o, and a Blade chat UI.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    tech: ["Laravel 11+", "OpenAI GPT-4o", "Composer", "RBAC"],
    github: "https://github.com/Ibrahimhassouna2022/OperationGpt",
    live: "#",
  },
  {
    title: "E-commerce Platform",
    desc: "Full Laravel 12 store with catalog, cart, checkout, reviews, orders, payments, promo codes, multi-language, AI shopping assistant, and Docker deployment.",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&q=80",
    tech: ["Laravel 12", "AI Assistant", "Docker", "Multi-language"],
    github: "https://github.com/Ibrahimhassouna2022/e-commerce",
    live: "#",
  },
  {
    title: "SaaS Messaging Platform",
    desc: "Multi-tenant SaaS chat with Laravel 12, Stancl Tenancy, domain isolation, subscriptions, chat APIs, queues, and CI/CD to AWS Serverless + Linux VPS.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    tech: ["Laravel 12", "Multi-tenant", "AWS/Bref", "GitHub Actions"],
    github: "https://github.com/Ibrahimhassouna2022/app-saas-message",
    live: "#",
  },
  {
    title: "Gradly API",
    desc: "Laravel 12 REST API for the Gradly mobile app: goals, tasks, insights, Sanctum/Google/OTP auth, OpenRouter LLMs for roadmaps & Grad Bot, Docker + CI/CD.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    tech: ["Laravel 12", "Sanctum", "OpenRouter", "Docker"],
    github: "https://github.com/BBD-Select-Digital-Training/gradly-api",
    live: "#",
  },
];

export const testimonials = [
  {
    name: "BBD Agency",
    role: "Backend Track",
    text: "Ibrahim led backend work with strong ownership — from API design to team coordination. Reliable, fast learner, and focused on clean delivery.",
  },
  {
    name: "Project Collaborator",
    role: "Full-Stack Team",
    text: "Clear communicator and solid full-stack skills. Comfortable with Laravel, APIs, and shipping features in an agile workflow.",
  },
  {
    name: "Technical Peer",
    role: "Web Development",
    text: "Good balance between backend architecture and practical implementation. Especially strong with APIs, auth, and deployment setups.",
  },
];

export const certifications = [
  "Node.js Developer",
  "Frontend Design & Development",
  "Freelance Skills Training",
  "Back-end at BBD Agency (BBD Select)",
];

/** قاعدة معرفة للـ AI Chat — تعتمد على الـ CV */
export const knowledgeBase = `
Name: Ibrahim Falah Hassouna
Role: Full-Stack Developer
WhatsApp: +970593280628 (https://wa.me/970593280628)
Phone: 0593280628
Email: ibrahimhassona785@gmail.com
LinkedIn: linkedin.com/in/ibrahim-hassoua-b364013aa
GitHub: github.com/Ibrahimhassouna2022
Location: Al-Naser Str, Gaza, Palestine
Nationality: Palestinian
Education: Bachelor's Degree in Software Development, Islamic University of Gaza (2022-2026), Excellent honors

Summary:
Results-driven Software Development graduate. Passionate Full-Stack Developer specializing in scalable web applications using Laravel for robust backend and JavaScript for dynamic frontend. Solid knowledge in database management, API integration, and clean code practices.

Experience:
1) Backend Developer Intern & Team Lead — BBD Agency (2026)
- Led team in architectural planning, task allocation, backend delivery
- Designed secure RESTful APIs with Laravel for mobile apps
- Collaborated with mobile developers on API integration
- Managed database schemas, authentication, system logic

2) Full-Stack Developer — Aristo Sof (2026)
- End-to-end web apps with Laravel and JavaScript
- Agile with Jira, sprint planning, stand-ups
- Relational database schema design and optimization

Skills:
Backend: PHP, Laravel, Node.js, Express, REST API, JWT, RBAC
Databases: MySQL, MongoDB, Redis, SQLite
DevOps: Git, GitHub, Linux Bash, Docker, SSH
Soft skills: Team Leadership, Problem Solving, Adaptability, Time Management

Projects:
- OperationGPT: Installable Laravel AI Composer package (Laravel 11+) — natural-language DB assistant, RBAC, table/column whitelist, GPT-4o, Blade chat UI. github.com/Ibrahimhassouna2022/OperationGpt
- E-commerce Platform: Laravel 12 full store — catalog, cart, checkout, reviews, orders, payments, promo codes, multi-language, AI shopping assistant, soft delete, Docker. github.com/Ibrahimhassouna2022/e-commerce
- SaaS Messaging Platform: Multi-tenant chat with Laravel 12, Stancl Tenancy, domain isolation, subscriptions, chat APIs, queues, GitHub Actions to AWS Bref/Serverless and Linux VPS. github.com/Ibrahimhassouna2022/app-saas-message
- Gradly API: Laravel 12 mobile backend — goals/tasks/insights, Sanctum + Google OAuth + email OTP, OpenRouter LLMs for roadmaps & Grad Bot, Docker + GitHub Actions CI/CD. github.com/BBD-Select-Digital-Training/gradly-api

Certifications:
- Node.js Developer
- Frontend Design & Development
- Freelance Skills Training
- Back-end at BBD Agency (BBD Select digital credential)
`.trim();
