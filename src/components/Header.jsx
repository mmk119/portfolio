import { useState, useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Why Me', href: '#hire' },
  { label: 'Contact', href: '#contact' },
];
const mainHrefs = ['#experience', '#skills', '#projects'];
const mainLinks = navLinks.filter(l => mainHrefs.includes(l.href));
const moreLinks = navLinks.filter(l => !mainHrefs.includes(l.href));

// closes an open menu on Escape or on a click outside of it
function useDismiss(open, close, menuRef, buttonRef) {
  useEffect(() => {
    if (!open) return;
    function handleClick(e) {
      if (!menuRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) close(false);
    }
    function handleKey(e) {
      if (e.key !== 'Escape') return;
      close(false);
      buttonRef.current?.focus();
    }
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, close, menuRef, buttonRef]);
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const moreRef = useRef(null);
  const moreButtonRef = useRef(null);
  const isActive = link => activeSection === link.href.replace('#', '');

  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useDismiss(menuOpen, setMenuOpen, menuRef, buttonRef);
  useDismiss(moreOpen, setMoreOpen, moreRef, moreButtonRef);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/50 backdrop-blur-[15px] border-b border-border/30 shadow-sm">
      <div className="w-full px-4 md:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between">
        <a href="#hero" aria-label="Back to top" className="inline-block text-center leading-none group select-none">
          <span
            className="block text-gradient transition-transform duration-300 group-hover:scale-110"
            style={{ fontFamily: "'Sacramento', cursive", fontSize: '46px', letterSpacing: '3px' }}
          >
            mk
          </span>
          <svg className="block mx-auto -mt-2" width="120" height="16" viewBox="0 0 300 40" aria-hidden="true">
            <path
              d="M10 26 C 60 8, 110 8, 150 18 C 190 28, 240 30, 290 14"
              fill="none"
              stroke="url(#flourish-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              className="mk-flourish-path"
            />
            <defs>
              <linearGradient id="flourish-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: 'rgb(var(--accent))' }} />
                <stop offset="100%" style={{ stopColor: 'var(--gradient-end)' }} />
              </linearGradient>
            </defs>
          </svg>
        </a>

        <div className="flex items-center gap-2 md:gap-6">
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {mainLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`text-base font-medium transition-colors duration-200 ${
                  isActive(link) ? 'text-accent' : 'text-text hover:text-accent'
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="relative">
              <button
                ref={moreButtonRef}
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                aria-expanded={moreOpen}
                aria-controls="more-links"
                className={`flex items-center gap-1.5 text-base font-medium transition-colors duration-200 ${
                  moreOpen || moreLinks.some(isActive) ? 'text-accent' : 'text-text hover:text-accent'
                }`}
              >
                More
                <svg
                  className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {moreOpen && (
                <div
                  id="more-links"
                  ref={moreRef}
                  className="absolute right-0 top-full mt-3 w-48 p-2 flex flex-col bg-surface border border-border/60 rounded-xl shadow-lg"
                >
                  {moreLinks.map(link => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMoreOpen(false)}
                      className={`text-sm font-medium py-2 px-3 rounded-lg transition-colors ${
                        isActive(link) ? 'text-accent bg-accent/5' : 'text-text hover:text-accent hover:bg-accent/5'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <ThemeToggle />

          <button
            ref={buttonRef}
            className="md:hidden p-2 -mr-2 text-muted hover:text-text transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        className={`md:hidden overflow-y-auto transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-[calc(100vh-5rem)] opacity-100' : 'max-h-0 opacity-0 invisible'
        }`}
      >
        <nav className="bg-surface border-b border-border/30 px-6 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-base font-medium py-2.5 px-3 rounded-lg transition-colors ${
                isActive(link)
                  ? 'text-accent bg-accent/5'
                  : 'text-text hover:text-accent hover:bg-accent/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
