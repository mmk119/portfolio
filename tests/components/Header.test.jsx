import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import Header from '../../src/components/Header';
import { scrollTo } from '../helpers';

const names = nav => within(nav).getAllByRole('link').map(a => a.textContent);
const desktop = () => screen.getByRole('navigation', { name: 'Main navigation' });
const phoneMenu = () => screen.getAllByRole('navigation').find(nav => nav !== desktop());
const more = () => screen.getByRole('button', { name: 'More' });
const burger = () => screen.getByRole('button', { name: 'Toggle menu' });

describe('Header', () => {
  beforeEach(() => {
    render(
      <>
        <Header />
        <section id="skills" />
        <section id="about" />
      </>
    );
  });

  it('shows only the three main links until More is pressed', () => {
    expect(names(desktop())).toEqual(['Experience', 'Skills', 'Projects']);
    expect(more().getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(more());
    expect(names(document.getElementById('more-links'))).toEqual(['About', 'Technologies', 'Certifications', 'Why Me', 'Contact']);
    expect(more().getAttribute('aria-expanded')).toBe('true');
  });

  it('closes More with Escape and gives the focus back to the button', () => {
    fireEvent.click(more());
    fireEvent.keyDown(document, { key: 'a' });
    expect(document.getElementById('more-links')).not.toBeNull();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.getElementById('more-links')).toBeNull();
    expect(document.activeElement).toBe(more());
  });

  it('closes More after a click outside or on one of its links', () => {
    fireEvent.click(more());
    fireEvent.click(document.body);
    expect(document.getElementById('more-links')).toBeNull();
    fireEvent.click(more());
    fireEvent.click(within(document.getElementById('more-links')).getByText('Contact'));
    expect(document.getElementById('more-links')).toBeNull();
  });

  it('has all eight links in the phone menu and locks the page behind it', () => {
    expect(names(phoneMenu())).toHaveLength(8);
    fireEvent.click(burger());
    expect(burger().getAttribute('aria-expanded')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.click(within(phoneMenu()).getByText('Projects'));
    expect(burger().getAttribute('aria-expanded')).toBe('false');
    expect(document.body.style.overflow).toBe('');
  });

  it('highlights the section on screen, or More when it holds that section', () => {
    const skills = within(desktop()).getByText('Skills');
    scrollTo(document.getElementById('skills'));
    expect(skills.className.split(' ')).toContain('text-accent');
    expect(more().className.split(' ')).not.toContain('text-accent');
    scrollTo(document.getElementById('about'));
    expect(skills.className.split(' ')).not.toContain('text-accent');
    expect(more().className.split(' ')).toContain('text-accent');
  });
});
