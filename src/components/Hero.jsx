import { useEffect, useRef } from 'react';

const NAME = ['Roop', 'Teja'];

const Hero = ({ look }) => {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const waveRef = useRef(null);

  // The WebGL wave field. three.js is loaded on demand so the page text shows first.
  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    import('../effects/waveField')
      .then(({ createWaveField }) => {
        if (!cancelled) waveRef.current = createWaveField(canvas, heroRef.current);
      })
      .catch(() => { canvas.hidden = true; });
    return () => {
      cancelled = true;
      waveRef.current?.destroy();
      waveRef.current = null;
    };
  }, []);

  useEffect(() => { waveRef.current?.apply(); }, [look]);

  // Commint
  let n = 0;
  return (
    <section className="hero" id="hero" ref={heroRef}>
      <canvas id="gl" ref={canvasRef} aria-hidden="true" />
      <div className="wrap">
        <p className="now"><i aria-hidden="true" />Junior Full Stack Developer at Brain Quest Consultancy and Training</p>
        <h1 className="name" id="name" aria-label="Roop Teja">
          {NAME.map((line) => (
            <span className="line" key={line}>
              {[...line].map((ch, i) => (
                <span className="ch" key={i} aria-hidden="true" style={{ '--d': 120 + n++ * 70 }}>{ch}</span>
              ))}
            </span>
          ))}
        </h1>
        <div className="hero-foot">
          <div>
            <p className="role-line">Full stack developer</p>
            <p className="tagline">I turn client requirements into React.js, Node.js and MongoDB applications, from RESTful APIs and role-based access to CI/CD pipelines.</p>
          </div>
          <div>
            <div className="actions">
              <a className="btn primary magnetic" href="#projects">See my projects</a>
              <a className="btn magnetic" href="#contact">Contact me</a>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about"><i aria-hidden="true" />Scroll down</a>
      </div>
    </section>
  );
};

export default Hero;
