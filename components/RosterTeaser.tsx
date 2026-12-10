import { moments, players } from "@/content/site";

/** Home page: the four at a glance, linking to the full story on /roster/. */
export function RosterTeaser() {
  return (
    <section className="section" id="team" aria-labelledby="teaser-title">
      <div className="wrap">
        <p className="eyebrow">The four</p>
        <h2 className="display" id="teaser-title">
          Biwer. Mahoney. Phillips. Craig.
        </h2>
        <p className="lede lede-one-line">
          Australia&apos;s four highest-ranked men, and bronze medallists at the 2026 FIBA 3x3 U23 World Cup in Wuhan.
        </p>
        <figure className="team-shot team-lineup">
          <img src={moments.team.src} alt={moments.team.alt} />
        </figure>
        <div className="card-grid teaser-cards">
          {players.map((player) => (
            <a key={player.slug} className="player-card" href="/roster/">
              <div className="portrait has-photo teaser-photo">
                <img src={player.photo} alt={`${player.name}. ${player.photoCredit}.`} />
              </div>
              <h3 className="card-name">{player.name}</h3>
              <p className="mono card-meta">
                #{player.number} · {player.hometown}
              </p>
              <p className="mono card-meta">
                Aus #{player.rankings.australianMen} · world #{player.rankings.mensWorld}
              </p>
            </a>
          ))}
        </div>
        <a className="story-cta" href="/roster/">
          <span className="story-cta-kicker">Wuhan 2026 · 19th seed to bronze</span>
          <span className="story-cta-title">Read our bronze medal story</span>
          <span className="story-cta-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
