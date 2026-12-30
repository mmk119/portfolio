import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles/index.css', 'utf8');
const themeColor = () => document.querySelector('meta[name="theme-color"]').content;

describe('the saved theme script in index.html', () => {
  const script = new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);

  it('starts dark when nothing is saved', () => {
    expect(html).toContain('<html lang="en" data-theme="dark">');
    script();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('applies a saved light theme', () => {
    localStorage.setItem('theme', 'light');
    script();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(themeColor()).toBe('#f8fafc');
  });

  it('stays dark when the browser blocks storage', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); } });
    expect(script).not.toThrow();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('the page head', () => {
  it.each(['og:title', 'og:description', 'og:url', 'og:image'])('has %s for link previews', tag => {
    expect(html).toMatch(new RegExp(`property="${tag}" content="[^"]+"`));
  });

  it('has a title and a description', () => {
    expect(html).toContain('<title>Mohammad Kassem | Backend Software Engineer</title>');
    expect(html).toMatch(/name="description" content="[^"]{50,}"/);
  });
});

describe('text contrast', () => {
  const colorsIn = selector => {
    const block = css.slice(css.indexOf(selector)).split('}')[0];
    return Object.fromEntries([...block.matchAll(/--([\w-]+): (\d+) (\d+) (\d+);/g)].map(m => [m[1], m.slice(2).map(Number)]));
  };
  const luminance = rgb => {
    const [r, g, b] = rgb.map(v => v / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };

  const themes = { dark: {}, light: {} };
  beforeEach(() => {
    themes.dark = colorsIn(':root {');
    themes.light = colorsIn(":root[data-theme='light'] {");
  });

  it('defines the same colors in both themes', () => {
    expect(Object.keys(themes.dark).length).toBeGreaterThan(0);
    expect(Object.keys(themes.light)).toEqual(Object.keys(themes.dark));
  });

  // 4.5 is the WCAG AA minimum for normal text
  it.each(['dark', 'light'])('is readable in %s mode', name => {
    for (const text of ['text', 'muted', 'accent', 'blue', 'green']) {
      for (const background of ['bg', 'surface', 'surface2']) {
        const ratio = contrast(themes[name][text], themes[name][background]);
        expect(ratio, `${text} on ${background}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
