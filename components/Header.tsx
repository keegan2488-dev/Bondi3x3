"use client";

import { useState } from "react";
import { Wordmark } from "./Logo";

const links = [
  ["#achieved", "Bronze"],
  ["#team", "The four"],
  ["#game", "The game"],
  ["#jersey", "Jersey"],
  ["#circuit", "Circuit"],
  ["#calendar", "Calendar"],
  ["#road", "LA28"],
  ["#malaysia", "Malaysia"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header on-navy glass-bar">
      <a href="#top" aria-label="PERTH SWELL, back to top">
        <Wordmark tone="dark" />
      </a>
      <nav className="site-nav" aria-label="Page">
        {links.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="btn btn-ocean header-cta" href="#partner">
        Partner
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <nav id="mobile-nav" className="mobile-panel" aria-label="Page">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#partner" onClick={() => setOpen(false)}>
            Partner with us
          </a>
        </nav>
      ) : null}
    </header>
  );
}
