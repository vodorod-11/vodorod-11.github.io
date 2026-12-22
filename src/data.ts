/* All site content as typed data — edit here, components render it. */

export const links = {
  email: 'its.nenko@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nenko-ivanov-79360590/',
  github: 'https://github.com/vodorod-11',
  portfolio: 'https://vodorod-11.github.io/',
} as const;

/* ---------- Hero route card ---------- */

export interface RouteStop {
  when: string;
  where: string;
  what: string;
  /** Quest-log card ids this stop scrolls to and flashes. */
  targets: string[];
  ariaLabel: string;
  current?: boolean;
}

export const routeStops: RouteStop[] = [
  {
    when: '2018 – 2019',
    where: 'Enterprise IT',
    what: 'DXC Technology & Tek Experts — infrastructure & analytics',
    targets: ['job-tek', 'job-dxc'],
    ariaLabel:
      'Enterprise IT, 2018 to 2019 — jump to the Tek Experts and DXC Technology entries in the quest log',
  },
  {
    when: '2019 – 2025',
    where: 'Ubisoft Sofia',
    what: 'Assassin’s Creed Valhalla, Mirage & Shadows',
    targets: ['job-ubisoft-tools', 'job-ubisoft-devops', 'job-ubisoft-junior'],
    ariaLabel:
      'Ubisoft Sofia, 2019 to 2025 — jump to the three Ubisoft entries in the quest log',
  },
  {
    when: '2025',
    where: 'United Bulgarian Bank',
    what: 'GitLab CI/CD & Kubernetes migration',
    targets: ['job-ubb'],
    ariaLabel:
      'United Bulgarian Bank, 2025 — jump to the United Bulgarian Bank entry in the quest log',
  },
  {
    when: '2025 — Present',
    where: 'Gameloft Sofia',
    what: 'Senior Platform Engineer · Disney Speedstorm',
    targets: ['job-gameloft'],
    ariaLabel:
      'Gameloft Sofia, 2025 to present — jump to the current role in the quest log',
    current: true,
  },
];

/* ---------- Hero stats ---------- */

export interface Stat {
  count?: number;
  suffix?: string;
  /** Static display instead of a counter (e.g. "CI/CD·K8s·Py"). */
  display?: string;
  label: string;
}

export const stats: Stat[] = [
  { count: 6, suffix: '+', label: 'Years in DevOps, CI/CD & automation' },
  {
    count: 5,
    label:
      'AAA game projects — Valhalla, Dawn of Ragnarök, Mirage, Shadows, Speedstorm',
  },
  {
    count: 7,
    label: 'Roles across games, banking & enterprise IT since 2018',
  },
  {
    display: 'CI/CD·K8s·Py',
    label: 'Core focus: pipelines, Kubernetes, Python tooling',
  },
];

/* ---------- Chapter I: featured projects ---------- */

export interface TextSegment {
  text: string;
  bold?: boolean;
}

export interface BriefingRow {
  label: string;
  segments: TextSegment[];
}

export interface ProjectFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  kicker: string;
  title: string;
  org: string;
  summary: string;
  tags: string[];
  figures?: ProjectFigure[];
  /** Render the OKD → Kubernetes migration diagram instead of screenshots. */
  migrationArt?: boolean;
  rows: BriefingRow[];
}

export const projects: Project[] = [
  {
    id: 'proj-speedstorm',
    kicker: 'Release Engineering · Current role',
    title: 'Disney Speedstorm',
    org: 'Gameloft Sofia — Senior Platform Engineer',
    summary:
      'Updated the Python CI library to produce a game version for the Chinese release, automated build machine configuration with an AWX Ansible server, and improved compilation by introducing SN-DBS redistributed compilation into the flow.',
    tags: ['Python CI', 'AWX / Ansible', 'SN-DBS', 'Build automation'],
    figures: [
      {
        src: '/assets/speedstorm.jpg',
        alt: 'Disney Speedstorm screenshot: Stitch and Angel racing karts on a tropical coastal track',
        caption: 'Disney Speedstorm — promotional screenshot © Disney / Gameloft',
      },
    ],
    rows: [
      {
        label: 'What I did',
        segments: [
          { text: 'Extended the ' },
          { text: 'Python CI library', bold: true },
          {
            text: ' so the pipeline produces a dedicated game version for the Chinese release; automated build-machine configuration through an ',
          },
          { text: 'AWX Ansible server', bold: true },
          { text: ' instead of manual setup; and brought ' },
          { text: 'SN-DBS redistributed compilation', bold: true },
          { text: ' into the compile flow to improve code compilation.' },
        ],
      },
      {
        label: 'Tech',
        segments: [
          {
            text: 'Python CI library · AWX / Ansible · SN-DBS redistributed compilation · build automation',
          },
        ],
      },
      {
        label: 'Context',
        segments: [
          {
            text: 'My current quest — Senior Platform Engineer at Gameloft Sofia since July 2025, on the platform & release engineering party behind Disney Speedstorm.',
          },
        ],
      },
    ],
  },
  {
    id: 'proj-shadows',
    kicker: 'Tools Development',
    title: 'Assassin’s Creed Shadows — Anvil',
    org: 'Ubisoft Sofia — Junior Tools Developer',
    summary:
      'Developed internal production tools for enhanced efficiency, maintained and optimized asset pipelines and editors, and collaborated across teams to meet production-specific needs on the Anvil engine.',
    tags: ['Production tools', 'Asset pipelines', 'Editors', 'Anvil'],
    figures: [
      {
        src: '/assets/ac-shadows.jpg',
        alt: "Assassin's Creed Shadows screenshot: Naoe leaping across a tiled rooftop in feudal Japan",
        caption: 'Assassin’s Creed Shadows — promotional screenshot © Ubisoft',
      },
    ],
    rows: [
      {
        label: 'What I did',
        segments: [
          { text: 'Built ' },
          { text: 'internal production tools', bold: true },
          {
            text: ' to make the team’s day-to-day work more efficient, and maintained and optimized the ',
          },
          { text: 'asset pipelines and editors', bold: true },
          {
            text: ' production relied on — working across teams to meet production-specific needs on the ',
          },
          { text: 'Anvil engine', bold: true },
          { text: '.' },
        ],
      },
      {
        label: 'Tech',
        segments: [
          { text: 'Anvil engine · production tools · asset pipelines · editors' },
        ],
      },
      {
        label: 'Context',
        segments: [
          {
            text: 'Junior Tools Developer at Ubisoft Sofia, June 2024 – March 2025 — a move from pipelines into the tools side of game production.',
          },
        ],
      },
    ],
  },
  {
    id: 'proj-mirage-valhalla',
    kicker: 'CI/CD & Infrastructure',
    title: 'Assassin’s Creed Mirage + Valhalla',
    org: 'Ubisoft Sofia — DevOps Engineer',
    summary:
      'Managed CI/CD pipelines and infrastructure automation across Mirage and Valhalla — Dawn of Ragnarök. Containerized environments with Docker and scripted automation in Bash, PowerShell and C#.',
    tags: ['CI/CD', 'Docker', 'Bash', 'PowerShell', 'C#'],
    figures: [
      {
        src: '/assets/ac-mirage.jpg',
        alt: "Assassin's Creed Mirage screenshot: Basim fighting guards in a sunlit Baghdad courtyard",
        caption: 'Mirage © Ubisoft',
      },
      {
        src: '/assets/ac-valhalla.jpg',
        alt: "Assassin's Creed Valhalla screenshot: Eivor in combat in a misty forest",
        caption: 'Valhalla © Ubisoft',
      },
    ],
    rows: [
      {
        label: 'What I did',
        segments: [
          { text: 'Ran ' },
          { text: 'CI/CD pipelines and infrastructure automation', bold: true },
          {
            text: ' across two titles — Mirage and Valhalla’s Dawn of Ragnarök expansion — containerized environments with ',
          },
          { text: 'Docker', bold: true },
          { text: ' to optimize system deployment, and scripted the automation glue in ' },
          { text: 'Bash, PowerShell and C#', bold: true },
          { text: '.' },
        ],
      },
      {
        label: 'Tech',
        segments: [
          {
            text: 'CI/CD · Docker · Bash · PowerShell · C# · infrastructure automation',
          },
        ],
      },
      {
        label: 'Context',
        segments: [
          {
            text: 'DevOps Engineer at Ubisoft Sofia, April 2021 – June 2024, after joining the studio in 2019 as a Junior DevOps Engineer building automated build systems for Valhalla.',
          },
        ],
      },
    ],
  },
  {
    id: 'proj-ubb',
    kicker: 'Cloud Migration · Banking',
    title: 'Kubernetes Migration at UBB',
    org: 'United Bulgarian Bank — DevOps Engineer',
    summary:
      'Created a new GitLab CI/CD pipeline for the online banking team, migrated parts of the existing OKD pipelines to a new Kubernetes environment, and supported development teams through the migration.',
    tags: ['GitLab CI/CD', 'Kubernetes', 'OKD', 'Migration support'],
    migrationArt: true,
    rows: [
      {
        label: 'What I did',
        segments: [
          { text: 'Created a ' },
          { text: 'new GitLab CI/CD pipeline', bold: true },
          { text: ' for the online banking team, migrated parts of the existing ' },
          { text: 'OKD pipelines', bold: true },
          { text: ' onto a new ' },
          { text: 'Kubernetes environment', bold: true },
          { text: ', and supported the development teams through the migration.' },
        ],
      },
      {
        label: 'Tech',
        segments: [{ text: 'GitLab CI/CD · Kubernetes · OKD' }],
      },
      {
        label: 'Context',
        segments: [
          {
            text: 'DevOps Engineer at United Bulgarian Bank, Sofia, April – July 2025 — a detour from game studios into banking infrastructure.',
          },
        ],
      },
    ],
  },
];

/* ---------- Chapter II: quest log ---------- */

export interface Role {
  id: string;
  title: string;
  org: string;
  when: string;
  project?: string;
  bullets: string[];
  current?: boolean;
}

export const roles: Role[] = [
  {
    id: 'job-gameloft',
    title: 'Senior Platform Engineer',
    org: 'Gameloft Sofia',
    when: 'July 2025 – present',
    project: 'Disney Speedstorm',
    current: true,
    bullets: [
      'Updated the Python CI library to produce a game version for the Chinese release.',
      'Automated build machine configuration using AWX Ansible server.',
      'Improved code compilation by introducing SN-DBS redistributed compilation to the flow.',
    ],
  },
  {
    id: 'job-ubb',
    title: 'DevOps Engineer',
    org: 'United Bulgarian Bank, Sofia',
    when: 'Apr 2025 – July 2025',
    bullets: [
      'Created new GitLab CI/CD pipeline for the online banking team.',
      'Migrated parts of the existing OKD pipelines to a new Kubernetes environment.',
      'Provided support for development teams during migration.',
    ],
  },
  {
    id: 'job-ubisoft-tools',
    title: 'Junior Tools Developer',
    org: 'Ubisoft Sofia',
    when: 'Jun 2024 – Mar 2025',
    project: 'Anvil – Assassin’s Creed Shadows',
    bullets: [
      'Developed internal production tools for enhanced efficiency.',
      'Maintained and optimized asset pipelines and editors.',
      'Collaborated across teams to meet production-specific needs.',
    ],
  },
  {
    id: 'job-ubisoft-devops',
    title: 'DevOps Engineer',
    org: 'Ubisoft Sofia',
    when: 'Apr 2021 – Jun 2024',
    project: 'Assassin’s Creed Valhalla – Dawn of Ragnarök, Assassin’s Creed Mirage',
    bullets: [
      'Managed CI/CD pipelines and infrastructure automation.',
      'Containerized environments using Docker; optimized system deployment.',
      'Scripted automation with Bash, PowerShell, and C#.',
    ],
  },
  {
    id: 'job-ubisoft-junior',
    title: 'Junior DevOps Engineer',
    org: 'Ubisoft Sofia',
    when: 'May 2019 – Apr 2021',
    project: 'Assassin’s Creed Valhalla',
    bullets: [
      'Built automated build systems and maintained CI/CD environments.',
      'Supported data organization and source control workflows.',
    ],
  },
  {
    id: 'job-tek',
    title: 'Vertica Analytics Engineer',
    org: 'Tek Experts, Sofia',
    when: 'Apr 2018 – Apr 2019',
    bullets: [
      'Resolved database performance issues and supported global clients.',
      'Implemented query optimizations for better performance.',
    ],
  },
  {
    id: 'job-dxc',
    title: 'Batch and Scheduling Support Engineer',
    org: 'DXC Technology, Sofia',
    when: 'Jan 2018 – Jun 2018',
    bullets: [
      'Managed workload automation and scheduling tools.',
      'Provided L1/L2 infrastructure support.',
    ],
  },
];

/* ---------- Chapter III: skills ---------- */

export type SkillGroupId = 'programming' | 'devops' | 'systems' | 'languages';

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: ['Python', 'C#', 'Bash', 'PowerShell', 'Lua'],
  },
  {
    id: 'devops',
    title: 'DevOps Tools',
    skills: [
      'Docker',
      'Kubernetes',
      'GitLab CI/CD',
      'TeamCity',
      'Jenkins',
      'Azure',
      'Prometheus',
      'Grafana',
    ],
  },
  {
    id: 'systems',
    title: 'Systems & Automation',
    skills: [
      'Linux',
      'Windows Server',
      'AWX / Ansible',
      'OKD',
      'SN-DBS redistributed compilation',
      'Asset pipelines',
      'Source control workflows',
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      'Bulgarian (native)',
      'English (C1)',
      'Korean (elementary)',
      'German (A1)',
    ],
  },
];

/* ---------- Chapter IV: background ---------- */

export interface EducationItem {
  title: string;
  sub: string;
  when?: string;
}

export const education: EducationItem[] = [
  {
    title: 'Bachelor’s Degree',
    sub: 'Sofia University St. Kliment Ohridski',
    when: 'Jan 2014 – Jan 2018',
  },
  {
    title: 'DevOps Engineering',
    sub: 'Software University',
    when: '2018 – 2019',
  },
];

export const certifications: EducationItem[] = [
  {
    title: 'C++ Fundamentals: Game Programming for Beginners',
    sub: 'Udemy',
    when: 'Apr 2023',
  },
  { title: 'The Complete Python Developer', sub: 'Udemy', when: 'Jan 2022' },
  { title: 'DevOps Fundamentals', sub: 'Software University' },
  { title: 'DevOps Basics', sub: 'Software University' },
  { title: 'Linux Administration', sub: 'Swift Academy', when: '2017' },
];

export interface Language {
  name: string;
  level: string;
  percent: number;
  ariaLabel: string;
}

export const languages: Language[] = [
  {
    name: 'Bulgarian',
    level: 'Native',
    percent: 100,
    ariaLabel: 'Bulgarian proficiency native',
  },
  {
    name: 'English',
    level: 'C1 · professional working',
    percent: 83,
    ariaLabel: 'English proficiency C1, professional working',
  },
  {
    name: 'Korean',
    level: 'Elementary',
    percent: 25,
    ariaLabel: 'Korean proficiency elementary',
  },
  {
    name: 'German',
    level: 'A1 · beginner',
    percent: 17,
    ariaLabel: 'German proficiency A1',
  },
];

export const interests: string[] = [
  'DevOps Automation',
  'Software Development',
  'CI/CD Optimization',
  'Cloud Platforms',
  'Python Programming',
];
