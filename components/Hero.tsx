import { players, rankings, worldCup } from "@/content/site";
import { Film } from "./Film";

export function Hero() {
  return (
    <Film id="ah43XSb7Na0" poster="/video/ah43XSb7Na0.jpg" className="hero" labelledBy="hero-title" anchor="top">
      <p className="eyebrow">Coast to Court</p>
      <h1 className="display" id="hero-title">
        The four highest-ranked men in Australian 3x3.
      </h1>
      <p className="lede">
        Griffin Biwer, Will Mahoney, Keegan Phillips, Devan Craig. Men&apos;s world{" "}
        {players.map((player) => player.rankings.mensWorld).join(", ")}. Updated {rankings.updated}.
      </p>
      <p className="lede">
        Then Wuhan. Australia entered the {worldCup.event} as the {worldCup.seed} and won bronze.
      </p>
      <div className="hero-actions">
        <a className="btn btn-ocean" href="#partner">
          Partner with us
        </a>
        <a className="btn btn-line" href="#team">
          Meet the four
        </a>
      </div>
    </Film>
  );
}
