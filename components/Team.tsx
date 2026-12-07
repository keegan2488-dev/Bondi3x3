"use client";

import { useState } from "react";
import { moments, photos, players } from "@/content/site";
import { Dialog } from "./Dialog";
import { PlayerView } from "./PlayerView";

export function Team() {
  const [slug, setSlug] = useState<string | null>(null);
  const openPlayer = players.find((player) => player.slug === slug) ?? null;

  return (
    <section className="section" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <p className="eyebrow">The four</p>
        <h2 className="display" id="team-title">
          Biwer. Mahoney. Phillips. Craig.
        </h2>
        <p className="lede">Australia&apos;s first four men. Updated 6 December 2026.</p>
        <figure className="team-shot">
          <img src={moments.team.src} alt={moments.team.alt} />
          <figcaption className="mono">{moments.team.caption}</figcaption>
        </figure>
        <div className="card-grid" style={{ marginTop: "1.6rem" }}>
          {players.map((player) => (
            <a
              key={player.slug}
              className="player-card"
              href={`/players/${player.slug}/`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setSlug(player.slug);
              }}
            >
              <div className="portrait has-photo">
                <img
                  className={player.slug === "griffin-biwer" ? "mug mug-full" : "mug"}
                  src={player.photo}
                  alt={`${player.name}. ${player.photoCredit}.`}
                />
                {player.actionPhoto ? (
                  <img className="action" src={player.actionPhoto} alt="" />
                ) : null}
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
        <div className="action-strip">
          {photos
            .filter((photo) => photo.src.startsWith("/media/action-"))
            .map((photo) => (
              <figure key={photo.src}>
                <img src={photo.src} alt={photo.alt} />
              </figure>
            ))}
        </div>
      </div>
      <Dialog open={openPlayer != null} title={openPlayer ? openPlayer.name : "Player"} onClose={() => setSlug(null)}>
        {openPlayer ? <PlayerView player={openPlayer} compact /> : null}
      </Dialog>
    </section>
  );
}
