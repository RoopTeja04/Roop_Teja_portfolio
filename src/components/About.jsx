import { Fragment } from 'react';
import { WHAT } from '../constants';

const INTRO = "I'm a full stack developer building web applications with React.js, Node.js, Express.js, MongoDB and WordPress. I translate client requirements into application features, build RESTful APIs, and secure them with authentication and role-based authorization.";

const About = () => (
  <section className="section" id="about">
    <div className="wrap about">
      <div className="sticky"><h2 className="title">Overview</h2></div>
      <div>
        <p className="reveal" id="reveal">
          {INTRO.split(' ').map((word, i) => (
            <Fragment key={i}>{i > 0 && ' '}<span className="w">{word}</span></Fragment>
          ))}
        </p>
        <p className="about-more">I&apos;ve also worked on a RAG based AI application and an n8n workflow automation app, and I&apos;m comfortable with CI/CD workflows in GitHub Actions and cloud infrastructure fundamentals on AWS.</p>
        <ul className="roles">
          {WHAT.map((w) => (
            <li key={w.t} style={{ '--rc': `var(${w.c})` }}><strong>{w.t}</strong><span>{w.d}</span></li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
