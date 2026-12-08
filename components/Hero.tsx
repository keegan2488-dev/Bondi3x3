import { brand } from "@/content/site";
import { Film } from "./Film";
import { Wordmark } from "./Logo";

export function Hero() {
  return (
    <Film
      id="ah43XSb7Na0"
      poster="/video/ah43XSb7Na0.jpg"
      className="hero"
      labelledBy="hero-title"
      anchor="top"
      backdrop="arena"
    >
      <Wordmark className="hero-lockup" />
      <p className="eyebrow">{brand.lead}</p>
      <h1 className="display" id="hero-title">
        The four highest-ranked men in Australian 3x3.
      </h1>
      <p className="lede">Bronze in Wuhan. 19th seed. 6–1. Serbia, 22–20, overtime.</p>
      <p className="theme-line">{brand.theme}</p>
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
