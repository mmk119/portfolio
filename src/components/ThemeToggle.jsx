import { useState } from 'react';

const barColors = { dark: '#0f172a', light: '#f8fafc' };

export default function ThemeToggle() {
  // index.html has already set the saved theme by the time this renders
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const next = theme === 'dark' ? 'light' : 'dark';

  const switchTheme = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]').content = barColors[next];
    try {
      localStorage.setItem('theme', next);
    } catch {
      // storage is blocked, so the choice only lasts for this visit
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="w-10 h-10 flex items-center justify-center rounded-lg border border-border/60 text-text hover:text-accent hover:border-accent transition-colors"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );
}
