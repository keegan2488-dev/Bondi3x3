import { road } from "@/content/pro";

export function Road() {
  return (
    <section className="section" id="road" aria-labelledby="road-title">
      <div className="wrap">
        <p className="eyebrow">The swell</p>
        <h2 className="display" id="road-title">
          Build the swell. Ride the wave.
        </h2>
        <p className="lede">A professional 3x3 team. Not an Olympic pathway.</p>
        <ol className="road">
          {road.map((stop, index) => (
            <li key={stop.when}>
              <span className="road-index">{String(index + 1).padStart(2, "0")}</span>
              <p className="eyebrow">{stop.when}</p>
              <h3>{stop.title}</h3>
              <p>{stop.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
