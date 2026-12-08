import { kit } from "@/content/pro";

/** Schematic of the Perth Swell kit with the partner positions numbered. Not artwork. */
export function Kit() {
  return (
    <figure className="kit" aria-labelledby="kit-cap">
      <svg viewBox="0 -40 760 380" role="img" aria-label="Perth Swell kit schematic: singlet front, singlet back, shorts and an arm sleeve, with partner positions numbered">
        <defs>
          <linearGradient id="kit-cloth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0A3D62" />
            <stop offset="1" stopColor="#0B1118" />
          </linearGradient>
        </defs>

        {/* Jersey front */}
        <g transform="translate(20 20)">
          <path d="M64 0h22c6 28 50 28 56 0h22c2 34 12 56 32 68v198H32V68C52 56 62 34 64 0z" fill="url(#kit-cloth)" stroke="#F2EFE8" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M86 0c6 28 50 28 56 0" fill="none" stroke="#F2EFE8" strokeWidth="5" />
          <path d="M64 0c-2 34-12 56-32 68M164 0c2 34 12 56 32 68" fill="none" stroke="#F2EFE8" strokeWidth="4" />
          <text x="114" y="150" textAnchor="middle" className="kit-name">PERTH</text>
          <text x="114" y="176" textAnchor="middle" className="kit-3x3">3X3</text>
          <text x="114" y="236" textAnchor="middle" className="kit-num">10</text>
          <rect x="54" y="74" width="46" height="24" rx="3" className="kit-slot" />
          <text x="77" y="90" textAnchor="middle" className="kit-slot-text">LOGO</text>
          <text x="114" y="300" textAnchor="middle" className="kit-label">Singlet front</text>
        </g>

        {/* Jersey back */}
        <g transform="translate(270 20)">
          <path d="M64 0h22c6 10 50 10 56 0h22c2 34 12 56 32 68v198H32V68C52 56 62 34 64 0z" fill="url(#kit-cloth)" stroke="#F2EFE8" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="74" y="38" width="80" height="24" rx="3" className="kit-slot kit-slot-tbc" />
          <text x="114" y="54" textAnchor="middle" className="kit-slot-text kit-slot-text-tbc">TBC</text>
          <text x="114" y="98" textAnchor="middle" className="kit-name kit-name-sm">PHILLIPS</text>
          <text x="114" y="196" textAnchor="middle" className="kit-num kit-num-lg">10</text>
          <text x="114" y="300" textAnchor="middle" className="kit-label">Singlet back</text>
        </g>

        {/* Shorts and sleeve */}
        <g transform="translate(520 60)">
          <path d="M14 0h196l18 236h-98l-18-64-18 64H-4z" fill="url(#kit-cloth)" stroke="#F2EFE8" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="14" y="0" width="196" height="16" fill="#F2EFE8" fillOpacity="0.85" />
          <rect x="30" y="96" width="46" height="24" rx="3" className="kit-slot" />
          <text x="53" y="112" textAnchor="middle" className="kit-slot-text">LOGO</text>
          <text x="112" y="262" textAnchor="middle" className="kit-label">Shorts</text>
          <g transform="translate(150 -46)">
            <rect x="0" y="0" width="70" height="26" rx="13" fill="#0B1118" stroke="#F2EFE8" strokeOpacity="0.35" strokeWidth="2" />
            <rect x="22" y="5" width="26" height="16" rx="2" className="kit-slot" />
          </g>
          <text x="185" y="-56" textAnchor="middle" className="kit-label">Sleeve</text>
        </g>

        {/* Numbered markers */}
        {[
          [50, 106, 1],
          [534, 168, 2],
          [652, 27, 3],
          [326, 70, 4],
        ].map(([x, y, n]) => (
          <g key={n} transform={`translate(${x} ${y})`}>
            <circle r="15" className={n === 4 ? "kit-pin kit-pin-tbc" : "kit-pin"} />
            <text y="6" textAnchor="middle" className="kit-pin-text">
              {n}
            </text>
          </g>
        ))}
      </svg>
      <ol className="kit-key" id="kit-cap">
        {kit.map((item, i) => (
          <li key={item.where} className={item.confirmed ? "" : "tbc"}>
            <span className="kit-key-n">{i + 1}</span>
            <span>
              <strong>{item.where}</strong> {item.note}
            </span>
          </li>
        ))}
      </ol>
      <p className="kit-caption">Schematic, not artwork. FIBA supplies the uniforms at Pro events, and every partner mark needs FIBA approval.</p>
    </figure>
  );
}

/** The swell: our posts, amplified by Basketball Australia and FIBA, landing in FIBA 3x3's audience. */
export function Reach() {
  return (
    <figure className="reach" aria-label="How a partner's logo reaches people">
      <ol className="reach-rings">
        <li>
          <span className="reach-ring r1" aria-hidden="true" />
          <strong>Perth Swell</strong>
          <span>Our posts, clips and player channels</span>
        </li>
        <li>
          <span className="reach-ring r2" aria-hidden="true" />
          <strong>Basketball Australia and FIBA</strong>
          <span>Tag and repost the crew</span>
        </li>
        <li>
          <span className="reach-ring r3" aria-hidden="true" />
          <strong>FIBA 3x3&apos;s audience</strong>
          <span>1.5bn impressions and 10m+ followers in 2025</span>
        </li>
      </ol>
    </figure>
  );
}
