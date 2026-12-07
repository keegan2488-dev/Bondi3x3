"use client";

import { useState } from "react";
import { moments, players } from "@/content/site";
import { Dialog } from "./Dialog";
import { PlayerView } from "./PlayerView";

export function Team() {
  const [slug, setSlug] = useState<string | null>(null);
  const openPlayer = players.find((player) => player.slug === slug) ?? null;

  return (
    <section className="section" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <p className="eyebrow">The crew</p>
        <h2 className="display" id="team-title">
          Four mates. The top four.
        </h2>
        <p className="lede">
          Griffin Biwer, Will Mahoney, Keegan Phillips, Devan Craig. Australia&apos;s first four men on the FIBA list, updated 6 December 2026. This is who you stand with.
        </p>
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
                <img className="mug" src={player.photo} alt={`${player.name}. ${player.photoCredit}.`} />
                {player.actionPhoto ? (
                  <img className="action" src={player.actionPhoto} alt="" />
                ) : null}
              </div>
              <p className="mono" style={{ margin: 0, fontSize: "0.75rem" }}>
                Aus #{player.rankings.australianMen} · world #{player.rankings.mensWorld}
              </p>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase", fontSize: "1.7rem", margin: "0.2rem 0" }}>
                {player.name}
              </h3>
              <p style={{ margin: 0 }}>
                {player.role} · {player.hometown}
              </p>
              <p style={{ margin: "0.45rem 0 0" }}>{player.summary}</p>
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
