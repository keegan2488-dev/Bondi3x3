import { growthStats, penang, rules } from "@/content/site";
import { bronzeWatch, underdog } from "@/content/pro";
import { Count } from "./Count";
import { Countdown } from "./Countdown";
import { Film } from "./Film";
import { PartnerForm } from "./PartnerForm";

const growthShown = growthStats.filter((stat) =>
  ["Aged 13–34", "Video views, 2025", "Broadcast territories", "Teams a side at LA 2028"].includes(stat.label),
);

export function What() {
  return (
    <section className="section" id="game" aria-labelledby="game-title">
      <figure className="bleed format-photo">
        <img
          src="/media/action-griffin-dunk.jpg"
          alt="Griffin Biwer, jersey 3, hangs on the rim after a dunk at the U23 World Cup in Wuhan."
        />
      </figure>
      <div className="wrap">
        <p className="eyebrow">The game</p>
        <h2 className="display" id="game-title">
          {rules.headline}
        </h2>
        <div className="rule-grid">
          {rules.points.map((point) => (
            <article key={point.figure} className="rule">
              <p className="figure">{point.figure}</p>
              <h3>{point.label}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Growth() {
  return (
    <Film id="uIjRsOMMUAA" poster="/video/uIjRsOMMUAA.jpg" className="section-film" labelledBy="growth-title" anchor="growth">
      <div className="wrap">
        <p className="eyebrow">Why 3x3</p>
        <h2 className="display" id="growth-title">
          A young sport, getting louder.
        </h2>
        <div className="stat-grid">
          {growthShown.map((stat) => (
            <article key={stat.label} className="stat glass">
              <p className="figure">
                <Count value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
              </p>
              <h3>{stat.label}</h3>
            </article>
          ))}
        </div>
      </div>
    </Film>
  );
}

export function Achieved() {
  return (
    <Film
      id="7_h8azo3xJg"
      poster="/video/7_h8azo3xJg.jpg"
      className="section-film"
      labelledBy="achieved-title"
      anchor="achieved"
    >
      <div className="wrap">
        <p className="eyebrow">Wuhan</p>
        <h2 className="display" id="achieved-title">
          19th seed. Bronze.
        </h2>
        <p className="lede">{underdog.line}</p>
        <div className="score-row">
          <article className="glass">
            <p className="figure">6–1</p>
            <p>The week</p>
          </article>
          <article className="glass">
            <p className="figure">22–20</p>
            <p>Serbia, overtime</p>
          </article>
        </div>
        <p className="lede ask-line">{underdog.move}</p>
        <div className="hero-actions">
          <a className="btn btn-ocean" href={bronzeWatch.url} target="_blank" rel="noreferrer">
            {bronzeWatch.label}
          </a>
          <a className="btn btn-line" href="#partner">
            Back the run
          </a>
        </div>
      </div>
    </Film>
  );
}

export function Malaysia() {
  return (
    <Film
      id="Ucup_EP5ZBM"
      poster="/video/Ucup_EP5ZBM.jpg"
      className="section-film"
      labelledBy="malaysia-title"
      anchor="malaysia"
    >
      <div className="wrap">
        <p className="eyebrow">Malaysia</p>
        <h2 className="display" id="malaysia-title">
          Help us get there.
        </h2>
        <p className="lede">
          {penang.name}. {penang.datesLabel}. Twelve teams. A door onto the circuit.
        </p>
        <Countdown iso={penang.countdownIso} />
        <div className="stat-grid">
          {penang.facts.map((fact) => (
            <article key={fact.label} className="glass money-chip">
              <p className="mono">{fact.label}</p>
              <p className="chip-value">{fact.value}</p>
            </article>
          ))}
        </div>
        <p className="hero-actions">
          <a className="btn btn-ocean" href="#partner">
            Help us get there
          </a>
        </p>
      </div>
    </Film>
  );
}

export function Partner() {
  return (
    <Film id="rsZ5DsYbrNc" poster="/video/rsZ5DsYbrNc.jpg" className="section-film" labelledBy="partner-title" anchor="partner">
      <div className="wrap partner-grid">
        <div>
          <p className="eyebrow">Partner</p>
          <h2 className="display" id="partner-title">
            Come in at the start.
          </h2>
          <p className="lede">{underdog.ask}</p>
          <p className="lede">
            LA 2028, then a home Games in Brisbane in 2032. We are hunting both. We cannot fund the circuit alone.
          </p>
        </div>
        <div className="glass form-panel">
          <PartnerForm />
        </div>
      </div>
    </Film>
  );
}
