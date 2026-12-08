"use client";

import { useState } from "react";
import { photos } from "@/content/site";
import { Dialog } from "./Dialog";

export function Gallery({ onlyCrew = false }: { onlyCrew?: boolean }) {
  const frames = onlyCrew ? photos.filter((photo) => photo.crew) : photos;
  const [index, setIndex] = useState<number | null>(null);
  const current = index == null ? null : frames[index];

  const move = (step: number) => {
    setIndex((value) => {
      if (value == null) return value;
      return (value + step + frames.length) % frames.length;
    });
  };

  return (
    <>
      <div className="gallery">
        {frames.map((photo, photoIndex) => (
          <figure key={photo.src}>
            <button type="button" onClick={() => setIndex(photoIndex)}>
              <img src={photo.src} alt={photo.alt} />
            </button>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Dialog
        open={current != null}
        title={current ? current.caption : "Photograph"}
        className="lightbox"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        {current ? (
          <div className="on-navy">
            <div className="lightbox-bar">
              <button type="button" className="btn btn-line" onClick={() => move(-1)}>
                Previous
              </button>
              <p className="mono" style={{ margin: 0 }}>
                {(index ?? 0) + 1} of {frames.length}
              </p>
              <button type="button" className="btn btn-line" onClick={() => move(1)}>
                Next
              </button>
            </div>
            <img src={current.src} alt={current.alt} />
            <p>{current.caption}</p>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
