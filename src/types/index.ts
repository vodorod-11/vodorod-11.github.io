/* Shared content shapes — data modules and components import from here. */

export interface RouteStop {
  when: string;
  where: string;
  what: string;
  /** Quest-log card ids this stop scrolls to and flashes. */
  targets: string[];
  ariaLabel: string;
  current?: boolean;
}

export interface Stat {
  count?: number;
  suffix?: string;
  /** Static display instead of a counter (e.g. "CI/CD·K8s·Py"). */
  display?: string;
  label: string;
}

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

export interface Role {
  id: string;
  title: string;
  org: string;
  when: string;
  project?: string;
  /** One-line summary, always visible on the collapsed card. */
  summary: string;
  /** Short label for the quest-log mini-nav. */
  navLabel: string;
  bullets: string[];
  current?: boolean;
}

export type SkillGroupId = 'programming' | 'devops' | 'systems' | 'languages';

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  skills: string[];
}

export interface EducationItem {
  title: string;
  sub: string;
  when?: string;
}

export interface Language {
  name: string;
  level: string;
  percent: number;
  ariaLabel: string;
}

/** A personal / open-source project shown under the featured projects. */
export interface SideProject {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  tags: string[];
  /** Public repository URL. */
  href: string;
}
