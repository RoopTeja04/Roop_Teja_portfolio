import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useLook from './effects/useLook';
import usePointerEffects from './effects/usePointerEffects';
import useScrollEffects from './effects/useScrollEffects';

const App = () => {
  const [look, toggleLook] = useLook();
  usePointerEffects();
  useScrollEffects();

  return (
    <>
      <div className="cursor-glow" id="glow" aria-hidden="true" />
      <Header onToggleLook={toggleLook} />
      <main id="top">
        <Hero look={look} />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
