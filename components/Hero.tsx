import { Film } from "./Film";
import { Wordmark } from "./Logo";

export function Hero() {
  return (
    <Film id="ah43XSb7Na0" poster="/video/hero-huddle.jpg" className="hero" labelledBy="hero-title" anchor="top">
      <Wordmark className="hero-lockup" />
      <p className="eyebrow">Coast to Court</p>
      <h1 className="display" id="hero-title">
        The four highest-ranked men in Australian 3x3.
      </h1>
      <p className="lede">Bronze in Wuhan. 19th seed. 6–1.</p>
      <p className="lede">Back us to play the Pro Circuit. World Tour and Challengers.</p>
      <p className="road-line">Now · The circuit · LA28 · Brisbane 2032</p>
      <div className="hero-actions">
        <a className="btn btn-ocean" href="#partner">
          Back the circuit
        </a>
        <a className="btn btn-line" href="#team">
          The four
        </a>
      </div>
    </Film>
  );
}
