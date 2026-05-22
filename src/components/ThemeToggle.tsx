import { useEffect, useState } from 'react';

type Mode = 'light' | 'dark';

function readMode(): Mode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMode(readMode());
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Mode = mode === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('theme', next);
    setMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`}
      className="mono text-subtle hover:text-accent flex h-8 w-8 items-center justify-center rounded border border-rule text-[11px] uppercase tracking-wider transition-colors"
    >
      {mounted ? (mode === 'dark' ? 'sun' : 'moon') : '·'}
    </button>
  );
}
