import { rankings, type Player } from "@/content/site";
import { Photo, cardWidths } from "./Photo";

export function PlayerView({ player, compact = false }: { player: Player; compact?: boolean }) {
  const portrait = player.photo;

  return (
    <article className={compact ? "profile profile-compact" : "profile"}>
      <figure className="profile-hero">
        <img
          className={portrait.endsWith(".png") ? "is-headshot" : undefined}
          src={portrait}
          alt={`${player.name}. ${player.photoCredit}.`}
        />
        {player.actionSet ? (
          <Photo
            className="profile-action"
            name={player.actionSet}
            alt={player.actionAlt ?? ""}
            sizes="(min-width: 900px) 34vw, 100vw"
            widths={cardWidths}
          />
        ) : null}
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
        <p>{player.profile}</p>
        <h3 className="eyebrow">3x3</h3>
        <ul className="achievements">
          {player.experience.map((item) => (
            <li key={item.line}>
              <span className="mark" aria-hidden="true">
                {item.mark}
              </span>
              <span>{item.line}</span>
            </li>
          ))}
        </ul>
        <p className="mono" style={{ fontSize: "0.75rem" }}>
          Australian men #{player.rankings.australianMen} of 4. FIBA men&apos;s list, updated {rankings.updated}.
        </p>
      </div>
    </article>
  );
}
