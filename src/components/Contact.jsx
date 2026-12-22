import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../constants';

const EMAIL = 'roopteja112@gmail.com';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');
  const mailRef = useRef(null);
  const buttonRef = useRef(null);
  const resetTimer = useRef(0);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const done = () => {
    setCopied(true);
    setMessage('Email copied to your clipboard.');
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => { setCopied(false); setMessage(''); }, 2500);
  };

  // Older method, for browsers or embedded views where the Clipboard API is blocked
  const legacyCopy = () => {
    const box = document.createElement('textarea');
    box.value = EMAIL;
    box.setAttribute('readonly', '');
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(box);
    box.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* blocked */ }
    box.remove();
    buttonRef.current.focus({ preventScroll: true });
    if (ok) return done();
    const range = document.createRange();
    range.selectNodeContents(mailRef.current);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    setMessage('Email selected. Press Ctrl+C to copy it.');
  };

  const copy = () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(EMAIL).then(done, legacyCopy);
    else legacyCopy();
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <h2 className="big">Have a project or role in mind?</h2>
        <div className="mail-row">
          <a className="mail" ref={mailRef} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button className="btn magnetic" type="button" ref={buttonRef} onClick={copy}>{copied ? 'Copied!' : 'Copy email'}</button>
        </div>
        <p className="copy-state" role="status" aria-live="polite">{message}</p>
        <div className="socials">
          <a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn <small>Roop Teja G</small></a>
          <a href={PROFILE.github} target="_blank" rel="noopener">GitHub <small>Roop Teja</small></a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
