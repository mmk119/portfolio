import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('the whole page', () => {
  beforeEach(() => {
    render(<App />);
  });

  it('shows the sections in the right order', () => {
    expect([...document.querySelectorAll('main > section')].map(s => s.id))
      .toEqual(['hero', 'about', 'experience', 'technologies', 'skills', 'projects', 'certifications', 'hire', 'contact']);
  });

  it('has a target for every link inside the page', () => {
    const anchors = [...document.querySelectorAll('a[href^="#"]')];
    expect(anchors.length).toBeGreaterThan(8);
    anchors.forEach(a => expect(document.getElementById(a.getAttribute('href').slice(1)), a.textContent).not.toBeNull());
  });

  it('opens outside links safely in a new tab', () => {
    const outside = [...document.querySelectorAll('a[href^="http"]')];
    expect(outside.length).toBeGreaterThan(0);
    outside.forEach(a => {
      expect(a.target).toBe('_blank');
      expect(a.rel).toContain('noopener');
    });
  });

  it('has one main title, alt text on every image and no repeated id', () => {
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    document.querySelectorAll('img').forEach(img => expect(img.hasAttribute('alt')).toBe(true));
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
