// src/components/ThemeToggle.jsx
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Initialize theme: prefer saved value, otherwise system preference
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      setIsDark(saved === 'dark');
      document.documentElement.classList.toggle('dark', saved === 'dark');
      setMounted(true);
      return;
    }

    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(prefersDark);
    document.documentElement.classList.toggle('dark', prefersDark);
    setMounted(true);

    // Listen for system changes only if user hasn't set a preference
    const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      const stored = localStorage.getItem('theme');
      if (stored) return; // don't override user's explicit choice
      setIsDark(e.matches);
      document.documentElement.classList.toggle('dark', e.matches);
    };
    if (mq && mq.addEventListener) mq.addEventListener('change', handleChange);
    else if (mq && mq.addListener) mq.addListener(handleChange);

    return () => {
      if (mq && mq.removeEventListener) mq.removeEventListener('change', handleChange);
      else if (mq && mq.removeListener) mq.removeListener(handleChange);
    };
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    // persist user's explicit choice
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {}
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="group relative p-3 rounded-xl transition-all duration-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(6, 182, 212, 0.12) 100%)'
          : 'linear-gradient(135deg, rgba(255, 193, 7, 0.12) 0%, rgba(255, 152, 0, 0.12) 100%)',
        border: isDark ? '1.5px solid rgba(99, 102, 241, 0.24)' : '1.5px solid rgba(255, 193, 7, 0.22)'
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.28) 0%, rgba(6, 182, 212, 0.22) 100%)'
            : 'linear-gradient(135deg, rgba(255, 193, 7, 0.28) 0%, rgba(255, 152, 0, 0.22) 100%)'
        }}
      />

      <div className="relative z-10 flex items-center justify-center w-5 h-5">
        {/* show Moon icon when currently dark, Sun when light */}
        {isDark ? (
          <Moon className="text-indigo-100 w-5 h-5" aria-hidden />
        ) : (
          <Sun className="text-yellow-300 w-5 h-5" aria-hidden />
        )}
      </div>

      <span className="sr-only">Toggle theme</span>
    </button>
  );
}