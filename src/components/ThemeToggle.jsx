import { useState } from 'react';
import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

const { ui } = cvData;

export default function ThemeToggle() {
  // Kelas awal dipasang oleh script kecil di index.html.
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // Penyimpanan diblokir browser: tema tetap berganti, hanya tidak diingat.
    }
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? ui.lightMode : ui.darkMode}
      className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-brand-bright hover:text-brand"
    >
      <Icon name={isDark ? 'sun' : 'moon'} />
    </button>
  );
}
