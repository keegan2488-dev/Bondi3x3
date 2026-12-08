import { growthStats, penang, rules } from "@/content/site";
import { jersey, opportunity, viewership } from "@/content/pro";
import { Count } from "./Count";
import { Countdown } from "./Countdown";
import { Film } from "./Film";
import { Badge } from "./Logo";
import { PartnerForm } from "./PartnerForm";
import { Photo, wideWidths } from "./Photo";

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
        <figure className="jersey-photo">
          <Photo
            name="dunk"
            alt="Griffin Biwer, jersey 3, dunks at the FIBA 3x3 U23 World Cup in Wuhan. Photos: FIBA."
            sizes="(min-width: 900px) 72vw, 100vw"
            widths={wideWidths}
          />
        </figure>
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
          Ride with us
        </a>
      </p>
    </Film>
  );
}

export function Partner() {
  return (
    <Film id="rsZ5DsYbrNc" poster="/video/rsZ5DsYbrNc.jpg" labelledBy="partner-title" anchor="partner" backdrop="celebration">
      <div className="partner-copy">
        <Badge className="partner-mark" alt="PERTH SWELL" />
        <p className="eyebrow">Join the swell</p>
        <h2 className="display" id="partner-title">
          Ride with us.
        </h2>
        {opportunity.map((line) => (
          <p key={line} className="lede">
            {line}
          </p>
        ))}
      </div>
      <div className="glass form-panel">
        <PartnerForm />
      </div>
    </Film>
  );
}
