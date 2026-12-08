"use client";

import { useState } from "react";
import { clips, matches, youtubeEmbed } from "@/content/site";

const featuredMatches = ["7zguFKU-Dag", "PbnWNymo0Bs", "r8hlUUyNOwM"];

export function Clips() {
  const [active, setActive] = useState<string | null>(null);
  const activeMatch = matches.find((match) => match.id === active);

  return (
    <div>
      <h3 className="eyebrow">Official FIBA3x3 film</h3>
      <p>
        Shorts from the FIBA3x3 channel, and the Mahoney chapter of the Top 10. Full matches stay one click away. They are Australia&apos;s games, so the opponent is on the floor too. They are not the background.
      </p>
      <div className="film-row">
        {clips
          .filter((clip) => clip.vertical)
          .map((clip) => (
            <figure key={clip.id} className="film" style={{ background: "transparent" }}>
              <div className="film-frame">
                <iframe
                  src={youtubeEmbed(clip.id)}
                  title={clip.title}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <figcaption className="mono" style={{ fontSize: "0.72rem" }}>
                {clip.title}
              </figcaption>
            </figure>
          ))}
      </div>
      {clips
        .filter((clip) => !clip.vertical)
        .map((clip) => (
          <figure key={clip.id} style={{ maxWidth: "720px", marginTop: "1rem" }}>
            <div className="film-frame wide">
              <iframe
                src={youtubeEmbed(clip.id, { start: clip.start, end: clip.end })}
                title={clip.title}
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <figcaption className="mono" style={{ fontSize: "0.72rem" }}>
              {clip.title}. Other plays in that package are other teams and are not shown here.
            </figcaption>
          </figure>
        ))}
      <div className="rule-grid" style={{ marginTop: "1.2rem" }}>
        {matches
          .filter((match) => featuredMatches.includes(match.id))
          .map((match) => (
            <article key={match.id} className="rule">
              <h4 style={{ margin: "0 0 0.4rem" }}>{match.title}</h4>
              <p className="mono" style={{ fontSize: "0.75rem" }}>
                Full game · FIBA3x3
              </p>
              <button type="button" className="btn btn-navy" onClick={() => setActive(match.id)}>
                Play match
              </button>
            </article>
          ))}
      </div>
      {activeMatch ? (
        <div className="film-frame wide" style={{ marginTop: "0.8rem", maxWidth: "860px" }}>
          <iframe
            src={youtubeEmbed(activeMatch.id)}
            title={activeMatch.title}
            allow="encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : null}
      <ul>
        {matches
          .filter((match) => !featuredMatches.includes(match.id))
          .map((match) => (
            <li key={match.id}>
              <a href={match.url}>{match.title}</a>
            </li>
          ))}
      </ul>
    </div>
  );
}
