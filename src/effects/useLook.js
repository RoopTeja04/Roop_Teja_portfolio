import { useState } from 'react';

const root = document.documentElement;

// Light by default; dark only through the toggle. index.html restores the saved choice before first paint.
export default function useLook() {
  const [look, setLook] = useState(() => root.getAttribute('data-look') || 'light');

  const toggle = () => {
    const next = look === 'dark' ? 'light' : 'dark';
    if (next === 'dark') root.setAttribute('data-look', 'dark');
    else root.removeAttribute('data-look');
    try { localStorage.setItem('look', next); } catch { /* storage blocked */ }
    setLook(next);
  };

  return [look, toggle];
}
