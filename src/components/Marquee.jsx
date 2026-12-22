import { MARQUEE } from '../constants';

// The list is rendered twice so the slide animation loops without a gap.
const Marquee = () => (
  <div className="marquee" aria-label="Technologies I work with">
    <div className="track">
      {[false, true].map((copy) =>
        MARQUEE.map((word) => <span key={`${word}-${copy}`} aria-hidden={copy || undefined}>{word}</span>)
      )}
    </div>
  </div>
);

export default Marquee;
