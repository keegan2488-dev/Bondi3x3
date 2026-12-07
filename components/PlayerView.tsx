import type { Player } from "@/content/site";

export function PlayerView({ player, compact = false }: { player: Player; compact?: boolean }) {
  const portrait = player.actionPhoto ?? player.photo;

  return (
    <article className={compact ? "profile profile-compact" : "profile"}>
      <figure className="profile-hero">
        <img src={portrait} alt={player.actionAlt ?? `${player.name}. ${player.photoCredit}.`} />
      </figure>
      <div className="profile-copy">
        <p className="eyebrow">
          Australian men #{player.rankings.australianMen}
          <span className="mono"> · world #{player.rankings.mensWorld}</span>
        </p>
        <h2 className="display" style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
          {player.name}
        </h2>
        <p className="mono">
          #{player.number} · {player.role} · {player.hometown} · {player.heightCm} cm
        </p>
        <p className="lede">{player.style}</p>
        <h3 className="eyebrow">3x3</h3>
        <ul className="achievements">
          {player.timeline.map((item) => (
            <li key={`${item.year}-${item.event}`}>
              <span className="mono">{item.year}</span>
              <strong>{item.event}</strong>
              <span>{item.result.split(". ").slice(0, 2).join(". ")}</span>
            </li>
          ))}
        </ul>
        {!compact ? (
          <>
            {player.bio.slice(0, 2).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="mono" style={{ fontSize: "0.75rem" }}>
              {player.photoCredit} {player.actionNote}
            </p>
            <p>
              <a href={player.fibaUrl}>FIBA profile</a>
            </p>
          </>
        ) : null}
      </div>
    </article>
  );
}
