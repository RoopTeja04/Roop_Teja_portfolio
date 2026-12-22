import { useEffect } from 'react';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Scroll-linked effects: progress bar, active nav link, word reveal, filling timeline and parallax.
// Runs after every section has mounted, and reads their DOM directly to avoid re-rendering on scroll.
export default function useScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = Array.from(document.querySelectorAll("#reveal .w"));
    const revealEl = document.getElementById("reveal");
    let frame = 0;
    var timeline = document.getElementById("timeline");
    var jobs = Array.prototype.slice.call(timeline.querySelectorAll(".job"));
    var progress = document.getElementById("progress");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll("#nav a"));
    var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var ticking = false;
    var heroEl = document.getElementById("hero");
    var glEl = document.getElementById("gl");
    var nameLines = document.querySelectorAll("#name .line");
    var nowEl = heroEl.querySelector(".now");
    var footEl = heroEl.querySelector(".hero-foot");
    var pcards = Array.prototype.slice.call(document.querySelectorAll(".pcard"));
    var minis = Array.prototype.slice.call(document.querySelectorAll(".mini"));
    var moreGridEl = document.getElementById("moreGrid");
    var stackMode = window.matchMedia("(min-width: 900px) and (min-height: 600px)");

    // Parallax: background layers trail the scroll, foreground layers lead it.
    function parallax(vh) {
      if (reduce) return;
      var y = window.scrollY;
      if (y < heroEl.offsetHeight * 1.2) {
        glEl.style.translate = "0 " + (y * 0.25).toFixed(1) + "px";
        // Text layers only ever drift down, and the lower a layer sits the faster it drifts, so the gaps between them grow and nothing can overlap. Each shift is capped.
        if (nameLines[0]) nameLines[0].style.translate = "0 " + Math.min(y * 0.06, 50).toFixed(1) + "px";
        if (nameLines[1]) nameLines[1].style.translate = "0 " + Math.min(y * 0.10, 80).toFixed(1) + "px";
        nowEl.style.translate = "0 " + Math.min(y * 0.02, 20).toFixed(1) + "px";
        footEl.style.translate = "0 " + Math.min(y * 0.14, 110).toFixed(1) + "px";
        // The scroll cue sits right under the foot, so it has to drift by the same amount or the text slides over it.
        heroEl.querySelector(".scroll-cue").style.translate = footEl.style.translate;
        // Its job is done once scrolling starts, so it fades away before it can reach the clipped edge of the hero.
        var cue = heroEl.querySelector(".scroll-cue");
        cue.style.opacity = clamp(1 - y / 240, 0, 1).toFixed(2);
        cue.style.visibility = y >= 240 ? "hidden" : "";
      }
      pcards.forEach(function (card, idx) {
        var r = card.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        // p: how far the card is from the middle of the screen. u: how far the next card has slid up over this one (cards stack, so p stops changing once stuck).
        var p = clamp((r.top + r.height / 2 - vh / 2) / vh, -1.5, 1.5);
        var next = pcards[idx + 1];
        var u = next ? clamp(1 - next.getBoundingClientRect().top / (vh * 0.9), 0, 1) : 0;
        card.querySelector(".pinfo").style.translate = "0 " + (p * 40 + u * 34).toFixed(1) + "px";
        // The preview may only drift within its own card, otherwise it sticks out above or below and overlaps the neighbouring card.
        var win = card.querySelector(".browser");
        var up = Math.max(win.offsetTop - 12, 0), down = Math.max(card.clientHeight - win.offsetTop - win.offsetHeight - 12, 0);
        if (!stackMode.matches) up = Math.min(up, 12);
        win.style.translate = "0 " + clamp(-p * 90 - u * 70, -up, down).toFixed(1) + "px";
        card.querySelectorAll("[data-depth]").forEach(function (el) {
          var d = parseFloat(el.getAttribute("data-depth"));
          el.style.translate = "0 " + (-p * d * 1.6 - u * d * 2).toFixed(1) + "px";
        });
        // Fade a card's contents as the next one covers it, so only a clean colored edge shows behind the stack.
        var seen = stackMode.matches && next ? clamp((next.getBoundingClientRect().top - r.top - 40) / 160, 0, 1) : 1;
        win.style.opacity = card.querySelector(".pinfo").style.opacity = seen.toFixed(2);
        if (stackMode.matches) {
          card.style.transformOrigin = "50% 0";
          card.style.scale = (1 - u * 0.07).toFixed(4);
        } else { card.style.scale = ""; }
      });
      // More builds: the four cards start piled as one card in the middle of the grid and fan out into their places as you scroll down.
      var gr = moreGridEl.getBoundingClientRect();
      if (gr.bottom > -300 && gr.top < vh + 600) {
        // Spreading starts as the grid enters from below and is finished by mid-screen, so the whole row can be seen laid out.
        var t = clamp((vh - gr.top) / (vh * 0.45), 0, 1);
        var k = Math.pow(1 - t, 3);
        var gcx = moreGridEl.offsetLeft + moreGridEl.offsetWidth / 2;
        var gcy = moreGridEl.offsetTop + moreGridEl.offsetHeight / 2;
        minis.forEach(function (m, i) {
          var spread = i - (minis.length - 1) / 2;
          var dx = gcx - (m.offsetLeft + m.offsetWidth / 2);
          var dy = gcy - (m.offsetTop + m.offsetHeight / 2);
          m.style.translate = (dx * k + spread * 14 * k).toFixed(1) + "px " + (dy * k + Math.abs(spread) * 6 * k).toFixed(1) + "px";
          m.style.rotate = (spread * 5 * k).toFixed(2) + "deg";
          m.style.scale = (1 - 0.1 * k).toFixed(4);
          m.style.zIndex = t < 0.995 ? String(minis.length - i) : "";
        });
      }
    }

    function update() {
      ticking = false;
      var vh = window.innerHeight;
      var max = document.documentElement.scrollHeight - vh;
      progress.style.setProperty("--p", max > 0 ? clamp(window.scrollY / max, 0, 1).toFixed(4) : 0);

      var cur = 0;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= vh * 0.35) cur = i; });
      var atTop = window.scrollY < 200;
      navLinks.forEach(function (a, i) { a.classList.toggle("on", !atTop && i === cur); });

      var rr = revealEl.getBoundingClientRect();
      var p = clamp((vh * 0.82 - rr.top) / (vh * 0.55 + rr.height * 0.4), 0, 1);
      var lit = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle("on", i < lit); });

      var tr = timeline.getBoundingClientRect();
      var f = clamp((vh * 0.6 - tr.top) / tr.height, 0, 1);
      timeline.style.setProperty("--fill", f.toFixed(4));
      jobs.forEach(function (j) { j.classList.toggle("on", j.getBoundingClientRect().top < vh * 0.62); });
      parallax(vh);
    }
    function onScroll() { if (!ticking) { ticking = true; frame = requestAnimationFrame(update); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    // The sections render after the browser's own jump to a #link, so repeat it once.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
}
