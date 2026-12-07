import { road } from "@/content/pro";

export function Road() {
  return (
    <section className="section" id="road" aria-labelledby="road-title">
      <div className="wrap">
        <p className="eyebrow">The hunt</p>
        <h2 className="display" id="road-title">
          Road to LA28 and Brisbane 2032.
        </h2>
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
