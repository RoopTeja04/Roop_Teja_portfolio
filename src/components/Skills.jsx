import { useRef, useState } from 'react';
import { SKILLS, USED } from '../constants';

const Badge = ({ skill }) => <span className="badge" style={{ '--c': skill.c }}>{skill.a}</span>;

// A row of tall panels, one open at a time.
const Skills = () => {
  const [open, setOpen] = useState(0);
  const rails = useRef([]);
  const hoverTimer = useRef(0);

  const onKeyDown = (e, i) => {
    let j = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % SKILLS.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i + SKILLS.length - 1) % SKILLS.length;
    if (j < 0) return;
    e.preventDefault();
    setOpen(j);
    rails.current[j].focus();
  };

  const onPointerEnter = (e, i) => {
    if (e.pointerType !== 'mouse' || window.innerWidth < 1100) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(i), 90);
  };

  return (
    <section className="section" id="skills">
      <div className="wrap">
        <h2 className="title">Technical skills</h2>
        <p className="kicker">Pick a category to see its tools and the work where I used them.</p>
        <div className="acc">
          {SKILLS.map((s, i) => (
            <section
              key={s.n}
              className={`pan${i === open ? ' on' : ''}`}
              style={{ '--pc': `var(${s.pc})`, '--c': s.c }}
              onPointerEnter={(e) => onPointerEnter(e, i)}
              onPointerLeave={() => clearTimeout(hoverTimer.current)}
            >
              <button
                type="button"
                className="pan-rail"
                aria-expanded={i === open}
                ref={(el) => { rails.current[i] = el; }}
                onClick={() => setOpen(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <Badge skill={s} />
                <span className="vt">{s.n}</span>
                <span className="ct">{s.items.length}</span>
              </button>
              <div className="pan-body">
                <span className="pan-ghost" aria-hidden="true">{s.a}</span>
                <div className="pan-head">
                  <Badge skill={s} />
                  <div><h3>{s.n}</h3><small>{s.items.length} skills</small></div>
                </div>
                <ul className="pan-skills">
                  {s.items.map((item, k) => <li key={item} style={{ '--i': k }}>{item}</li>)}
                </ul>
                <div className="pan-used">
                  <small>Where I have used it</small>
                  <ul>{(USED[s.n] || []).map((u) => <li key={u}>{u}</li>)}</ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
