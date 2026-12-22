import { useEffect, useRef } from 'react';
import { FEATURED, MORE } from '../constants';
import Mockup from './Mockup';

// Inner mockup pieces that drift at their own speed for depth (px before the mockup is scaled)
const DEPTH = {
  care: [['.card', 10], ['.sos', 20], ['.b', 14]],
  leave: [['.r', 10]],
  dbm: [['.tb', 10]],
  mono: [['.matrix div', 8], ['.rule', 14]],
};

const ExternalLink = ({ href, className, children }) => (
  <a className={className} href={href} target="_blank" rel="noopener">{children}</a>
);

const Projects = () => {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    root.querySelectorAll('.pcard').forEach((card, i) => {
      (DEPTH[FEATURED[i].mock] || []).forEach(([selector, depth]) => {
        card.querySelectorAll(`.mock ${selector}`).forEach((el) => el.setAttribute('data-depth', depth));
      });
    });
    // Mockups are drawn at 520px wide and scaled to fit their frame.
    const viewports = root.querySelectorAll('.viewport');
    const fit = () => viewports.forEach((v) => v.style.setProperty('--s', String(v.clientWidth / 520)));
    fit();
    const observer = new ResizeObserver(fit);
    viewports.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="wrap">
        <h2 className="title">Projects</h2>
        <p className="kicker">Client and personal builds with the stack, features and tooling behind each one.</p>
        <div className="pstack">
          {FEATURED.map((p, i) => (
            <article className={`pcard${i % 2 ? ' flip' : ''}`} key={p.name} style={{ '--i': i, '--pc': `var(${p.pc})` }}>
              <div className="pinfo">
                <span className="eyebrow">{p.eyebrow}</span>
                <h3>{p.name}</h3>
                <p className="lead">{p.text}</p>
                <ul className="pbullets">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.code && (
                  <div className="links">
                    {p.live && <ExternalLink className="btn primary" href={p.live}>Live demo</ExternalLink>}
                    <ExternalLink className={`btn${p.live ? '' : ' primary'}`} href={p.code}>View code</ExternalLink>
                  </div>
                )}
              </div>
              <Mockup mock={p.mock} slug={p.slug} />
            </article>
          ))}
        </div>
        <div className="more">
          <h3>More builds</h3>
          <div className="more-grid" id="moreGrid">
            {MORE.map((p) => (
              <article className="mini" key={p.name} style={{ '--pc': `var(${p.pc})` }}>
                <Mockup mock={p.mock} slug={p.slug} />
                <h4>{p.name}</h4>
                <p>{p.text}</p>
                <div className="mini-links">
                  <ExternalLink href={p.code}>View code</ExternalLink>
                  {p.live && <ExternalLink href={p.live}>Live demo</ExternalLink>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
