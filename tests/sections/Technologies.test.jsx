import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Technologies from '../../src/components/sections/Technologies';
import { technologies } from '../../src/data/portfolioData';

const shown = () => [...document.querySelectorAll('.cursor-default')].map(el => el.textContent);
const filter = label => screen.getByRole('button', { name: `Filter by ${label}` });

describe('Technologies', () => {
  beforeEach(() => {
    render(<Technologies />);
  });

  it('starts with all of them', () => {
    expect(shown()).toEqual(technologies.map(t => t.name));
    expect(filter('All').getAttribute('aria-pressed')).toBe('true');
    screen.getByText(`${technologies.length} total technologies`);
  });

  it.each([
    ['Languages', 'language'], ['Frontend', 'frontend'], ['Backend', 'backend'], ['Databases', 'database'],
    ['Tools', 'tools'], ['AI & Data', 'ai'], ['Practices', 'practices'],
  ])('filters by %s', (label, category) => {
    fireEvent.click(filter(label));
    const expected = technologies.filter(t => t.category === category).map(t => t.name);
    expect(shown()).toEqual(expected);
    expect(filter(label).getAttribute('aria-pressed')).toBe('true');
    expect(filter('All').getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(filter('All'));
    expect(shown()).toHaveLength(technologies.length);
  });
});
