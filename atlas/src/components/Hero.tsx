import { useEffect, useState } from "react";
import { Terrain } from "@lucasmarkes/hairline/react";

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const [introKey, setIntroKey] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState("height 0.0");

  useEffect(() => {
    setPlaying(true);
    const timer = window.setTimeout(() => setPlaying(false), 6200);
    return () => window.clearTimeout(timer);
  }, [introKey]);

  const replay = () => setIntroKey((value) => value + 1);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy" key={introKey}>
        <p className="eyebrow">
          <span className="signal-dot" />
          Kolkata, India · 2026
        </p>
        <h1 id="hero-title" className="hero-title">
          <span className="hero-title-line">Soumya</span>
          <span className="hero-title-line hero-title-line--offset">Debnath</span>
        </h1>
        <p className="hero-lede">I build the trust layer for AI products.</p>
        <p className="hero-sub">
          Routing, evals, audit trails, and interfaces that show their work. Five years of shipping
          systems people can inspect, not just demo.
        </p>
        <div className="hero-meta">
          <span>5+ years</span>
          <span>CTrackAI 4.9★</span>
          <span>Preeo</span>
          <span>No degree · documented route</span>
        </div>
        <div className="hero-actions">
          <button type="button" className="button button--primary" onClick={onExplore}>
            Explore the atlas
            <Arrow />
          </button>
          <a className="button button--quiet" href="https://github.com/itsoumya-d" target="_blank" rel="noreferrer">
            GitHub
            <Arrow />
          </a>
          <button type="button" className="button button--text" onClick={replay}>
            Replay motion
          </button>
        </div>
        <p className="hero-relocation">
          Open to visa-sponsored relocation: <b>NL</b> · <b>DE</b> · <b>NZ</b> · <b>UK</b> · <b>AU</b>
        </p>
      </div>

      <div className="hero-figure">
        <div className="hero-figure-top">
          <span>FIG. 00 / TERRAIN</span>
          <span className="hero-figure-live">LIVE</span>
        </div>
        <div className="hero-figure-stage">
          <Terrain
            theme="dark"
            intensity={0.82}
            play={playing}
            label="An interactive field of eighty-one pillars that rise around the pointer."
            onRead={setCaption}
          />
          <div className="hero-figure-hint">
            <span>Move your cursor</span>
            <span className="hero-figure-hint-line" />
          </div>
        </div>
        <div className="hero-figure-bottom">
          <span>81 pillars</span>
          <span>{caption}</span>
          <span>01 system</span>
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
