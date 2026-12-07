import { clipsFor, type Player } from "@/content/site";
import { youtubeEmbed } from "@/content/site";

export function PlayerView({ player, compact = false }: { player: Player; compact?: boolean }) {
  const films = clipsFor(player.slug);
  const published = player.withheld.filter((item) => item.publish);

  return (
    <article>
      <p className="eyebrow">
        Australian men #{player.rankings.australianMen}
        <span className="mono"> · world #{player.rankings.mensWorld}</span>
      </p>
      <h2 className="display" style={{ fontSize: "clamp(2.4rem, 6vw, 4.4rem)" }}>
        {player.name}
      </h2>
      <p className="mono" style={{ marginTop: "0.6rem" }}>
        #{player.number} · {player.heightCm} cm · {player.hometown} · {player.role}
      </p>
      <p style={{ maxWidth: "40rem" }}>{player.summary}</p>
      {player.actionPhoto ? (
        <figure style={{ margin: "1rem 0" }}>
          <img src={player.actionPhoto} alt={player.actionAlt ?? ""} style={{ width: "100%", maxHeight: "520px", objectFit: "cover" }} />
          <figcaption className="mono" style={{ fontSize: "0.75rem" }}>
            {player.actionNote}
          </figcaption>
        </figure>
      ) : (
        <p className="gap-note">{player.actionNote}</p>
      )}
      <div className="portrait has-photo" style={{ maxWidth: compact ? "180px" : "220px", margin: "1rem 0" }}>
        <img className="mug" src={player.photo} alt={`${player.name}, FIBA 3x3 profile photo.`} />
      </div>
      <p className="mono" style={{ fontSize: "0.75rem" }}>
        {player.photoCredit}. Jersey {player.number} is the Wuhan number.
      </p>
      <p style={{ maxWidth: "40rem" }}>{player.style}</p>
      {player.bio.map((paragraph) => (
        <p key={paragraph} style={{ maxWidth: "40rem" }}>
          {paragraph}
        </p>
      ))}
      {!compact ? (
        <dl className="stat-grid">
          {player.facts.map((fact) => (
            <div key={fact.label} className="stat">
              <dt className="mono" style={{ fontSize: "0.75rem" }}>
                {fact.label}
              </dt>
              <dd style={{ margin: "0.25rem 0 0" }}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <h3 className="eyebrow" style={{ marginTop: "1.4rem" }}>
        Wuhan, seven games
      </h3>
      <dl className="stat-grid">
        {player.worldCup.map((stat) => (
          <div key={stat.label} className="stat">
            <dt className="mono" style={{ fontSize: "0.75rem" }}>
              {stat.label}
            </dt>
            <dd className="figure" style={{ fontSize: "1.8rem" }}>
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      {!compact ? (
        <>
          <h3 className="eyebrow" style={{ marginTop: "1.8rem" }}>
            The run
          </h3>
          <ol className="timeline">
            {player.timeline.map((item) => (
              <li key={`${item.year}-${item.event}`}>
                <span className="mono" style={{ fontSize: "0.75rem" }}>
                  {item.year} · {item.location}
                </span>
                <strong>{item.event}</strong>
                <span>{item.result}</span>
              </li>
            ))}
          </ol>
          {films.length > 0 ? (
            <>
              <h3 className="eyebrow" style={{ marginTop: "1.6rem" }}>
                Official FIBA film
              </h3>
              <div className="film-row">
                {films
                  .filter((film) => film.vertical)
                  .map((film) => (
                    <figure key={film.id} className="film" style={{ background: "transparent" }}>
                      <div className="film-frame">
                        <iframe
                          src={youtubeEmbed(film.id)}
                          title={film.title}
                          loading="lazy"
                          allow="encrypted-media; picture-in-picture"
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      </div>
                      <figcaption className="mono" style={{ fontSize: "0.72rem", marginTop: "0.35rem" }}>
                        {film.title}
                      </figcaption>
                    </figure>
                  ))}
              </div>
              {films
                .filter((film) => !film.vertical)
                .map((film) => (
                  <figure key={film.id} style={{ maxWidth: "720px", marginTop: "0.8rem" }}>
                    <div className="film-frame wide">
                      <iframe
                        src={youtubeEmbed(film.id, { start: film.start, end: film.end })}
                        title={film.title}
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                    <figcaption className="mono" style={{ fontSize: "0.72rem" }}>
                      {film.title}
                    </figcaption>
                  </figure>
                ))}
            </>
          ) : (
            <p className="gap-note">[DATA NEEDED: an official FIBA3x3 clip titled for {player.name}]</p>
          )}
          {published.map((item) => (
            <p key={item.id}>{item.claim}</p>
          ))}
          <p>
            <a href={player.fibaUrl}>FIBA 3x3 profile</a>
            {player.instagram ? (
              <>
                {" · "}
                <a href={player.instagram}>Instagram</a>
              </>
            ) : null}
          </p>
          <p className="mono" style={{ fontSize: "0.75rem" }}>
            {player.numberNote} {player.roleNote} {player.ageNote} Age on the FIBA profile: {player.ageListed}.{" "}
            {player.instagram ? player.instagramNote : player.instagramNote}
          </p>
        </>
      ) : (
        <p>
          <a href={`/players/${player.slug}/`}>Full profile</a>
          {" · "}
          <a href={player.fibaUrl}>FIBA profile</a>
        </p>
      )}
    </article>
  );
}
