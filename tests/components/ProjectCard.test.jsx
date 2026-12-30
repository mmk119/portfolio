import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import ProjectCard from '../../src/components/ProjectCard';

const project = {
  id: 1, icon: '📋', name: 'Demo', period: '2026', type: 'Full Stack', description: 'A demo project.',
  stack: ['React', 'Node.js'], github: null, live: null, codeNote: null, featured: true,
};
const show = changes => render(<ProjectCard project={{ ...project, ...changes }} />);

describe('ProjectCard', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows the project and its stack', () => {
    show();
    ['Demo', '2026', 'Full Stack', 'A demo project.', 'React', 'Node.js', '📋'].forEach(text => screen.getByText(text));
  });

  it('shows no links when there are none', () => {
    show();
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  it('shows the source, live and code note only when they are set', () => {
    show({ github: 'https://github.com/a/b', live: 'https://example.com/', codeNote: 'Code available on request' });
    expect(screen.getByRole('link', { name: 'Source' }).href).toBe('https://github.com/a/b');
    expect(screen.getByRole('link', { name: /Live/ }).href).toBe('https://example.com/');
    screen.getByText('Code available on request');
  });

  it('shows an image when the icon is a file', () => {
    const { container } = show({ icon: '/portfolio/CivicConnect.png' });
    expect(container.querySelector('img').getAttribute('src')).toBe('/portfolio/CivicConnect.png');
  });

  it('has no Read more button when the text fits', () => {
    show();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('opens and closes a long description', () => {
    vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(300);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(100);
    show();
    const text = screen.getByText('A demo project.');
    expect(text.className).toContain('line-clamp-6');
    fireEvent.click(screen.getByRole('button', { name: 'Read more' }));
    expect(text.className).not.toContain('line-clamp-6');
    fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
    expect(text.className).toContain('line-clamp-6');
  });

  it('tilts with the mouse and goes flat when it leaves', () => {
    const { container } = show();
    const card = container.firstChild;
    fireEvent.mouseMove(card, { clientX: 50, clientY: 25 });
    expect(card.style.transform).toContain('translateY(-4px)');
    fireEvent.mouseLeave(card);
    expect(card.style.transform).toContain('translateY(0px)');
  });
});
