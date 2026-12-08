import { mapDots, mapGrid } from "@/content/map";
import { plan } from "@/content/pro";

const dots = mapDots.split(" ").map((d) => d.split(",").map(Number));
const project = (lon: number, lat: number) => [lon - mapGrid.lon0, mapGrid.lat1 - lat];
const home = plan.cities.find((c) => c.home)!;
const [hx, hy] = project(home.lon, home.lat);

/** Label side, so names clear their neighbours. */
const left = new Set(["Hengqin", "Xi'an", "Penang", "Ulaanbaatar", "Aichi"]);

export function Plan() {
  return (
    <section className="section plan" id="plan" aria-labelledby="plan-title">
      <div className="wrap plan-grid">
        <div>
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
          <ul className="plan-list">
            {plan.countries.map((c) => (
              <li key={c.country}>
                <strong>{c.country}</strong>
                <span>{c.events}</span>
              </li>
            ))}
          </ul>
          <p className="circuit-note">{plan.note}</p>
        </div>
        <figure className="plan-map">
          <svg
            viewBox={`-1 -1 ${mapGrid.width + 2} ${mapGrid.height + 2}`}
            role="img"
            aria-label={`Map of Asia-Pacific. Countries on the 2027 plan are lit: ${plan.countries.map((c) => c.country).join(", ")}, with Perth as home.`}
          >
            {dots.map(([x, y, on]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={0.42} className={on ? "map-dot on" : "map-dot"} />
            ))}
            {plan.cities
              .filter((c) => !c.home)
              .map((c) => {
                const [x, y] = project(c.lon, c.lat);
                const mx = (hx + x) / 2 + (y - hy) * 0.12;
                const my = (hy + y) / 2 - (x - hx) * 0.12;
                return <path key={`arc-${c.name}`} d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`} className="map-arc" />;
              })}
            {plan.cities.map((c) => {
              const [x, y] = project(c.lon, c.lat);
              const l = left.has(c.name);
              return (
                <g key={c.name}>
                  <circle cx={x} cy={y} r={c.home ? 1.5 : 0.9} className={c.home ? "map-city home" : "map-city"} />
                  <text x={l ? x - 1.6 : x + 1.6} y={y + 0.9} textAnchor={l ? "end" : "start"} className={c.home ? "map-label home" : "map-label"}>
                    {c.home ? "Perth, home" : c.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </figure>
      </div>
    </section>
  );
}
