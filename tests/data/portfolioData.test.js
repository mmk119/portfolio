import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as data from '../../src/data/portfolioData';

const { personalInfo, education, experiences, projects, technologies, skillCategories, hireReasons, certifications, activities } = data;

const lists = { experiences, projects, technologies, skillCategories, hireReasons, certifications, activities };
const isImage = icon => /\.(png|webp|svg|jpg|jfif)$/.test(icon);

function allStrings(value) {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(allStrings);
  return [];
}

describe('every list', () => {
  it.each(Object.entries(lists))('%s has items that all share the same fields', (_, list) => {
    expect(list.length).toBeGreaterThan(0);
    const fields = Object.keys(list[0]).sort();
    list.forEach(item => expect(Object.keys(item).sort()).toEqual(fields));
  });

  it.each([['experiences', experiences], ['projects', projects]])('%s has no repeated id', (_, list) => {
    expect(new Set(list.map(i => i.id)).size).toBe(list.length);
  });

  it.each([
    ['projects', projects], ['technologies', technologies], ['certifications', certifications],
  ])('%s has no repeated name', (_, list) => {
    expect(new Set(list.map(i => i.name)).size).toBe(list.length);
  });
});

describe('images and links', () => {
  const icons = [...projects, ...skillCategories, ...activities].map(i => i.icon).filter(isImage);

  it.each([...new Set(icons)])('the file for %s exists in public', icon => {
    expect(icon.startsWith(import.meta.env.BASE_URL)).toBe(true);
    expect(existsSync(`public/${icon.slice(import.meta.env.BASE_URL.length)}`)).toBe(true);
  });

  it('every link is a valid https address', () => {
    const links = [
      personalInfo.github, personalInfo.linkedin, personalInfo.resume,
      ...projects.flatMap(p => [p.github, p.live]),
      ...certifications.map(c => c.url),
    ].filter(link => link !== null);
    links.forEach(link => expect(new URL(link).protocol).toBe('https:'));
  });

  it('keeps the three hyphens in the LinkedIn address', () => {
    expect(personalInfo.linkedin).toBe('https://www.linkedin.com/in/mohammad---kassem/');
  });
});

describe('content rules', () => {
  it('gives every certification a category the page can show', () => {
    certifications.forEach(c => expect(['engineering', 'ai', 'product']).toContain(c.category));
  });

  it('gives every technology a category that has a filter', () => {
    const known = ['language', 'frontend', 'backend', 'database', 'tools', 'ai', 'practices'];
    technologies.forEach(t => expect(known).toContain(t.category));
  });

  it('gives every skill card a known color', () => {
    skillCategories.forEach(c => expect(['accent', 'green', 'purple', 'orange', 'blue']).toContain(c.color));
  });

  it('puts current roles first and marks them as present', () => {
    const flags = experiences.map(e => e.current);
    expect(flags).toEqual([...flags].sort((a, b) => b - a));
    experiences.forEach(e => expect(e.period.endsWith('Present')).toBe(e.current));
  });

  it('has featured projects and more behind the button', () => {
    expect(projects.some(p => p.featured)).toBe(true);
    expect(projects.some(p => !p.featured)).toBe(true);
  });

  it('has the name, location, degree and a valid contact form key', () => {
    expect(personalInfo.name).toBe('Mohammad Kassem');
    expect(personalInfo.location).toBe('Lebanon');
    expect(education.period).toContain('May 2026');
    expect(personalInfo.contactFormKey).toMatch(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
  });

  it('has no em dashes and no phone number', () => {
    allStrings({ ...data }).forEach(text => {
      expect(text).not.toContain('\u2014');
      expect(text).not.toMatch(/\+961|wa\.me|tel:/);
    });
  });
});
