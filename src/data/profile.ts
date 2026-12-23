/* Profile: contact links, hero route stops and stats. */
import type { RouteStop, Stat } from '../types';

export const links = {
  email: 'its.nenko@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nenko-ivanov-79360590/',
  github: 'https://github.com/vodorod-11',
  portfolio: 'https://vodorod-11.github.io/',
} as const;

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

export const stats: Stat[] = [
  { count: 7, suffix: '+', label: 'Years in DevOps, CI/CD & automation' },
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
