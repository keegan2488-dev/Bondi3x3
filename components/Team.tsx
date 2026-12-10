"use client";

import { useState } from "react";
import { players } from "@/content/site";
import { Dialog } from "./Dialog";
import { Photo, wideWidths } from "./Photo";
import { PlayerView } from "./PlayerView";

export function Team() {
  const [slug, setSlug] = useState<string | null>(null);
  const openPlayer = players.find((player) => player.slug === slug) ?? null;

  return (
    <section className="section" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <p className="back-row">
          <a className="btn btn-line back-btn" href="/">
            <span aria-hidden="true">←</span> Back
          </a>
        </p>
        <p className="eyebrow">The four</p>
        <h2 className="display" id="team-title">
          Biwer. Mahoney. Phillips. Craig.
        </h2>
        <p className="lede">Australia&apos;s first four men. Updated 6 December 2026.</p>
        <figure className="team-shot team-celebration">
          <Photo
            name="celebration"
            alt="The team celebration in Wuhan. Devan Craig, jersey 1, is in the huddle. Photos: FIBA."
            sizes="(min-width: 900px) 1040px, 100vw"
            widths={wideWidths}
          />
          <figcaption className="mono">Photos: FIBA.</figcaption>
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
                <img className="mug" src={player.photo} alt={`${player.name}. ${player.photoCredit}.`} />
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
      </div>
      <Dialog open={openPlayer != null} title={openPlayer ? openPlayer.name : "Player"} onClose={() => setSlug(null)}>
        {openPlayer ? <PlayerView player={openPlayer} compact /> : null}
      </Dialog>
    </section>
  );
}
