/* Chapter IV: education, certifications, languages. */
import type { EducationItem, Language } from '../types';

export const education: EducationItem[] = [
  {
    title: 'Bachelor’s Degree',
    sub: 'Sofia University St. Kliment Ohridski',
    when: '2014 – 2018',
  },
];

export const certifications: EducationItem[] = [
  {
    title: 'C++ Fundamentals: Game Programming for Beginners',
    sub: 'Udemy',
    when: 'Apr 2023',
  },
  { title: 'The Complete Python Developer', sub: 'Udemy', when: 'Jan 2022' },
  {
    title: 'DevOps Engineering (DevOps Fundamentals & DevOps Basics)',
    sub: 'Software University',
    when: '2018 – 2019',
  },
  { title: 'Linux System Administration', sub: 'Swift Academy', when: '2017' },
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
