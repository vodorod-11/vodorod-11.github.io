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
      'Release engineering for Disney Speedstorm — Python CI, AWX-configured build machines and SN-DBS compilation.',
    navLabel: 'Gameloft ’25',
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
    summary:
      'Built GitLab CI/CD for the online banking team and migrated OKD pipelines to Kubernetes.',
    navLabel: 'UBB ’25',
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
    summary:
      'Internal Anvil production tools, asset pipelines and editors for Assassin’s Creed Shadows.',
    navLabel: 'Ubisoft ’24',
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
    summary:
      'CI/CD and infrastructure automation for Assassin’s Creed Mirage and Valhalla — Dawn of Ragnarök.',
    navLabel: 'Ubisoft ’21',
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
