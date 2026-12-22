import { EXPERIENCE } from '../constants';

const Experience = () => (
  <section className="section" id="experience">
    <div className="wrap">
      <h2 className="title">Work experience</h2>
      <div className="timeline" id="timeline">
        <div className="rail" aria-hidden="true"><i /></div>
        {EXPERIENCE.map((j) => (
          <article className="job" key={j.title}>
            <div className="jobcard">
              <div className="jobhead">
                <div className="badge" style={{ '--c': j.c }}>{j.badge}</div>
                <div className="jobtitle"><h3>{j.title}</h3><p className="org">{j.org}</p></div>
                <div className="meta">
                  <span className={`when${j.now ? ' now-chip' : ''}`}>{j.when}</span>
                  {j.where && <span className="when">{j.where}</span>}
                </div>
              </div>
              <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
