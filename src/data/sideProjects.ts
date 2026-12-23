/* Side quests: personal, open-source projects with public code. */
import type { SideProject } from '../types';

export const sideProjects: SideProject[] = [
  {
    id: 'side-kopi',
    kicker: 'Side quest · Open source',
    title: 'Kopi',
    summary:
      'A clipboard history for macOS, inspired by Ditto on Windows: it sits in the menu bar, keeps everything you copy, and pastes an older clip from a global shortcut. Written in Swift, with a tag-triggered GitHub Actions release that runs the tests, builds a universal app and DMG, and updates the Homebrew cask.',
    tags: ['Swift', 'SwiftUI', 'SQLite', 'GitHub Actions', 'Homebrew'],
    href: 'https://github.com/vodorod-11/kopi',
  },
];
