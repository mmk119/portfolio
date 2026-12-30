import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Projects from '../../src/components/sections/Projects';
import { projects } from '../../src/data/portfolioData';

const shown = () => screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent);
const featured = projects.filter(p => p.featured).map(p => p.name);

describe('Projects', () => {
  beforeEach(() => {
    render(<Projects />);
  });

  it('starts with the featured projects only', () => {
    expect(shown()).toEqual(featured);
  });

  it('shows all of them, then goes back to the heading on Show less', () => {
    fireEvent.click(screen.getByRole('button', { name: `Show ${projects.length - featured.length} more projects` }));
    expect(shown()).toEqual(projects.map(p => p.name));
    fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
    expect(shown()).toEqual(featured);
    expect(Element.prototype.scrollIntoView.mock.contexts[0].id).toBe('projects');
  });
});
