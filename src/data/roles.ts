/* Chapter II: quest log roles. */
import type { Role } from '../types';

export const roles: Role[] = [
  {
    id: 'job-gameloft',
    title: 'Senior Platform Engineer',
    org: 'Gameloft Sofia',
    when: 'July 2025 – present',
    project: 'Disney Speedstorm',
    current: true,
    summary:
      'Release engineering for Disney Speedstorm and the Sofia studio’s build platform — SN-DBS compilation, AWX and Semaphore automation, Horde CI and monitoring.',
    navLabel: 'Gameloft ’25',
    bullets: [
      'Cut compile times by almost 60% by introducing SN-DBS redistributed compilation to the flow.',
      'Automated build-host setup for the Barcelona studio (80 hosts) with an AWX Ansible server — one machine took 3 hours by hand; the whole fleet now deploys in 30 minutes.',
      'Set up the full Horde CI for Unreal Engine and the CI for the Sofia studio’s new project.',
      'Deployed a Semaphore server for the Sofia studio (40+ hosts): 10 hosts deploy in about 15 minutes instead of 3 days by hand.',
      'Built Helios, a custom monitoring system for the Sofia server room — build metrics, who is connected to each machine, and more.',
      'Run all of these services on a 3-machine high-availability Proxmox cluster managed with Komodo.',
    ],
  },
  {
    id: 'job-ubb',
    title: 'DevOps Engineer',
    org: 'United Bulgarian Bank, Sofia',
    when: 'Apr 2025 – July 2025',
    summary:
      'Built the main GitLab CI/CD pipeline for the online banking app and migrated OKD pipelines to Kubernetes.',
    navLabel: 'UBB ’25',
    bullets: [
      'Created the main GitLab CI/CD pipeline for the online banking app — C# microservices migrated from a monolith server.',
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
    summary:
      'Anvil editor work for Assassin’s Creed Shadows — bug fixes and performance improvements.',
    navLabel: 'Ubisoft ’24',
    bullets: [
      'Fixed bugs in the Anvil editor’s brush tools.',
      'Corrected date-time handling in the editor’s file managers.',
      'Made performance improvements in editor code.',
    ],
  },
  {
    id: 'job-ubisoft-devops',
    title: 'DevOps Engineer',
    org: 'Ubisoft Sofia',
    when: 'Apr 2021 – Jun 2024',
    project: 'Assassin’s Creed Valhalla – Dawn of Ragnarök, Assassin’s Creed Mirage',
    summary:
      'CI/CD and infrastructure automation for Assassin’s Creed Mirage and Valhalla — Dawn of Ragnarök.',
    navLabel: 'Ubisoft ’21',
    bullets: [
      'Part of the team running around 100 full builds a week, plus preflights, across 400+ hosts; full game builds took around 8 hours.',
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
    summary:
      'Automated build systems and CI/CD environments for Assassin’s Creed Valhalla.',
    navLabel: 'Ubisoft ’19',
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
    summary:
      'Database performance support and query optimization for global Vertica clients.',
    navLabel: 'Tek Experts ’18',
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
    summary:
      'Workload automation, scheduling tools and L1/L2 infrastructure support.',
    navLabel: 'DXC ’18',
    bullets: [
      'Managed workload automation and scheduling tools.',
      'Provided L1/L2 infrastructure support.',
    ],
  },
];
