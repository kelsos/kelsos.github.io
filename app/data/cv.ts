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
  = 'Senior software engineer with over a decade of experience across web, desktop, Android and '
    + 'infrastructure. My focus is frontend (TypeScript, Vue) and infrastructure, with long-running Android experience (Kotlin) and working knowledge of Python and Django. '
    + 'Since 2018 I have worked on rotki, an open-source, local-first portfolio tracking and accounting '
    + 'application, from its interface and design system to its release pipeline and hosted services.';

export const experience: ExperienceEntry[] = [
  {
    company: 'Rotki Solutions GmbH',
    highlightGroups: [
      {
        items: [
          'Lead the frontend of rotki, an open-source desktop and web app for portfolio tracking and accounting, as one of its main contributors.',
          'Drove a gradual migration to a modern Vue 3 and TypeScript stack while feature work continued.',
          'Created and maintain the open-source component library and design system used across the products.',
          'Own the frontend testing strategy and made the test suites about twice as fast.',
          'Improved performance for users with large amounts of data, removing most of the visible lag in long lists.',
        ],
        title: 'Frontend',
      },
      {
        items: [
          'Main operator of the production and staging platform since 2021. Moved it to rolling deploys with automatic rollback, so routine releases cause no downtime.',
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
    period: '2021 - Now',
    role: 'Frontend Lead / Infrastructure',
    stack: ['Vue 3', 'TypeScript', 'Nuxt', 'Pinia', 'Electron', 'Tailwind CSS', 'Vitest', 'Playwright', 'Storybook', 'GitHub Actions', 'Python', 'Django', 'PostgreSQL', 'Redis', 'Ansible', 'Docker Swarm', 'Traefik', 'Prometheus', 'Grafana'],
    summary: 'Working with Vue.js/TypeScript, Ansible & Docker Swarm.',
  },
  {
    company: 'rotki',
    highlights: [
      'Rebuilt the frontend on Vue.js with Vuetify and a modular Vuex store, including background task monitoring.',
      'Introduced Cypress end-to-end tests to replace the Spectron suite.',
      'Set up macOS code signing and notarization for the Electron releases.',
    ],
    period: '2018 - 2021',
    role: 'Open-source Contributor',
    stack: ['Vue.js', 'TypeScript', 'Vuex', 'Vuetify', 'Cypress', 'Electron'],
    summary: 'Working with Vue.js/TypeScript on the frontend.',
  },
  {
    company: 'brainbot technologies AG',
    highlights: [
      'Developed the Raiden WebUI, the Angular frontend for the Python implementation of the Raiden Network.',
      'Part of the Raiden Light Client team, working on the TypeScript SDK, CLI and the Vue.js dApp for off-chain token transfers.',
    ],
    period: '2018 - 2020',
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
    period: '2015 - 2018',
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
    period: '2012 - 2014',
    role: 'Frontend Developer',
    summary: 'Web development with Apache::ASP, Perl, and JQuery.',
  },
  {
    company: 'Perfect Edge Ltd',
    highlights: [
      'Developed a multiplayer card game in ActionScript 3 and Apache Flex, worked on its PHP/MySQL backend and administered its Linux servers.',
    ],
    period: '2011 - 2013',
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
    description: 'Open-source Android app for controlling the MusicBee player over the local network, available on Google Play, with a companion Windows plugin. Creator and main developer of both. Modular Kotlin app with Jetpack Compose, home screen widgets, media controls and automated tests. The plugin\'s recent rewrite from C# to a Rust core was done with AI assistance (Claude Code).',
    period: '2011 - Now',
    title: 'MusicBee Remote',
    url: 'https://mbrc.kelsos.net',
  },
  {
    description: 'Open-source (MIT) local-first writing studio for novels and picture books that runs on the user\'s own AI models, as a desktop app or a self-hosted server. Vue and TypeScript interface, Rust backend, Playwright tests. Built with AI assistance (Claude Code).',
    period: '2026 - Now',
    title: 'Sagaloom',
    url: 'https://github.com/kelsos/sagaloom',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'C#', 'Lua', 'Rust (hobby)', 'Go (hobby)'],
  },
  {
    name: 'Frontend',
    skills: ['Vue.js 3', 'Nuxt.js', 'Angular', 'Tailwind CSS', 'PostCSS', 'Storybook', 'Vue I18n', 'Vite', 'Vitest'],
  },
  {
    name: 'Backend/Systems',
    skills: ['Django (working knowledge)', 'REST APIs', 'PostgreSQL', 'Redis', 'Huey', 'Braintree', 'Python CLI', '.NET Framework'],
  },
  {
    name: 'Mobile',
    skills: ['Android', 'Kotlin', 'Jetpack Compose', 'Coroutines', 'Room', 'Paging', 'Media3', 'Koin', 'Material Design'],
  },
  {
    name: 'Tools & DevOps',
    skills: ['Docker', 'Docker Swarm', 'Ansible', 'Traefik', 'Prometheus', 'Grafana', 'Loki', 'GitHub Actions', 'Git', 'Playwright', 'pytest', 'Robolectric', 'MockK', 'npm', 'pnpm', 'uv', 'Gradle', 'ESLint'],
  },
  {
    name: 'AI tooling',
    skills: ['Claude Code', 'AI-assisted development, review and testing'],
  },
];
