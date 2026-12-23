/* Chapter III: skill groups and interests. */
import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      'Python',
      'C#',
      'Bash',
      'PowerShell',
      'Lua',
      'C++ (fundamentals)',
    ],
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
      'Horde (Unreal Engine CI)',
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
      'Semaphore',
      'Proxmox (HA cluster)',
      'Komodo',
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

export const interests: string[] = [
  'DevOps Automation',
  'Software Development',
  'CI/CD Optimization',
  'Cloud Platforms',
  'Python Programming',
];
