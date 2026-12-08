"use client";

import { useState } from "react";
import { Wordmark } from "./Logo";

const links = [
  ["/roster/", "Our story"],
  ["/#jersey", "Jersey"],
  ["/#plan", "The plan"],
  ["/#malaysia", "Malaysia"],
  ["/3x3/", "3x3"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header on-navy glass-bar">
      <a href="/" aria-label="PERTH SWELL, home">
        <Wordmark alt="" />
      </a>
      <nav className="site-nav" aria-label="Page">
        {links.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="btn btn-ocean header-cta" href="/#partner">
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
          <a href="/#partner" onClick={() => setOpen(false)}>
            Partner with us
          </a>
        </nav>
      ) : null}
    </header>
  );
}
