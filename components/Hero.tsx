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
      <p className="eyebrow eyebrow-plain">{brand.lead}</p>
      <h1 className="display" id="hero-title">
        Meet Australia&apos;s newest pro 3x3 team.
      </h1>
      <p className="lede">Globally tested, ready to build.</p>
      <div className="hero-actions">
        <a className="btn btn-ocean" href="#partner">
          Ride with us
        </a>
        <a className="btn btn-line" href="/roster/">
          Our story
        </a>
        <a className="btn btn-line" href="/3x3/">
          3x3 explained
        </a>
      </div>
    </Film>
  );
}
