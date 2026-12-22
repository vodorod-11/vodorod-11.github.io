/* Chapter IV: education, certifications, languages. */
import type { EducationItem, Language } from '../types';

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
