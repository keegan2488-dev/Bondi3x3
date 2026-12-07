import {
  circuitNotes,
  growthStats,
  penang,
  moments,
  rankings,
  reservedCategories,
  roadmap,
  rules,
  singapore,
  sources,
  tiers,
  worldCup,
  players,
} from "@/content/site";
import { Clips } from "./Clips";
import { Count } from "./Count";
import { Countdown } from "./Countdown";
import { Gallery } from "./Gallery";
import { PartnerForm } from "./PartnerForm";

export function What() {
  return (
    <section className="section" id="game" aria-labelledby="game-title">
      <div className="wrap">
        <p className="eyebrow">What is 3x3</p>
        <h2 className="display" id="game-title">
          {rules.headline}
        </h2>
        <p className="lede">{rules.lede}</p>
        <div className="rule-grid" style={{ marginTop: "1.6rem" }}>
          {rules.points.map((point) => (
            <article key={point.figure} className="rule rise">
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
        <div className="stat-grid" style={{ marginTop: "2rem" }}>
          {growthStats.map((stat) => (
            <article key={stat.label} className="stat">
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
        <p className="mono" style={{ fontSize: "0.75rem", marginTop: "1rem" }}>
          {rules.citation}
        </p>
      </div>
    </section>
  );
}

export function Opportunity() {
  return (
    <section className="section" id="opportunity" aria-labelledby="opportunity-title" style={{ background: "white" }}>
      <div className="wrap">
        <p className="eyebrow">The opportunity</p>
        <h2 className="display" id="opportunity-title">
          Get in early.
        </h2>
        <p className="lede">
          This is not a logo on a board that already has twelve names. It is a seat next to four players at the start of the run. The prices are still open. The door is open.
        </p>
        <div className="plaque-wall" style={{ margin: "1.6rem 0" }}>
          {["01", "02", "03"].map((number) => (
            <div key={number} className="plaque on-navy">
              <span className="mono" style={{ color: "#7EC4D9" }}>
                {number}
              </span>
              <em>Your name</em>
              <span className="mono" style={{ fontSize: "0.72rem" }}>
                Founding wall
              </span>
            </div>
          ))}
        </div>
        <div className="tier-grid">
          {tiers.map((tier) => (
            <article key={tier.id} className="tier">
              <p className="eyebrow">{tier.eyebrow}</p>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em", fontSize: "2rem", margin: "0.2rem 0" }}>
                {tier.name}
              </h3>
              <p className="mono">{tier.price}</p>
              <p>{tier.summary}</p>
              <ul>
                {tier.benefits.map((benefit) => (
                  <li key={benefit}>{benefit.startsWith("[DATA") || benefit.startsWith("[PRICE") ? <span className="gap-note">{benefit}</span> : benefit}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="rule-grid" style={{ marginTop: "1.6rem" }}>
          {circuitNotes.map((note) => (
            <article key={note.title} className="rule">
              <h3 style={{ marginTop: 0 }}>{note.title}</h3>
              <p>{note.text}</p>
              <p className="mono" style={{ fontSize: "0.75rem" }}>
                {note.caveat} {note.source}
              </p>
            </article>
          ))}
        </div>
        <p className="mono" style={{ fontSize: "0.75rem" }}>
          {reservedCategories}
        </p>
        <p>
          <a className="btn btn-navy" href="#partner">
            Be part of the run
          </a>
        </p>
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
        <p>
          The first two frames are the crew: Phillips and Biwer after 21–18 against Poland, and Craig in the huddle. The bronze sits above. The studio lineup sits with the four. The rest of the roll is the team&apos;s own photography from the same trips, including the Australian women&apos;s U23 side. Captions say which is which.
        </p>
        <Gallery />
        <p className="gap-note">{worldCup.viewership}</p>
        <div style={{ marginTop: "2rem" }}>
          <Clips />
        </div>
        <p className="mono" style={{ fontSize: "0.75rem" }}>
          Match footage is embedded from the official FIBA3x3 YouTube channel and is not re-hosted. {worldCup.note}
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
          Help us get there.
        </h2>
        <p className="quote" style={{ color: "#F4F1EC" }}>
          Your brand on court in Malaysia.
        </p>
        <p className="lede" style={{ color: "#F4F1EC" }}>
          {penang.name}. {penang.datesLabel}. {penang.venue}. {penang.why}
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
            Get in early
          </a>
        </p>
      </div>
    </section>
  );
}

export function Roadmap() {
  return (
    <section className="section" id="roadmap" aria-labelledby="roadmap-title">
      <div className="wrap">
        <p className="eyebrow">The road</p>
        <h2 className="display" id="roadmap-title">
          Bondi, then the world.
        </h2>
        <ol className="timeline">
          {roadmap.map((step) => (
            <li key={step.when}>
              <span className="mono" style={{ fontSize: "0.75rem" }}>
                {step.when}
              </span>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Partner() {
  return (
    <section className="section" id="partner" aria-labelledby="partner-title" style={{ background: "white" }}>
      <div className="wrap" style={{ display: "grid", gap: "1.5rem" }}>
        <div>
          <p className="eyebrow">Partner with us</p>
          <h2 className="display" id="partner-title">
            Join the crew.
          </h2>
          <p className="lede">
            Tell us who you are and how you want in. Founding partner, official partner, supporter, or first through the door. A person reads it.
          </p>
        </div>
        <PartnerForm />
      </div>
    </section>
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
