/* Chapter I: featured projects and their quest briefings. */
import type { Project } from '../types';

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
