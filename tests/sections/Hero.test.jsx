import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import Hero from '../../src/components/sections/Hero';
import { experiences, personalInfo, projects } from '../../src/data/portfolioData';
import { media } from '../setup';

const stat = label => screen.getByText(label).previousSibling.textContent;
const typed = () => document.querySelector('#hero .font-mono[aria-hidden="true"]').textContent;
const wait = ms => { for (let t = 0; t < ms; t += 20) act(() => vi.advanceTimersByTime(20)); };

describe('Hero', () => {
  it('shows the name, photo and summary', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe("Hi, I'm Mohammad");
    expect(screen.getByAltText('Mohammad Kassem').getAttribute('src')).toBe('/portfolio/myphoto.jpeg');
    screen.getByText(personalInfo.summary);
  });

  it('counts projects and past roles from the data file', () => {
    render(<Hero />);
    expect(stat('Projects')).toBe(String(projects.length));
    expect(stat('Past Roles')).toBe(String(experiences.filter(e => !e.current).length));
  });

  it('links to the projects, the contact form and GitHub', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'View Projects' }).getAttribute('href')).toBe('#projects');
    expect(screen.getByRole('link', { name: 'Get in touch' }).getAttribute('href')).toBe('#contact');
    expect(screen.getByRole('link', { name: 'GitHub' }).getAttribute('href')).toBe(personalInfo.github);
  });

  it('shows the resume button only when there is a resume link', () => {
    render(<Hero />);
    expect(Boolean(screen.queryByRole('link', { name: /Resume/ }))).toBe(Boolean(personalInfo.resume));
  });

  it('types the first role, then deletes it and types the next', () => {
    vi.useFakeTimers();
    render(<Hero />);
    expect(typed()).toBe('|');
    wait(2200);
    expect(typed()).toBe('Backend Software Engineer|');
    wait(7000);
    expect(typed()).toMatch(/^Full/);
  });

  it('shows a still role with reduced motion', () => {
    media.reducedMotion = true;
    render(<Hero />);
    expect(typed()).toBe('Backend Software Engineer|');
  });
});
