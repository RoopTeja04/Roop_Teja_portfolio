import { useEffect, useRef } from 'react';

const Education = () => {
  const ref = useRef(null);

  // Entrance: add .anim (waiting), then .in when the section scrolls into view
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const edu = ref.current.querySelector('.edu');
    edu.classList.add('anim');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      edu.classList.add('in');
      io.disconnect();
    }, { rootMargin: '0px 0px -18% 0px' });
    io.observe(edu);
    return () => {
      io.disconnect();
      edu.classList.remove('anim', 'in');
    };
  }, []);

  return (
    <section className="section" id="education" ref={ref}>
      <div className="wrap">
        <h2 className="title">Education and certifications</h2>
        <div className="edu">
          <div className="edu-card" style={{ background: 'var(--p1)' }}>
            <h3>B.Tech, Electronics and Communication Engineering</h3>
            <p className="sub">Annamacharya Institute of Technology and Science, Kadapa, Andhra Pradesh</p>
            <p className="sub">2021 – 2024</p>
            <span className="stat">CGPA 7.6 / 10</span>
          </div>
          <div className="edu-card" style={{ background: 'var(--p5)' }}>
            <h3>Certifications</h3>
            <ul className="certs">
              <li><b>TCS iON National Qualifier Test, Cognitive</b><span>Valid till 2027</span></li>
              <li><b>AWS Infrastructure and Cloud Provisioning</b><span>Certificate of completion</span></li>
              <li><b>Software Development Lifecycle</b><span>Accenture Forage virtual internship</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
