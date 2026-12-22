import { useEffect, useRef, useState } from 'react';

const LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

const Logo = () => (
  <svg className="logo" width="46" height="46" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" style={{ stopColor: 'var(--accent)' }} />
        <stop offset="1" style={{ stopColor: 'var(--accent-2)' }} />
      </linearGradient>
    </defs>
    <g className="ring">
      <circle cx="50" cy="50" r="44" transform="rotate(-20 50 50)" fill="none" stroke="url(#logoGrad)" strokeWidth="8" strokeLinecap="round" pathLength="100" strokeDasharray="84 16" strokeDashoffset="-1" />
      <rect x="75.6" y="13.4" width="11" height="11" rx="2.5" transform="rotate(45 81.1 18.9)" style={{ fill: 'var(--signal)' }} />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
      {['M28 68V33H38a10.5 10.5 0 0 1 0 21H28', 'M38 54L47.500 68', 'M54 33H76', 'M65 33V68'].map((d, i) => (
        <path key={d} className="ink" style={{ '--i': i }} pathLength="1" d={d} />
      ))}
    </g>
  </svg>
);

// Keep in step with the burger menu breakpoint in index.css
const MENU_QUERY = '(max-width: 1024px)';

const Header = ({ onToggleLook }) => {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const burgerRef = useRef(null);

  // Close on Escape, on a tap outside the header, and when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const { signal } = controller;
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current.focus();
    }, { signal });
    document.addEventListener('pointerdown', (e) => {
      if (!headerRef.current.contains(e.target)) setOpen(false);
    }, { signal });
    window.matchMedia(MENU_QUERY).addEventListener('change', (e) => {
      if (!e.matches) setOpen(false);
    }, { signal });
    return () => controller.abort();
  }, [open]);

  return (
    <header className={`site-header${open ? ' menu-open' : ''}`} ref={headerRef}>
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label="Roop Teja G, back to top" onClick={() => setOpen(false)}>
          <Logo />
          <span className="brand-name">
            Roop Teja <span className="brand-role"><span aria-hidden="true">| </span>Full stack developer</span>
          </span>
        </a>
        <nav className="nav" id="nav" aria-label="Sections">
          {LINKS.map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ '--i': i }} onClick={() => setOpen(false)}>{l}</a>
          ))}
        </nav>
        <button className="theme-btn" type="button" onClick={onToggleLook} aria-label="Switch between light and dark theme">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
          </svg>
        </button>
        <button
          className="burger"
          type="button"
          ref={burgerRef}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span /><span /><span />
        </button>
      </div>
      <div className="progress" id="progress" aria-hidden="true" />
    </header>
  );
};

export default Header;
