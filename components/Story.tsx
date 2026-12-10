import { growthStats, penang, worldCup } from "@/content/site";
import { bronzeWatch, jersey, opportunity, viewership } from "@/content/pro";
import { Countdown } from "./Countdown";
import { Kit } from "./Kit";
import { Count } from "./Count";
import { Film } from "./Film";
import { Badge } from "./Logo";
import { PartnerForm } from "./PartnerForm";
import { Photo, wideWidths } from "./Photo";

const growthShown = growthStats.filter((stat) =>
  ["Aged 13-34", "Video views, 2025", "Broadcast territories", "Views at Paris 2024"].includes(stat.label),
);

export function Growth() {
  return (
    <Film id="uIjRsOMMUAA" poster="/video/uIjRsOMMUAA.jpg" labelledBy="growth-title" anchor="growth">
      <p className="eyebrow">The eyeballs</p>
      <h2 className="display" id="growth-title">
        A rapidly growing sport, already loud.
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
        <div className="jersey-notes">
          <article className="glass kit-panel">
            <h3>Where it sits</h3>
            <Kit />
          </article>
        </div>
        <div className="value-block">
          <h3>{jersey.valueTitle}</h3>
          <p className="lede">{jersey.valueIntro}</p>
          <div className="money">
            {jersey.figures.map((item) => (
              <article key={item.label} className="glass money-chip">
                <p className="figure">{item.figure}</p>
                <p>{item.label}</p>
                <p className="mono money-eur">{item.eur}</p>
              </article>
            ))}
          </div>
          <p className="study-note">{jersey.source}</p>
        </div>
      </div>
    </section>
  );
}

export function Malaysia() {
  return (
    <Film id="Ucup_EP5ZBM" poster="/video/Ucup_EP5ZBM.jpg" labelledBy="malaysia-title" anchor="malaysia">
      <p className="first-up">
        <span className="first-up-tag">First up</span>
        <span className="first-up-where">Penang, Malaysia · Feb 2027</span>
      </p>
      <h2 className="display first-up-title" id="malaysia-title">
        A door onto the circuit.
      </h2>
      <p className="lede">
        {penang.name}. {penang.datesLabel}. Twelve teams, and up to 11 FIBA Challenger or World Tour places, funded by FIBA.
      </p>
      <p className="lede">
        Get us to Malaysia. Do well there and that week can put us on the World Tour, where the valuations and the sponsorships are far bigger down the track.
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

export function Wuhan() {
  return (
    <Film id="7_h8azo3xJg" poster="/video/7_h8azo3xJg.jpg" labelledBy="wuhan-title" anchor="wuhan">
      <p className="eyebrow">Wuhan</p>
      <h2 className="display" id="wuhan-title">
        19th seed. Bronze.
      </h2>
      <p className="lede">
        {worldCup.event}, {worldCup.dates}. Australia went in as the {worldCup.seed} and finished {worldCup.record}, third behind Lithuania and Latvia.
      </p>
      <div className="serbia-row">
        <figure>
          <Photo
            name="layup"
            alt="Will Mahoney, jersey 7, finishes in the bronze medal game. Serbia 17, Australia 18, 1:37. Photos: FIBA."
            sizes="(min-width: 900px) 36vw, 100vw"
            widths={wideWidths}
          />
        </figure>
        <figure>
          <Photo
            name="drive"
            alt="Australia on the drive against Serbia 11 in the bronze medal game in Wuhan. Photos: FIBA."
            sizes="(min-width: 900px) 36vw, 100vw"
            widths={wideWidths}
          />
        </figure>
      </div>
      <p className="mono photo-credit">Photos: FIBA.</p>
      <ol className="wuhan-path">
        {worldCup.path.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="hero-actions">
        <a className="btn btn-ocean" href={bronzeWatch.url} target="_blank" rel="noreferrer">
          {bronzeWatch.label}
        </a>
        <a className="btn btn-line" href="/#partner">
          Ride with us
        </a>
      </div>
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
