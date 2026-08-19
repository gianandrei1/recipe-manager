import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

/**
 * Dark/light theme definitions applied as inline CSS variables on <html>.
 * This guarantees the variables cascade to all children regardless of
 * how Tailwind compiled the utility classes.
 */
const LIGHT_VARS: Record<string, string> = {
  '--primary': '#855300',
  '--on-primary': '#ffffff',
  '--primary-container': '#f59e0b',
  '--on-primary-container': '#613b00',
  '--primary-fixed': '#ffddb8',
  '--primary-fixed-dim': '#ffb95f',
  '--secondary': '#565e74',
  '--on-secondary': '#ffffff',
  '--secondary-container': '#dae2fd',
  '--on-secondary-container': '#5c647a',
  '--tertiary': '#00658b',
  '--on-tertiary': '#ffffff',
  '--tertiary-container': '#1abdff',
  '--on-tertiary-container': '#004966',
  '--surface': '#f8f9ff',
  '--surface-variant': '#d3e4fe',
  '--on-surface': '#0b1c30',
  '--on-surface-variant': '#534434',
  '--surface-container': '#e5eeff',
  '--surface-container-low': '#eff4ff',
  '--surface-container-high': '#dce9ff',
  '--surface-container-highest': '#d3e4fe',
  '--surface-container-lowest': '#ffffff',
  '--surface-dim': '#cbdbf5',
  '--surface-bright': '#f8f9ff',
  '--surface-tint': '#855300',
  '--background': '#f8f9ff',
  '--on-background': '#0b1c30',
  '--outline': '#867461',
  '--outline-variant': '#d8c3ad',
  '--error': '#ba1a1a',
  '--on-error': '#ffffff',
  '--error-container': '#ffdad6',
  '--on-error-container': '#93000a',
  '--inverse-primary': '#ffb95f',
  '--inverse-surface': '#213145',
  '--inverse-on-surface': '#eaf1ff',
};

const DARK_VARS: Record<string, string> = {
  '--primary': '#ffb95f',
  '--on-primary': '#2a1700',
  '--primary-container': '#643e00',
  '--on-primary-container': '#ffddb8',
  '--primary-fixed': '#ffddb8',
  '--primary-fixed-dim': '#ffb95f',
  '--secondary': '#bec6e0',
  '--on-secondary': '#283041',
  '--secondary-container': '#3f465c',
  '--on-secondary-container': '#dae2fd',
  '--tertiary': '#7fd0ff',
  '--on-tertiary': '#00344a',
  '--tertiary-container': '#004a64',
  '--on-tertiary-container': '#c5e7ff',
  '--surface': '#0f172a',
  '--surface-variant': '#2d3748',
  '--on-surface': '#e2e8f0',
  '--on-surface-variant': '#94a3b8',
  '--surface-container': '#1e2a3a',
  '--surface-container-low': '#111827',
  '--surface-container-high': '#2a3545',
  '--surface-container-highest': '#324055',
  '--surface-container-lowest': '#060d1a',
  '--surface-dim': '#060d1a',
  '--surface-bright': '#263040',
  '--surface-tint': '#ffb95f',
  '--background': '#0a1120',
  '--on-background': '#e2e8f0',
  '--outline': '#8896aa',
  '--outline-variant': '#3d4f63',
  '--error': '#ffb4ab',
  '--on-error': '#690005',
  '--error-container': '#93000a',
  '--on-error-container': '#ffdad6',
  '--inverse-primary': '#855300',
  '--inverse-surface': '#dce9ff',
  '--inverse-on-surface': '#1a2535',
};

function applyVars(vars: Record<string, string>) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme') as Theme;
      if (storedTheme === 'dark' || storedTheme === 'light') return storedTheme;
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    // Apply CSS variables directly as inline styles so they
    // override anything in stylesheets regardless of specificity
    applyVars(theme === 'dark' ? DARK_VARS : LIGHT_VARS);
    // Also toggle class for any dark: utilities
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return { theme, toggleTheme };
}
