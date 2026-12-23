/* Chapter I: featured projects and their quest briefings. */
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'proj-speedstorm',
    kicker: 'Release Engineering · Current role',
    title: 'Disney Speedstorm',
    org: 'Gameloft Sofia — Senior Platform Engineer',
    summary:
      'Cut compile times by almost 60% by bringing SN-DBS redistributed compilation into the build flow, and automated build-host setup for the Barcelona studio with AWX — one machine used to take 3 hours by hand; the whole fleet of 80 hosts now deploys in 30 minutes.',
    tags: ['SN-DBS', 'AWX / Ansible', 'Build automation'],
    figures: [
      {
        src: '/assets/speedstorm.webp',
        alt: 'Disney Speedstorm screenshot: Stitch and Angel racing karts on a tropical coastal track',
        caption: 'Disney Speedstorm — promotional screenshot © Disney / Gameloft',
      },
    ],
    rows: [
      {
        label: 'Impact',
        segments: [
          { text: 'Compile time down by ' },
          { text: 'almost 60%', bold: true },
          { text: ' with SN-DBS. Setting up a single build machine took ' },
          { text: '3 hours', bold: true },
          {
            text: ' by hand; AWX now deploys the Barcelona studio’s whole fleet of ',
          },
          { text: '80 hosts in 30 minutes', bold: true },
          { text: '.' },
        ],
      },
      {
        label: 'What I did',
        segments: [
          { text: 'Brought ' },
          { text: 'SN-DBS redistributed compilation', bold: true },
          {
            text: ' into the compile flow, and replaced manual build-machine setup with an ',
          },
          { text: 'AWX Ansible server', bold: true },
          { text: '.' },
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
    id: 'proj-sofia-platform',
    kicker: 'Platform Engineering · Current role',
    title: 'Sofia Studio Build Platform',
    org: 'Gameloft Sofia — Senior Platform Engineer',
    summary:
      'Built the Sofia studio’s build platform: Horde CI for a new Unreal Engine project, a Semaphore server that deploys 10 hosts in about 15 minutes instead of 3 days by hand, and Helios, a custom monitoring system for the whole server room — all on a 3-machine high-availability Proxmox cluster.',
    tags: ['Horde CI', 'Unreal Engine', 'Semaphore', 'Proxmox HA', 'Komodo'],
    rows: [
      {
        label: 'Impact',
        segments: [
          { text: 'Deployment for the new project takes about ' },
          { text: '15 minutes for 10 hosts', bold: true },
          { text: ' — work that would have taken ' },
          { text: '3 days by hand', bold: true },
          { text: '. More than ' },
          { text: '40 hosts', bold: true },
          { text: ' are managed through Semaphore.' },
        ],
      },
      {
        label: 'What I did',
        segments: [
          { text: 'Set up the full ' },
          { text: 'Horde CI', bold: true },
          {
            text: ' for Unreal Engine and the CI for the studio’s new project; deployed a ',
          },
          { text: 'Semaphore', bold: true },
          { text: ' server dedicated to the Sofia studio; and built ' },
          { text: 'Helios', bold: true },
          {
            text: ', a custom monitoring system for the entire Sofia server room — build metrics, who is connected to each machine, and more.',
          },
        ],
      },
      {
        label: 'Stack',
        segments: [
          { text: 'All of these services run on a ' },
          { text: '3-machine high-availability cluster', bold: true },
          { text: ' on Proxmox, managed with Komodo.' },
        ],
      },
      {
        label: 'Context',
        segments: [
          {
            text: 'Internal platform work at Gameloft Sofia, alongside release engineering for Disney Speedstorm. Helios is proprietary, so there is no screenshot to show.',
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
      'Part of the team running CI/CD for Mirage and Valhalla — Dawn of Ragnarök: around 100 full builds a week plus preflights across 400+ hosts, with full game builds of around 8 hours. Containerized environments with Docker and scripted automation in Bash, PowerShell and C#.',
    tags: ['CI/CD', 'Docker', 'Bash', 'PowerShell', 'C#'],
    figures: [
      {
        src: '/assets/ac-mirage.webp',
        alt: "Assassin's Creed Mirage screenshot: Basim fighting guards in a sunlit Baghdad courtyard",
        caption: 'Mirage © Ubisoft',
      },
      {
        src: '/assets/ac-valhalla.webp',
        alt: "Assassin's Creed Valhalla screenshot: Eivor in combat in a misty forest",
        caption: 'Valhalla © Ubisoft',
      },
    ],
    rows: [
      {
        label: 'Scale',
        segments: [
          { text: 'Around ' },
          { text: '100 full builds a week', bold: true },
          { text: ', plus preflights, across ' },
          { text: '400+ managed hosts', bold: true },
          { text: '; a full game build took around ' },
          { text: '8 hours', bold: true },
          { text: '. Run by a whole team, of which I was one engineer.' },
        ],
      },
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
    id: 'proj-shadows',
    kicker: 'Tools Development',
    title: 'Assassin’s Creed Shadows — Anvil',
    org: 'Ubisoft Sofia — Junior Tools Developer',
    summary:
      'Worked on the Anvil editor during Shadows production: fixed bugs in the brush tools, corrected date-time handling in the file managers, and made performance improvements in editor code.',
    tags: ['Anvil editor', 'Bug fixing', 'Performance', 'Tools'],
    figures: [
      {
        src: '/assets/ac-shadows.webp',
        alt: "Assassin's Creed Shadows screenshot: Naoe leaping across a tiled rooftop in feudal Japan",
        caption: 'Assassin’s Creed Shadows — promotional screenshot © Ubisoft',
      },
    ],
    rows: [
      {
        label: 'What I did',
        segments: [
          { text: 'Mostly maintenance on the ' },
          { text: 'Anvil editor', bold: true },
          { text: ': bug fixes in the ' },
          { text: 'brush tools', bold: true },
          { text: ', date-time fixes in the ' },
          { text: 'file managers', bold: true },
          { text: ', and performance improvements in editor code.' },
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
    id: 'proj-ubb',
    kicker: 'Cloud Migration · Banking',
    title: 'Kubernetes Migration at UBB',
    org: 'United Bulgarian Bank — DevOps Engineer',
    summary:
      'Created the main GitLab CI/CD pipeline for the online banking app — C# microservices migrated from a monolith server — moved parts of the existing OKD pipelines to a new Kubernetes environment, and supported development teams through the migration.',
    tags: ['GitLab CI/CD', 'Kubernetes', 'OKD', 'C# microservices'],
    migrationArt: true,
    rows: [
      {
        label: 'What I did',
        segments: [
          { text: 'Created the ' },
          { text: 'main GitLab CI/CD pipeline', bold: true },
          { text: ' for the online banking app, which runs as ' },
          { text: 'C# microservices', bold: true },
          {
            text: ' migrated from a monolith server; migrated parts of the existing ',
          },
          { text: 'OKD pipelines', bold: true },
          { text: ' onto a new ' },
          { text: 'Kubernetes environment', bold: true },
          { text: '; and supported the development teams through the migration.' },
        ],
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
