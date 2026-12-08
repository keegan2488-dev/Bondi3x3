import { growthStats, penang, rules } from "@/content/site";
import { bronzeWatch, jersey, underdog, viewership } from "@/content/pro";
import { Count } from "./Count";
import { Countdown } from "./Countdown";
import { Film } from "./Film";
import { Badge } from "./Logo";
import { PartnerForm } from "./PartnerForm";

const growthShown = growthStats.filter((stat) =>
  ["Aged 13–34", "Video views, 2025", "Broadcast territories", "Views at Paris 2024"].includes(stat.label),
);

export function What() {
  return (
    <section className="section" id="game" aria-labelledby="game-title">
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
    <Film id="uIjRsOMMUAA" poster="/video/uIjRsOMMUAA.jpg" labelledBy="growth-title" anchor="growth">
      <p className="eyebrow">The eyeballs</p>
      <h2 className="display" id="growth-title">
        A young sport, already loud.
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
      <div className="stat-grid">
        {viewership.map((item) => (
          <article key={item.label} className="glass money-chip">
            <p className="figure">{item.figure}</p>
            <p>{item.label}</p>
          </article>
        ))}
      </div>
    </Film>
  );
}

export function Jersey() {
  return (
    <section className="section" id="jersey" aria-labelledby="jersey-title">
      <div className="wrap">
        <p className="eyebrow">The mark</p>
        <h2 className="display" id="jersey-title">
          Your logo on the jersey.
        </h2>
        <p className="lede">{jersey.line}</p>
        <div className="money">
          {jersey.figures.map((item) => (
            <article key={item.label} className="glass money-chip">
              <p className="figure">{item.figure}</p>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
        <div className="split jersey-notes">
          <article className="glass">
            <h3>Where it sits</h3>
            <ul>
              {jersey.places.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
          </article>
          <article className="glass">
            <h3>What it reaches</h3>
            <p>{jersey.reach}</p>
          </article>
        </div>
        <p className="circuit-note">{jersey.caveat}</p>
      </div>
    </section>
  );
}

export function Achieved() {
  return (
    <Film id="7_h8azo3xJg" poster="/video/7_h8azo3xJg.jpg" labelledBy="achieved-title" anchor="achieved">
      <p className="eyebrow">Wuhan</p>
      <h2 className="display" id="achieved-title">
        19th seed. Bronze.
      </h2>
      <p className="lede">6–1. Serbia, 22–20, overtime.</p>
      <div className="serbia-row">
        <figure>
          <img
            src="/media/wuhan-serbia-tied.jpg"
            alt="Third-place game in Wuhan. Serbia 20, Australia 20, 14.1 seconds left. Biwer, jersey 3, is on the ball."
          />
        </figure>
        <figure>
          <img
            src="/media/wuhan-serbia-phillips.jpg"
            alt="Phillips, jersey 10, and Mahoney, jersey 7, defend Serbia 11 in the bronze medal game."
          />
        </figure>
      </div>
      <p className="lede">{underdog.proud}</p>
      <p className="lede">{underdog.line}</p>
      <div className="hero-actions">
        <a className="btn btn-ocean" href={bronzeWatch.url} target="_blank" rel="noreferrer">
          {bronzeWatch.label}
        </a>
        <a className="btn btn-line" href="#partner">
          Back the circuit
        </a>
      </div>
    </Film>
  );
}

export function Malaysia() {
  return (
    <Film id="Ucup_EP5ZBM" poster="/video/Ucup_EP5ZBM.jpg" labelledBy="malaysia-title" anchor="malaysia">
      <p className="eyebrow">Malaysia</p>
      <h2 className="display" id="malaysia-title">
        A door onto the circuit.
      </h2>
      <p className="lede">
        {penang.name}. {penang.datesLabel}. Twelve teams. Up to 11 Challenger or World Tour places.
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
          Back the circuit
        </a>
      </p>
    </Film>
  );
}

export function Partner() {
  return (
    <Film id="rsZ5DsYbrNc" poster="/video/rsZ5DsYbrNc.jpg" labelledBy="partner-title" anchor="partner">
      <div className="partner-copy">
        <Badge className="partner-mark" alt="PERTH SWELL" />
        <p className="eyebrow">The ask</p>
        <h2 className="display" id="partner-title">
          Back the Pro Circuit.
        </h2>
        <p className="lede">{underdog.ask}</p>
        <p className="lede">{underdog.move}</p>
      </div>
      <div className="glass form-panel">
        <PartnerForm />
      </div>
    </Film>
  );
}
