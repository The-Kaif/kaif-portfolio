export interface ProjectLink {
  label: string
  href: string
  external?: boolean
}

export interface ProjectItem {
  slug?: string
  title: string
  badge?: string
  badgeTone?: 'neutral' | 'live'
  description: string
  stack: string[]
  links: ProjectLink[]
  caseStudy?: {
    subtitle: string
    sections: {
      heading: string
      bullets: string[]
    }[]
  }
}

export interface ExperienceItem {
  company: string
  location: string
  role: string
  period: string
  bullets: string[]
}

export interface SkillGroup {
  label: string
  items: string
}

export const PROFILE = {
  name: 'Mohd Kaif',
  firstName: 'Mohd Kaif',
  tagline: 'Full Stack Engineer · React.js, Node.js, AWS, Python & TypeScript',
  headline:
    'I build full-stack web apps and Gen AI platforms that stay fast, accessible, and reliable at scale.',
  summary:
    'Full Stack Engineer with 4 years of experience building web applications and cloud services across React.js, Next.js, TypeScript, Node.js, Python, and MongoDB. I focus on delivering user-friendly frontends, reliable backends, automated testing, and measurable performance improvements across web and desktop platforms. Based in Kanpur, India.',
  location: 'Kanpur, India',
  phoneDisplay: '+91 83181 55149',
  phoneHref: 'tel:+918318155149',
  email: 'kaifmohammad5990@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohd-kaif-01',
  linkedinLabel: 'linkedin.com/in/mohd-kaif-01',
  github: 'https://github.com/The-Kaif',
  githubLabel: 'github.com/The-Kaif',
  avatar: '/profile.png',
}

export const HIGHLIGHTS = [
  {
    metric: '40% faster',
    label: 'Initial load times via code splitting, virtualized lists & Web Vitals profiling',
  },
  {
    metric: '88% coverage',
    label: 'Automated test suite built with Jest, React Testing Library & Cypress',
  },
  {
    metric: '5,000+ DAUs',
    label: 'Enterprise SPAs & Gen AI workflows delivered with 25% faster velocity',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'tronix-ai',
    title: 'Tronix AI Platform',
    badge: 'Work',
    badgeTone: 'neutral',
    description:
      'High-volume patient data workflows and serverless onboarding automation built for the Tronix AI platform at EPIC GLOBAL. Implemented virtualized rendering via react-window, optimized MongoDB aggregation pipelines, and AWS Lambda email workflows monitored with CloudWatch.',
    stack: ['React.js', 'AWS Lambda', 'CloudWatch', 'MongoDB', 'react-window'],
    links: [{ label: 'Read the case study', href: '/work/tronix-ai' }],
    caseStudy: {
      subtitle:
        'Scaling patient data UI performance, MongoDB query efficiency, and serverless onboarding workflows for the Tronix AI platform at EPIC GLOBAL.',
      sections: [
        {
          heading: 'The challenge',
          bullets: [
            'The Tronix AI platform processed large patient datasets that needed to remain fast and responsive inside the browser.',
            'Onboarding flows required reliable automated email delivery with proper logging and operational visibility.',
            'Database schemas and queries had to efficiently support high-volume patient records without degrading response times.',
          ],
        },
        {
          heading: 'What I built',
          bullets: [
            'Implemented virtualized list rendering using react-window so the UI renders only visible rows while smoothly handling large patient datasets.',
            'Built serverless onboarding email workflows powered by AWS Lambda, with CloudWatch configured for structured logging and monitoring.',
            'Designed and optimized MongoDB database schemas and aggregation queries tailored for high-volume patient data access patterns.',
          ],
        },
        {
          heading: 'Engineering focus',
          bullets: [
            'Serverless over always-on workers: AWS Lambda keeps onboarding execution lightweight, scalable, and easy to monitor via CloudWatch.',
            'DOM virtualization to prevent browser jank and keep rendering fast as dataset sizes grow.',
            'Schema and aggregation query tuning directly aligned with real-world filtering and retrieval paths.',
          ],
        },
        {
          heading: 'Outcome',
          bullets: [
            'Delivered smooth UI responsiveness for large patient datasets and reliable, observable onboarding email automation in production.',
          ],
        },
      ],
    },
  },
  {
    slug: 'curv-gemini-llm',
    title: 'Curv B2B Platform',
    badge: 'Work',
    badgeTone: 'neutral',
    description:
      'A B2B platform connecting investors and entrepreneurs. Integrated Gemini LLM capabilities into production workflows alongside resilient RESTful API integrations, dynamic error boundaries, and centralized exception handling.',
    stack: ['React.js', 'TypeScript', 'Gemini LLM', 'Node.js', 'REST APIs'],
    links: [{ label: 'Read the case study', href: '/work/curv-gemini-llm' }],
    caseStudy: {
      subtitle:
        'Integrating Gemini LLM into Curv — a B2B platform connecting investors and entrepreneurs at EPIC GLOBAL.',
      sections: [
        {
          heading: 'The challenge',
          bullets: [
            'Curv needed Gen AI capabilities seamlessly embedded inside its existing B2B investor–entrepreneur experience.',
            'AI-backed responses and multi-service API calls required graceful error handling and dependable UI state management.',
          ],
        },
        {
          heading: 'What I built',
          bullets: [
            'Integrated Gemini LLM directly into core user workflows on the Curv platform.',
            'Connected secure RESTful APIs and microservices with structured data-fetching layers, dynamic error boundaries, and centralized exception handling.',
          ],
        },
        {
          heading: 'Outcome',
          bullets: [
            'Brought production-ready LLM capabilities to a B2B platform while keeping the interface predictable, resilient, and maintainable.',
          ],
        },
      ],
    },
  },
  {
    title: 'CryptoFlow — Real-Time BTC Dashboard',
    badge: 'Live',
    badgeTone: 'live',
    description:
      'End-to-end real-time Bitcoin data visualization dashboard deployed and hosted on AWS cloud infrastructure. Built with React.js, TypeScript, WebSockets, TanStack Query, a custom reusable design system, and Redux for global state synchronization.',
    stack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Node.js',
      'WebSockets',
      'Vitest',
      'Playwright',
    ],
    links: [
      {
        label: 'btc-dashboard-lovat.vercel.app',
        href: 'https://btc-dashboard-lovat.vercel.app',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/The-Kaif/btc-dashboard',
        external: true,
      },
    ],
  },
  {
    title: 'ShopKart — E-Commerce Web Application',
    badge: 'Live',
    badgeTone: 'live',
    description:
      'Enterprise e-commerce platform engineered with React.js and TypeScript. Features accessible multi-step workflows, persistent Redux state pipelines, dynamic client-side form validations, REST API integrations, and cross-browser compatible UI components.',
    stack: [
      'React.js',
      'TypeScript',
      'Redux Toolkit',
      'REST APIs',
      'Jest',
      'Node.js',
      'Express',
      'MongoDB',
    ],
    links: [
      {
        label: 'e-commerce-2026-ten.vercel.app',
        href: 'https://e-commerce-2026-ten.vercel.app',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/The-Kaif/e-commerce-2026',
        external: true,
      },
    ],
  },
  {
    slug: 'edtech-genai',
    title: 'EdTech GenAI Backend & UI',
    badge: 'Work',
    badgeTone: 'neutral',
    description:
      'Developed Python backend APIs with FastAPI powering an EdTech GenAI project at EPIC GLOBAL, paired with enterprise React.js and Next.js SPA workflows designed for fast delivery and complete feature ownership.',
    stack: ['Python', 'FastAPI', 'GenAI', 'React.js', 'Next.js'],
    links: [{ label: 'Read the case study', href: '/work/edtech-genai' }],
    caseStudy: {
      subtitle:
        'FastAPI backend services and Gen AI workflows supporting an EdTech platform at EPIC GLOBAL.',
      sections: [
        {
          heading: 'Context',
          bullets: [
            'The EdTech GenAI initiative needed clean, fast Python API services to serve AI-driven features to frontend web applications.',
            'Tight Agile sprint cycles required close collaboration between product managers, UX designers, and backend engineers.',
          ],
        },
        {
          heading: 'What I built',
          bullets: [
            'Developed Python backend APIs using the FastAPI framework tailored for EdTech GenAI workflows.',
            'Used Gen AI developer tools including GitHub Copilot alongside cloud deployment pipelines to accelerate delivery velocity by 25%.',
            'Integrated endpoints cleanly into responsive frontend workflows with strong validation and error handling.',
          ],
        },
        {
          heading: 'Outcome',
          bullets: [
            'Streamlined CI/CD delivery of SaaS AI features while maintaining high code quality through structured peer reviews.',
          ],
        },
      ],
    },
  },
  {
    slug: 'enterprise-design-system',
    title: 'Design System & Quality Architecture',
    badge: 'Work',
    badgeTone: 'neutral',
    description:
      'Modular reusable component libraries and WCAG AA-compliant design systems serving 5,000+ daily active users. Led frontend performance profiling and automated testing efforts that reduced load times by 40% and lifted test coverage to 88%.',
    stack: ['React.js', 'TypeScript', 'Jest', 'RTL', 'Cypress', 'WCAG AA'],
    links: [{ label: 'Read the case study', href: '/work/enterprise-design-system' }],
    caseStudy: {
      subtitle:
        'Establishing shared UI architecture, accessibility standards, Web Vitals optimization, and automated testing across enterprise applications.',
      sections: [
        {
          heading: 'The challenge',
          bullets: [
            'Enterprise SPA applications serving over 5,000 daily active users needed consistent UI patterns, cross-browser reliability, and WCAG AA accessibility.',
            'Heavy initial bundles and growing feature scope risked slowing down initial loads and introducing regressions.',
          ],
        },
        {
          heading: 'What I built',
          bullets: [
            'Maintained modular, reusable component libraries and design systems tailored for enterprise web applications.',
            'Optimized frontend performance through code splitting, dynamic imports, virtualized rendering, and Web Vitals profiling.',
            'Spearheaded automated testing initiatives with Jest, React Testing Library (RTL), and Cypress alongside rigorous peer code reviews.',
          ],
        },
        {
          heading: 'Result',
          bullets: [
            'Reduced initial load times by 40%.',
            'Elevated automated test coverage to 88%.',
            'Accelerated development velocity by 25% using Gen AI developer tooling (GitHub Copilot) and streamlined CI/CD workflows.',
          ],
        },
      ],
    },
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'EPIC GLOBAL',
    location: 'Noida, India',
    role: 'Full Stack Engineer',
    period: 'Feb 2024 — Nov 2026',
    bullets: [
      'Architected high-performance enterprise SPA architectures and Gen AI platform UI workflows using React.js, Next.js, TypeScript, Node.js, and Redux Toolkit, serving over 5,000 daily active users with complete feature ownership.',
      'Designed and integrated secure RESTful APIs and microservices while implementing robust data-fetching layers, dynamic error boundaries, and centralized exception handling.',
      'Spearheaded automated testing initiatives with Jest, React Testing Library (RTL), and Cypress, elevating test coverage to 88% and enforcing rigorous code quality through peer reviews.',
      'Maintained modular, reusable component libraries and design systems for enterprise web applications, ensuring WCAG AA accessibility compliance and seamless cross-browser compatibility.',
      'Led frontend performance optimization efforts, reducing initial load times by 40% through code splitting, dynamic imports, virtualized rendering, and Web Vitals profiling.',
      'Collaborated with product managers, UX designers, and backend engineers in Agile sprints to define technical requirements and deliver modular UI features on schedule.',
      'Utilized Gen AI developer tools such as GitHub Copilot alongside cloud deployment services to accelerate development velocity by 25% and streamline CI/CD delivery of SaaS AI features.',
      'Built serverless onboarding email workflows using AWS Lambda, with CloudWatch for logging and monitoring, within the Tronix AI project.',
      'Implemented virtualized list rendering via react-window to optimize UI performance and process large patient data sets efficiently within the Tronix AI platform.',
      'Designed and optimized MongoDB database schemas and aggregation queries to handle high-volume patient data for the Tronix AI project.',
      'Developed Python backend APIs using the FastAPI framework for an EdTech GenAI project.',
      'Integrated Gemini LLM into the Curv platform, a B2B platform connecting investors and entrepreneurs.',
    ],
  },
  {
    company: 'CEDCOSS TECHNOLOGIES',
    location: 'Lucknow, India',
    role: 'Software Engineer',
    period: 'Aug 2022 — Aug 2023',
    bullets: [
      'Developed responsive, accessible React.js UI components integrated with RESTful APIs and Node.js microservices for client-facing web portals.',
      'Built Redux-based state synchronization, client-side dynamic form validations, and unit test suites with Jest and React Testing Library to ensure reliable user application workflows.',
      'Engaged in Agile ceremonies, resolved frontend defects, optimized cross-browser compatibility, and supported CI/CD release deployments.',
    ],
  },
]

export const EDUCATION = {
  university: 'Integral University',
  location: 'Lucknow, India',
  degree: 'B.Tech in Computer Science and Engineering',
  period: 'Jul 2018 — Jul 2022',
  cgpa: '8.52',
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Frontend',
    items:
      'React.js, Next.js, TypeScript, JavaScript (ES6+), SPA & Micro-Frontend Architecture, Reusable Component Libraries, Design Systems, HTML5, CSS3, Tailwind CSS, WCAG AA Accessibility, Web Performance Optimization',
  },
  {
    label: 'State & APIs',
    items:
      'Redux Toolkit, Context API, TanStack Query, RESTful APIs, Microservices Integration, Axios, Dynamic Form Validation, GraphQL, End-to-End Feature Ownership',
  },
  {
    label: 'Backend, Cloud & AI',
    items:
      'Node.js, MongoDB, Express.js, Python, FastAPI, GenAI, Gemini LLM, GitHub Copilot, Cursor, AWS (Lambda, S3, CloudWatch, Serverless Architecture), WebSockets, CI/CD Pipelines, Webpack, Vite, Git',
  },
  {
    label: 'Testing & quality',
    items:
      'Jest, React Testing Library (RTL), Cypress, Vitest, Playwright, Unit & Integration Testing, Code Reviews, Cross-Browser Compatibility, Web Performance Profiling',
  },
  {
    label: 'Methodologies',
    items:
      'Agile/Scrum, JIRA, Confluence, Cross-Functional Collaboration, System Design & Architecture',
  },
]

export const CERTIFICATIONS = [
  { name: 'React Certification', issuer: 'Cutshort' },
  { name: 'Redux Certification', issuer: 'TestDome' },
  { name: 'C++ Programming', issuer: 'Internshala' },
]
