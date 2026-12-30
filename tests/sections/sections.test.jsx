import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import About from '../../src/components/sections/About';
import Experience from '../../src/components/sections/Experience';
import Skills from '../../src/components/sections/Skills';
import Certifications from '../../src/components/sections/Certifications';
import HireMe from '../../src/components/sections/HireMe';
import Footer from '../../src/components/Footer';
import { activities, certifications, education, experiences, hireReasons, personalInfo, skillCategories } from '../../src/data/portfolioData';

const titles = level => screen.getAllByRole('heading', { level }).map(h => h.textContent);

describe('About', () => {
  it('shows the education, every activity and the contact links', () => {
    render(<About />);
    screen.getByText(education.school);
    screen.getByText(education.period);
    activities.forEach(a => screen.getByText(a.title));
    expect(screen.getByRole('link', { name: 'Email me' }).getAttribute('href')).toBe(`mailto:${personalInfo.email}`);
  });
});

describe('Experience', () => {
  it('shows every role in order, with its dates and bullets', () => {
    render(<Experience />);
    expect(titles(3)).toEqual(experiences.map(e => e.role));
    experiences.forEach(e => {
      screen.getByText(e.period);
      e.bullets.forEach(b => screen.getByText(b));
    });
  });

  it('marks and glows only the current roles', () => {
    render(<Experience />);
    expect(screen.getAllByText('Now')).toHaveLength(experiences.filter(e => e.current).length);
    experiences.forEach(e => {
      const card = screen.getByText(e.role).closest('.card-3d');
      expect(Boolean(card.style.boxShadow)).toBe(e.current);
    });
  });
});

describe('Skills', () => {
  it('shows every card with its points', () => {
    render(<Skills />);
    expect(titles(3)).toEqual(skillCategories.map(c => c.label));
    skillCategories.flatMap(c => c.items).forEach(item => screen.getByText(item));
  });

  it('tilts a card with the mouse and flattens it again', () => {
    render(<Skills />);
    const card = screen.getByText(skillCategories[0].label).closest('.card-3d');
    fireEvent.mouseMove(card, { clientX: 40, clientY: 20 });
    expect(card.style.transform).toContain('translateY(-4px)');
    fireEvent.mouseLeave(card);
    expect(card.style.transform).toContain('translateY(0px)');
  });
});

describe('Certifications', () => {
  it('shows every certification once', () => {
    render(<Certifications />);
    expect(titles(4).sort()).toEqual(certifications.map(c => c.name).sort());
  });

  it('counts the verifiable ones and links to each of them', () => {
    render(<Certifications />);
    const urls = certifications.map(c => c.url).filter(Boolean);
    expect(screen.getAllByRole('link').map(a => a.getAttribute('href')).sort()).toEqual([...urls].sort());
    screen.getByText(new RegExp(`${urls.length} of\\s+them are verifiable`));
  });
});

describe('HireMe', () => {
  it('shows every reason and links to the contact form', () => {
    render(<HireMe />);
    hireReasons.forEach(r => {
      screen.getByText(r.title);
      screen.getByText(r.body);
    });
    expect(screen.getByRole('link', { name: "Let's connect" }).getAttribute('href')).toBe('#contact');
  });
});

describe('Footer', () => {
  it('shows the name, the current year and the links', () => {
    render(<Footer />);
    const footer = screen.getByRole('contentinfo');
    expect(footer.textContent).toContain(`Mohammad Kassem · ${new Date().getFullYear()}`);
    expect(within(footer).getAllByRole('link').map(a => a.getAttribute('href')))
      .toEqual([personalInfo.github, personalInfo.linkedin, `mailto:${personalInfo.email}`]);
  });
});
