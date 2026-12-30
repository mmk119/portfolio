import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import ThemeToggle from '../../src/components/ThemeToggle';

const button = () => screen.getByRole('button');
const theme = () => document.documentElement.dataset.theme;

describe('ThemeToggle', () => {
  it('switches to light and back, and saves the choice', () => {
    render(<ThemeToggle />);
    expect(button().getAttribute('aria-label')).toBe('Switch to light mode');

    fireEvent.click(button());
    expect(theme()).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(document.querySelector('meta[name="theme-color"]').content).toBe('#f8fafc');
    expect(button().getAttribute('aria-label')).toBe('Switch to dark mode');

    fireEvent.click(button());
    expect(theme()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('starts from the theme the page already has', () => {
    document.documentElement.dataset.theme = 'light';
    render(<ThemeToggle />);
    expect(button().getAttribute('aria-label')).toBe('Switch to dark mode');
  });

  it('still switches when the browser blocks storage', () => {
    vi.stubGlobal('localStorage', { setItem: () => { throw new Error('blocked'); }, clear: () => {} });
    render(<ThemeToggle />);
    fireEvent.click(button());
    expect(theme()).toBe('light');
  });
});
