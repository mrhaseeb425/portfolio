export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const skillGroups = [
  {
    title: 'Backend',
    description: 'Server-side foundations',
    skills: ['Node.js', 'Express.js', 'PHP', 'Laravel'],
  },
  {
    title: 'Database & ORM',
    description: 'Data modeling and persistence',
    skills: ['MySQL', 'Prisma ORM', 'Eloquent ORM'],
  },
  {
    title: 'API & Integrations',
    description: 'Connected product experiences',
    skills: ['REST APIs', 'OpenAI API', 'Groq', 'Webhooks', 'Typebot'],
  },
  {
    title: 'Systems & Tools',
    description: 'Reliable delivery in practice',
    skills: ['WebSockets', 'Git', 'SQL Migrations', 'API Integration', 'Real-time Systems'],
  },
]

export const experience = [
  {
    role: 'Backend Developer',
    company: 'Freelance / Independent Projects',
    summary: 'Building and maintaining backend systems for real-world products.',
    highlights: [
      'Developed backend systems with Node.js, Express.js, PHP, and Laravel.',
      'Designed relational schemas with MySQL and Prisma ORM.',
      'Integrated OpenAI and Groq APIs into application workflows.',
      'Created RESTful APIs and real-time communication systems.',
      'Built and maintained production applications.',
    ],
  },
  {
    role: 'Junior Backend Developer',
    company: 'Opus Geek',
    summary: 'Contributed to production-ready backend services and integrations.',
    highlights: [
      'Built RESTful APIs using Node.js, Express.js, and PHP.',
      'Managed database schemas and SQL migrations.',
      'Integrated third-party services, webhooks, and payment workflows.',
    ],
  },
]

export const projects = [
  {
    number: '01',
    title: 'HRM & Attendance Management System',
    category: 'Workforce platform',
    description:
      'Employee management and attendance tracking with role-based access and ZKTeco device integration.',
    technologies: ['Node.js', 'Express.js', 'Prisma', 'MySQL', 'React'],
    mark: 'HR',
    tone: 'blue',
  },
  {
    number: '02',
    title: 'Whats-For-Dinner',
    category: 'AI-powered food discovery',
    description:
      'A recipe platform with family polling, AI chat, and conversational AI integrations.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'OpenAI API'],
    mark: 'WD',
    tone: 'amber',
  },
  {
    number: '03',
    title: 'TrailBound',
    category: 'Outdoor adventure platform',
    description:
      'A travel experience for trails, trips, reviews, companions, maps, weather, notifications, and AI-powered discovery.',
    technologies: ['Node.js', 'Backend APIs', 'MySQL', 'Prisma'],
    mark: 'TB',
    tone: 'green',
  },
  {
    number: '04',
    title: 'A.I.P.A.',
    category: 'AI application',
    description: 'An AI-focused application supported by purpose-built backend APIs.',
    technologies: ['Backend APIs', 'AI Integration'],
    mark: 'AI',
    tone: 'violet',
  },
  {
    number: '05',
    title: 'ClearShine Cleaning',
    category: 'Service application',
    description: 'A cleaning-service application with backend functionality and API integrations.',
    technologies: ['Backend Development', 'API Integration'],
    mark: 'CS',
    tone: 'cyan',
  },
]

export const services = [
  {
    title: 'Backend Development',
    description: 'Maintainable server-side applications built around real product needs.',
    icon: 'server',
  },
  {
    title: 'REST API Development',
    description: 'Clear, reliable API endpoints designed for frontend and service integration.',
    icon: 'api',
  },
  {
    title: 'Database Design',
    description: 'Relational schemas, ORM management, and practical data workflows.',
    icon: 'database',
  },
  {
    title: 'Third-Party Integrations',
    description: 'Connect external services, webhooks, and payment workflows.',
    icon: 'integrations',
  },
  {
    title: 'AI Integration',
    description: 'Bring model APIs and conversational experiences into applications.',
    icon: 'ai',
  },
  {
    title: 'Real-Time Applications',
    description: 'Build responsive experiences with real-time communication patterns.',
    icon: 'realtime',
  },
]
