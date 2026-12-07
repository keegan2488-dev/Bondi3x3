"use client";

import { useEffect, useState } from "react";
import { heroClips, youtubeEmbed, type Clip } from "@/content/site";

function connectionIsSlow() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!connection) return false;
  return Boolean(connection.saveData || connection.effectiveType === "slow-2g" || connection.effectiveType === "2g");
}

function srcFor(clip: Clip) {
  const url = new URL(
    youtubeEmbed(clip.id, {
      autoplay: true,
      controls: false,
      start: clip.start,
      end: clip.end,
    }),
  );
  url.searchParams.set("enablejsapi", "1");
  url.searchParams.set("origin", window.location.origin);
  return url.toString();
}

export function Hero() {
  const [allowed, setAllowed] = useState(false);
  const [userOff, setUserOff] = useState(false);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const clip = heroClips[index] ?? heroClips[0];
  const playing = allowed && !userOff && ready;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAllowed(!(reduce || connectionIsSlow()));
    const timer = window.setTimeout(() => setReady(true), 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let player: { destroy: () => void } | null = null;
    let poll = 0;
    let cancelled = false;

    const advance = () => {
      setIndex((current) => (current + 1) % heroClips.length);
    };

    const bind = () => {
      if (cancelled || !window.YT?.Player) return;
      player = new window.YT.Player("hero-player", {
        events: {
          onStateChange: (event) => {
            if (event.data === window.YT?.PlayerState.ENDED) advance();
          },
          onReady: (event) => {
            if (clip.end == null) return;
            poll = window.setInterval(() => {
              const time = event.target.getCurrentTime();
              if (time >= clip.end! - 0.3) advance();
            }, 300);
          },
        },
      });
    };

    if (window.YT?.Player) bind();
    else {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        bind();
      };
      if (!document.querySelector("script[data-yt-api]")) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.dataset.ytApi = "true";
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      window.clearInterval(poll);
      player?.destroy();
    };
  }, [playing, clip]);

  return (
    <section className="hero on-navy" id="top" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-frame">
          {playing ? (
            <iframe
              id="hero-player"
              key={`${clip.id}-${clip.start ?? 0}`}
              src={srcFor(clip)}
              title={clip.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              tabIndex={-1}
            />
          ) : (
            <img className="hero-poster" src="/media/hero-poster.jpg" alt="" />
          )}
        </div>
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Coast to Court</p>
        <h1 className="display" id="hero-title">
          Australia&apos;s four highest-ranked men.
        </h1>
        <p className="lede" style={{ color: "#F4F1EC" }}>
          One coast-to-court mission. Four mates on an Olympic sport, from this coast out into the world. The crew is still small enough to join.
        </p>
        <div className="hero-actions">
          <a className="btn btn-ocean" href="#partner">
            Join the crew
          </a>
          <a className="btn btn-line" href="#team">
            Meet the four
          </a>
        </div>
        <p className="score-strip">
          <span>Aus men 1–4</span>
          <span>Bronze · Wuhan</span>
          <span>6–1</span>
          <span>Penang · Feb 2027</span>
        </p>
        <div className="hero-tools">
          <button type="button" className="btn btn-line" onClick={() => setUserOff((value) => !value)}>
            {playing ? "Pause" : "Play highlights"}
          </button>
          <div className="clip-switch" role="group" aria-label="Highlight clips">
            {heroClips.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.title}
                aria-current={itemIndex === index}
                onClick={() => {
                  setIndex(itemIndex);
                  setUserOff(false);
                  setAllowed(true);
                }}
              />
            ))}
          </div>
        </div>
        <p className="mono" style={{ color: "#7EC4D9", fontSize: "0.75rem", marginTop: "0.7rem" }}>
          FIBA3x3 · {clip.title}
        </p>
      </div>
    </section>
  );
}
