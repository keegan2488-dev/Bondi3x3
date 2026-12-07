import { underdog } from "@/content/pro";
import { Film } from "./Film";

export function Hero() {
  return (
    <Film
      id="ah43XSb7Na0"
      poster="/video/hero-huddle.jpg"
      className="hero"
      labelledBy="hero-title"
      anchor="top"
    >
      <p className="eyebrow">Coast to Court</p>
      <h1 className="display" id="hero-title">
        The four highest-ranked men in Australian 3x3.
      </h1>
      <p className="lede hero-line">{underdog.line}</p>
      <p className="lede hero-line">{underdog.move}</p>
      <p className="road-line">Now · The circuit · LA28 · Brisbane 2032</p>
      <div className="hero-actions">
        <a className="btn btn-ocean" href="#partner">
          Partner with us
        </a>
        <a className="btn btn-line" href="#team">
          The four
        </a>
      </div>
    </Film>
  );
}
