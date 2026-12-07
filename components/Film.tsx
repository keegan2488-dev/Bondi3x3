"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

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
    <section ref={band} id={anchor} className={`clip-split ${className}`} aria-labelledby={labelledBy}>
      <div className="clip-copy">{children}</div>
      <div className="clip-frame" aria-hidden="true">
        <img src={poster} alt="" />
        {live ? (
          <video
            ref={video}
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
    </section>
  );
}
