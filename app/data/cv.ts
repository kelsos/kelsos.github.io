// Single source for the homepage Experience/Expertise sections and the /cv
// page (which is also rendered to public/cv.pdf by `pnpm cv:pdf`).

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  /** One-liner shown on the homepage timeline. */
  summary: string;
  /** Detail shown on the CV. */
  highlights: string[];
  /** Highlights split by area, shown instead of `highlights` when set. */
  highlightGroups?: { title: string; items: string[] }[];
  stack?: string[];
}

export interface EducationEntry {
  period: string;
  institution: string;
  degree: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface CvProject {
  title: string;
  url: string;
  period: string;
  description: string;
}

export const cvSummary
  = 'Senior software engineer with 15 years of experience across web, desktop and Android. '
    + 'I specialize in Vue and TypeScript and take responsibility for the full release cycle, '
    + 'from design systems and automated tests to deployment and production monitoring.';

export const experience: ExperienceEntry[] = [
  {
    company: 'Rotki Solutions GmbH',
    highlightGroups: [
      {
        items: [
          'Lead the frontend of rotki, an open-source desktop and web app for portfolio tracking and accounting, as one of its main contributors.',
          'Cut frontend test runtime by roughly half while leading the testing strategy.',
          'Drove a gradual migration to a modern Vue 3 and TypeScript stack while feature work continued.',
          'Created and maintain the open-source component library and design system used across the products.',
          'Improved performance for users with large amounts of data, removing most of the visible lag in long lists.',
        ],
        title: 'Frontend',
      },
      {
        items: [
          'Eliminated downtime during routine releases by introducing rolling deployments with automatic rollback. Manage production and staging infrastructure.',
          'Improved security, monitoring, alerting and backups, including tested restores.',
          'Maintain the CI and release pipeline for Linux, macOS, Windows and Docker, including code signing and auto-updates.',
          'Documented the platform so that others can take it over.',
        ],
        title: 'Infrastructure and releases',
      },
      {
        items: [
          'Build and maintain the company website: accounts, sign-up, subscriptions and checkout.',
          'Contribute to its Django backend, mainly API endpoints, authentication, payment reliability and performance.',
        ],
        title: 'Web platform',
      },
    ],
    highlights: [],
    period: '2021 – Jan 2027',
    role: 'Frontend Lead / Infrastructure',
    stack: ['Vue 3', 'TypeScript', 'Nuxt', 'Pinia', 'Electron', 'Tailwind CSS', 'Vitest', 'Playwright', 'Storybook', 'GitHub Actions', 'Python', 'Django', 'PostgreSQL', 'Redis', 'Ansible', 'Docker Swarm', 'Traefik', 'Prometheus', 'Grafana'],
    summary: 'Led frontend development, built the design system and introduced zero-downtime deployments.',
  },
  {
    company: 'rotki',
    highlights: [
      'Rebuilt the frontend on Vue.js with Vuetify and a modular Vuex store, including background task monitoring.',
      'Introduced Cypress end-to-end tests to replace the Spectron suite.',
      'Set up macOS code signing and notarization for the Electron releases.',
    ],
    period: '2018 – 2021',
    role: 'Open-source Contributor',
    stack: ['Vue.js', 'TypeScript', 'Vuex', 'Vuetify', 'Cypress', 'Electron'],
    summary: 'Rebuilt the frontend in Vue.js and introduced Cypress end-to-end tests.',
  },
  {
    company: 'brainbot technologies AG',
    highlights: [
      'Developed the Raiden WebUI, the Angular frontend for the Python implementation of the Raiden Network.',
      'Part of the Raiden Light Client team, working on the TypeScript SDK, CLI and the Vue.js dApp for off-chain token transfers.',
    ],
    period: '2018 – 2020',
    role: 'Software Engineer',
    stack: ['Angular', 'Vue.js', 'TypeScript', 'RxJS', 'Ethereum'],
    summary: 'Raiden Network WebUI and part of the Raiden Light Client/Dapp team.',
  },
  {
    company: 'arx.net S.A.',
    highlights: [
      'Core team member of White Mobile Cloud, a white-label cloud backup and restore platform, responsible for developing and maintaining its Android client.',
      'Maintained web-based content management systems and internal tools, and provided technical support for client services.',
    ],
    period: '2015 – 2018',
    role: 'Senior Android Developer',
    stack: ['Android', 'Kotlin', 'Java', 'RxJava', 'Retrofit', 'Perl', 'JavaScript'],
    summary: 'Lead of the Android client of White Mobile Cloud.',
  },
  {
    company: 'arx.net S.A.',
    highlights: [
      'Started as an intern on the frontend and Redis/Perl backend of a dashboard that became part of the Minimob mobile advertising platform.',
      'Built the single-page frontend of a custom content management system for a credit information provider.',
    ],
    period: '2012 – 2014',
    role: 'Frontend Developer',
    summary: 'Web development with Apache::ASP, Perl, and JQuery.',
  },
  {
    company: 'Perfect Edge Ltd',
    highlights: [
      'Developed a multiplayer card game in ActionScript 3 and Apache Flex, worked on its PHP/MySQL backend and administered its Linux servers.',
    ],
    period: '2011 – 2013',
    role: 'Software Developer / Infrastructure',
    summary: 'Part of a small team working with Adobe Flex/ActionScript 3/PHP/MySQL.',
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor\'s Degree',
    institution: 'IT department, ATEI Thessalonikis',
    period: '2014',
  },
];

export const languages: string[] = [
  'Greek (native)',
  'English (fluent, Certificate of Proficiency, University of Michigan)',
  'German (basic, currently learning)',
];

export const cvProjects: CvProject[] = [
  {
    description: 'Created and maintain an Android app and Windows plugin for controlling MusicBee over a local network. Built the app with Kotlin and Jetpack Compose, including home screen widgets and media controls. Rewrote the plugin core from C# to Rust.',
    period: '2011 – Present',
    title: 'MusicBee Remote',
    url: 'https://mbrc.kelsos.net',
  },
  {
    description: 'Open-source (MIT) local-first writing studio for novels and picture books that runs on the user\'s own AI models, as a desktop app or a self-hosted server. Vue and TypeScript interface, Rust backend, Playwright tests.',
    period: '2026 – Present',
    title: 'Sagaloom',
    url: 'https://github.com/kelsos/sagaloom',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'C#', 'Rust (hobby)'],
  },
  {
    name: 'Frontend',
    skills: ['Vue.js 3', 'Nuxt.js', 'Angular', 'Tailwind CSS', 'Storybook', 'Vite', 'Vitest'],
  },
  {
    name: 'Backend/Systems',
    skills: ['Django (working knowledge)', 'REST APIs', 'PostgreSQL', 'Redis', 'Huey', 'Braintree', '.NET Framework'],
  },
  {
    name: 'Mobile',
    skills: ['Android', 'Kotlin', 'Jetpack Compose', 'Coroutines', 'Room', 'Media3'],
  },
  {
    name: 'Tools & DevOps',
    skills: ['Docker', 'Docker Swarm', 'Ansible', 'Traefik', 'Prometheus', 'Grafana', 'Loki', 'GitHub Actions', 'Playwright', 'pytest'],
  },
  {
    name: 'AI tooling',
    skills: ['Claude Code', 'AI-assisted development, review and testing'],
  },
];
