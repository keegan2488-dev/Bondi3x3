import { brand, socials } from "@/content/site";
import { Monogram, Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="wrap footer-grid">
        <div>
          <Wordmark tone="dark" />
          <p>{brand.positioning}</p>
          <p className="mono" style={{ fontSize: "0.78rem" }}>
            Play Bondi
          </p>
        </div>
        <div>
          <p>
            <a href={`mailto:${brand.enquiryEmail}`}>{brand.enquiryEmail}</a>
          </p>
          <ul>
            {socials.map((social) => (
              <li key={social.id}>{social.url ? <a href={social.url}>{social.label}</a> : social.label}</li>
            ))}
          </ul>
        </div>
        <div>
          <Monogram />
          <p>Photos and footage courtesy of FIBA.</p>
          <p className="mono" style={{ fontSize: "0.75rem" }}>
            Match film and headshots are official FIBA. The four action stills are Basketball Australia&apos;s U23 World Cup gallery. The podium, studio and huddle frames are the team&apos;s.
          </p>
          <p className="mono" style={{ fontSize: "0.75rem" }}>© {new Date().getFullYear()} BONDI 3x3</p>
        </div>
      </div>
    </footer>
  );
}
