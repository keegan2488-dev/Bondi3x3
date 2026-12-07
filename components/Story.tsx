import {
  growthStats,
  penang,
  moments,
  rankings,
  rules,
  singapore,
  socialProof,
  sources,
  worldCup,
  players,
} from "@/content/site";
import { Count } from "./Count";
import { Countdown } from "./Countdown";
import { Film } from "./Film";
import { Gallery } from "./Gallery";
import { PartnerForm } from "./PartnerForm";

export function What() {
  return (
    <section className="section" id="game" aria-labelledby="game-title">
      <figure className="bleed format-photo">
        <img src="/media/action-griffin-dunk.jpg" alt="Griffin Biwer, jersey 3, hangs on the rim after a dunk at the U23 World Cup in Wuhan." />
      </figure>
      <div className="wrap">
        <p className="eyebrow">What is 3x3</p>
        <h2 className="display" id="game-title">
          {rules.headline}
        </h2>
        <p className="lede">{rules.lede}</p>
        <div className="rule-grid" style={{ marginTop: "2.4rem" }}>
          {rules.points.map((point) => (
            <article key={point.figure} className="rule">
              <p className="figure">{point.figure}</p>
              <h3 style={{ margin: "0.4rem 0 0.2rem" }}>{point.label}</h3>
              <p style={{ margin: 0 }}>{point.detail}</p>
            </article>
          ))}
        </div>
        <p className="quote" style={{ marginTop: "2rem" }}>
          {rules.quote}
        </p>
        <div className="rule-grid" style={{ marginTop: "1.6rem" }}>
          {rules.differences.map((item) => (
            <article key={item.title}>
              <h3 style={{ marginBottom: "0.3rem" }}>{item.title}</h3>
              <p style={{ margin: 0 }}>{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mono" style={{ fontSize: "0.75rem", marginTop: "2rem" }}>
          {rules.citation}
        </p>
      </div>
    </section>
  );
}

export function Growth() {
  return (
    <Film id="uIjRsOMMUAA" poster="/video/uIjRsOMMUAA.jpg" className="section-film" labelledBy="growth-title">
      <div className="wrap">
        <p className="eyebrow">The audience</p>
        <h2 className="display" id="growth-title">
          A young sport, getting louder.
        </h2>
        <p className="lede">
          Ten-minute games, a city court, and a feed that already belongs to people under 35. The numbers below are FIBA&apos;s, not ours.
        </p>
        <div className="stat-grid" style={{ marginTop: "2.2rem" }}>
          {growthStats.map((stat) => (
            <article key={stat.label} className="stat on-dark">
              <p className="figure">
                <Count value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
              </p>
              <h3 style={{ margin: "0.35rem 0" }}>{stat.label}</h3>
              <p style={{ margin: 0 }}>{stat.detail}</p>
              <p className="mono" style={{ fontSize: "0.72rem" }}>
                <a href={stat.url}>{stat.source}</a>
              </p>
            </article>
          ))}
        </div>
        <p className="lede" style={{ marginTop: "2rem" }}>
          LA 2028 is on the Olympic programme, with a bigger field. Brisbane 2032 is a home Games. We are building toward both from here, not claiming a place we have not earned.
        </p>
      </div>
    </Film>
  );
}

export function Proof() {
  return (
    <section className="section" id="proof" aria-labelledby="proof-title">
      <div className="wrap">
        <p className="eyebrow">Already on the big feed</p>
        <h2 className="display" id="proof-title">
          {socialProof.headline}
        </h2>
        <p className="lede">{socialProof.lede}</p>
        <ul className="proof-list">
          {socialProof.channels.map((channel) => (
            <li key={channel.name}>
              <a href={channel.url}>
                {channel.name} {channel.handle}
              </a>
              <strong>{channel.count}</strong>
              <span className="mono">{channel.note}</span>
            </li>
          ))}
        </ul>
        <p className="gap-note">{socialProof.gap}</p>
      </div>
    </section>
  );
}

export function Rankings() {
  return (
    <section className="section on-navy" id="rankings" aria-labelledby="rankings-title" style={{ background: "#0A2E4D", color: "#F4F1EC" }}>
      <div className="wrap">
        <p className="eyebrow">Rankings</p>
        <h2 className="display" id="rankings-title">
          The top four Australian men.
        </h2>
        <p className="lede" style={{ color: "#F4F1EC" }}>
          Men&apos;s list only. Combined, all-gender ranks are a different table and are not used here. Updated {rankings.updated}.
        </p>
        <ol className="board">
          {players.map((player) => (
            <li key={player.slug}>
              <span className="rank-no">{player.rankings.australianMen}</span>
              <a href={`/players/${player.slug}/`}>{player.name}</a>
              <span className="mono">World {player.rankings.mensWorld}</span>
              <span className="mono">{player.rankings.points.toLocaleString("en-AU")} pts</span>
            </li>
          ))}
        </ol>
        <p className="mono" style={{ marginTop: "1rem" }}>
          Combined points {rankings.combinedPoints.toLocaleString("en-AU")}. {rankings.combinedNote}
        </p>
        <p className="gap-note">{rankings.federation.note}</p>
        <p className="mono" style={{ fontSize: "0.75rem" }}>
          <a href={rankings.sourceUrl}>{rankings.sourceLabel}</a>. {rankings.updatedDetail} {rankings.australianOrder}
        </p>
      </div>
    </section>
  );
}

export function Achieved() {
  return (
    <section className="section" id="achieved" aria-labelledby="achieved-title">
      <figure className="bleed">
        <img src={moments.bronze.src} alt={moments.bronze.alt} />
      </figure>
      <div className="wrap">
        <p className="eyebrow" style={{ marginTop: "1.4rem" }}>
          What we&apos;ve done
        </p>
        <h2 className="display" id="achieved-title">
          19th seed. Bronze.
        </h2>
        <p className="lede">
          {worldCup.event}, {worldCup.place}, {worldCup.dates}. They walked in as the {worldCup.seed} and walked out with bronze. {worldCup.record}. The place felt it.
        </p>
        <div className="rule-grid" style={{ marginTop: "1.2rem" }}>
          <article className="rule">
            <p className="figure">6–1</p>
            <p>{worldCup.path.slice(0, 3).join(". ")}.</p>
          </article>
          <article className="rule">
            <p className="figure">22–20</p>
            <p>Serbia, overtime, 19 September 2026. {worldCup.standings}</p>
          </article>
        </div>
        <h3 className="eyebrow" style={{ marginTop: "2rem" }}>
          Singapore, before that
        </h3>
        <p>
          {singapore.event}, {singapore.place}, {singapore.dates}. {singapore.line}. Stops {singapore.stops.join(" · ")}. {singapore.detail}
        </p>
        <h3 className="eyebrow" style={{ marginTop: "2rem" }}>
          With the group
        </h3>
        <p>Phillips and Biwer after 21–18 against Poland. Craig in the huddle. The four, names on the singlets.</p>
        <Gallery />
        <p className="mono" style={{ fontSize: "0.75rem" }}>
          {worldCup.seedSource} {worldCup.note}
        </p>
      </div>
    </section>
  );
}

export function Malaysia() {
  return (
    <section className="section on-navy" id="malaysia" aria-labelledby="malaysia-title" style={{ background: "#0A2E4D", color: "#F4F1EC" }}>
      <div className="wrap">
        <p className="eyebrow">Chasing Malaysia</p>
        <h2 className="display" id="malaysia-title">
          Help us get to Malaysia.
        </h2>
        <p className="lede" style={{ color: "#F4F1EC" }}>
          {penang.name}, {penang.datesLabel}, {penang.venue}. Twelve teams, a CHF 100,000 prize pool, and up to 11 Challenger or World Tour places. The entry is USD 20,000. That week is how this group gets onto the circuit we cannot fund privately.
        </p>
        <Countdown iso={penang.countdownIso} />
        <p className="mono" style={{ color: "#7EC4D9", fontSize: "0.75rem" }}>
          {penang.countdownNote}
        </p>
        <div className="stat-grid">
          {penang.facts.map((fact) => (
            <article key={fact.label}>
              <p className="mono" style={{ color: "#7EC4D9", marginBottom: 0 }}>
                {fact.label}
              </p>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase", fontSize: "1.5rem", margin: "0.2rem 0 0" }}>
                {fact.value}
              </p>
            </article>
          ))}
        </div>
        <p>{penang.entryNote}</p>
        <p className="gap-note">{penang.broadcast}</p>
        <p className="gap-note">{penang.confirmation}</p>
        <p className="mono" style={{ fontSize: "0.75rem" }}>
          {penang.dateSource} {penang.venueSource}
        </p>
        <p>
          <a className="btn btn-ocean" href="#partner">
          Help us get there
        </a>
        </p>
      </div>
    </section>
  );
}

export function Partner() {
  return (
    <Film id="rsZ5DsYbrNc" poster="/video/rsZ5DsYbrNc.jpg" className="section-film" labelledBy="partner-title" anchor="partner">
      <div className="wrap partner-grid">
        <div>
          <p className="eyebrow">Partner with us</p>
          <h2 className="display" id="partner-title">
            Come in at the start.
          </h2>
          <p className="lede">
            We are looking for partners so we can play more games on the FIBA circuit. The Olympic hunt is LA 2028, then a home Games in Brisbane in 2032. We do not have the funding to do that privately.
          </p>
          <p>
            This is a chance to partner at ground level with a fast, young sport that will be louder by the time Brisbane arrives. We want to be in prime position when it does. There is real value in being in the crew now, while it is still this small.
          </p>
          <p>One conversation. A person reads it.</p>
        </div>
        <PartnerForm />
      </div>
    </Film>
  );
}

export function Sources() {
  return (
    <section className="section" aria-labelledby="sources-title">
      <div className="wrap">
        <h2 className="eyebrow" id="sources-title">
          Sources
        </h2>
        <ul>
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.title}</a> — {source.usedFor}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
