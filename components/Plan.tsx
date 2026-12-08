import { mapDots, mapGrid } from "@/content/map";
import { plan } from "@/content/pro";

const dots = mapDots.split(" ").map((d) => d.split(",").map(Number));
const project = (lon: number, lat: number) => [lon - mapGrid.lon0, mapGrid.lat1 - lat];
const [hx, hy] = project(plan.home.lon, plan.home.lat);
const dotClass = ["map-dot", "map-dot hosted", "map-dot on"];
/** Nudge labels that would sit on a neighbour. */
const nudge: Record<string, number> = { "Hong Kong": -1.6, Macau: 1.8, Singapore: 1.6, Malaysia: -0.6, "South Korea": -1.8, Bahrain: -1.8, UAE: 1.4, Indonesia: 1.2 };

export function Plan() {
  return (
    <section className="section plan" id="plan" aria-labelledby="plan-title">
      <div className="wrap">
        <p className="eyebrow">The plan</p>
        <h2 className="display" id="plan-title">
          {plan.headline}
        </h2>
        <p className="lede">{plan.lede}</p>
        <div className="plan-stats">
          {plan.stats.map((s) => (
            <p key={s.label}>
              <span className="figure">{s.figure}</span>
              <span>{s.label}</span>
            </p>
          ))}
        </div>
        <div className="plan-grid">
          <figure className="plan-map">
            <svg
              viewBox={`-1 -1 ${mapGrid.width + 2} ${mapGrid.height + 2}`}
              role="img"
              aria-label={`Map of Asia and Oceania with lines from Perth to ${plan.countries.map((c) => c.country).join(", ")}.`}
            >
              {dots.map(([x, y, tone]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={0.42} className={dotClass[tone]} />
              ))}
              {plan.countries.map((c) => {
                const [x, y] = project(c.lon, c.lat);
                const mx = (hx + x) / 2 + (y - hy) * 0.1;
                const my = (hy + y) / 2 - (x - hx) * 0.1;
                return (
                  <path
                    key={`arc-${c.country}`}
                    d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`}
                    className={c.route ? "map-arc" : "map-arc dim"}
                  />
                );
              })}
              {plan.countries.map((c) => {
                const [x, y] = project(c.lon, c.lat);
                const l = c.side === "left";
                return (
                  <g key={c.country}>
                    <circle cx={x} cy={y} r={0.85} className={c.route ? "map-city" : "map-city dim"} />
                    <text
                      x={l ? x - 1.5 : x + 1.5}
                      y={y + 0.9 + (nudge[c.country] ?? 0)}
                      textAnchor={l ? "end" : "start"}
                      className={c.route ? "map-label" : "map-label dim"}
                    >
                      {c.country}
                    </text>
                  </g>
                );
              })}
              <circle cx={hx} cy={hy} r={1.5} className="map-city home" />
              <text x={hx + 2} y={hy + 1} className="map-label home">
                Perth, home
              </text>
            </svg>
            <figcaption className="map-key">
              <span><i className="key-dot on" /> On our 2027 route</span>
              <span><i className="key-dot hosted" /> Also hosted events in 2026</span>
            </figcaption>
          </figure>
          <ul className="plan-list">
            {plan.countries.map((c) => (
              <li key={c.country} className={c.route ? "" : "dim"}>
                <strong>{c.country}</strong>
                <span>{c.cities}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="circuit-note">{plan.note}</p>
      </div>
    </section>
  );
}
