"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Photo, wideWidths } from "./Photo";

/**
 * Vertical clip in its own frame. Copy sits on the solid ground beside it,
 * never underneath the picture.
 */
export function Film({
  id,
  poster,
  children,
  className = "",
  labelledBy,
  anchor,
  backdrop,
}: {
  id: string;
  poster: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
  anchor?: string;
  backdrop?: string;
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
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.35, 0.7] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = video.current;
    if (!node || !motion) return;
    if (visible) node.play().catch(() => setReady(false));
    else node.pause();
  }, [visible, motion, ready]);

  const live = motion && !broken;

  return (
    <section
      ref={band}
      id={anchor}
      className={`clip-split${backdrop ? " has-backdrop" : ""} ${className}`}
      aria-labelledby={labelledBy}
    >
      {backdrop ? (
        <div className="clip-backdrop" aria-hidden="true">
          <Photo name={backdrop} alt="" sizes="100vw" widths={wideWidths} />
        </div>
      ) : null}
      <div className="clip-copy">{children}</div>
      <div className="clip-frame" aria-hidden="true">
        <img src={poster} alt="" width={406} height={720} />
        {live ? (
          <video
            ref={video}
            muted
            loop
            playsInline
            preload={visible ? "metadata" : "none"}
            poster={poster}
            width={406}
            height={720}
            onCanPlay={() => setReady(true)}
            onError={() => setBroken(true)}
          >
            <source src={`/video/${id}.mp4`} type="video/mp4" />
            <source src={`/video/${id}.webm`} type="video/webm" />
          </video>
        ) : null}
      </div>
    </section>
  );
}
