"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Film({
  id,
  poster,
  children,
  className = "",
  labelledBy,
  anchor,
}: {
  id: string;
  poster: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
  anchor?: string;
}) {
  const band = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setMotion(true);
    const node = band.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.4),
      { threshold: [0, 0.4, 0.75] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = video.current;
    if (!node || !motion) return;
    if (visible) {
      node.play().catch(() => setReady(false));
    } else {
      node.pause();
    }
  }, [visible, motion, ready]);

  const live = motion && !broken;

  return (
    <section
      ref={band}
      id={anchor}
      className={`film-band ${live ? "is-live" : ""} ${className}`}
      aria-labelledby={labelledBy}
    >
      <div className="film-media" aria-hidden="true">
        <img className="film-fill" src={poster} alt="" />
        {live ? (
          <video
            ref={video}
            className="film-stage"
            muted
            loop
            playsInline
            preload={visible ? "metadata" : "none"}
            poster={poster}
            onCanPlay={() => setReady(true)}
            onError={() => setBroken(true)}
          >
            <source src={`/video/${id}.webm`} type="video/webm" />
            <source src={`/video/${id}.mp4`} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <div className="film-shade" />
      <div className="film-content on-navy">{children}</div>
    </section>
  );
}
