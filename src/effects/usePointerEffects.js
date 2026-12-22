import { useEffect } from 'react';

// Magnetic buttons, cursor glow and the tilting project previews (mouse only).
export default function usePointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const controller = new AbortController();
    const { signal } = controller;
    const follow = (el, transform) => {
      el.addEventListener('pointermove', (e) => {
        el.style.transform = transform(e, el.getBoundingClientRect());
      }, { signal });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; }, { signal });
    };

    document.querySelectorAll('.magnetic').forEach((el) => follow(el, (e, r) => {
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
      return `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    }));

    document.querySelectorAll('.pcard .browser').forEach((el) => follow(el, (e, r) => {
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      return `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) scale(1.015)`;
    }));

    const glow = document.getElementById('glow');
    window.addEventListener('pointermove', (e) => {
      glow.style.opacity = '1';
      glow.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    }, { passive: true, signal });

    return () => controller.abort();
  }, []);
}
