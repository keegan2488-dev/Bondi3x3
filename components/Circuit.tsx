import { circuit, prizes, travelFees } from "@/content/pro";
import { Photo, wideWidths } from "./Photo";

export function Circuit() {
  return (
    <section className="section circuit" id="circuit" aria-labelledby="circuit-title">
      <div className="circuit-photo" aria-hidden="true">
        <Photo name="drive" alt="" sizes="100vw" widths={wideWidths} />
      </div>
      <div className="wrap on-navy">
        <p className="eyebrow">Two pathways</p>
        <h2 className="display" id="circuit-title">
          Federation. And the pro circuit.
        </h2>
        <p className="lede">{circuit.point}</p>
        <div className="split">
          <article className="glass">
            <p className="eyebrow">{circuit.federation.kicker}</p>
            <h3>{circuit.federation.title}</h3>
            <p className="who">{circuit.federation.who}</p>
            <ul>
              {circuit.federation.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="glass glass-hot">
            <p className="eyebrow">{circuit.private.kicker}</p>
            <h3>{circuit.private.title}</h3>
            <p className="who">{circuit.private.who}</p>
            <ul>
              {circuit.private.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <div className="money">
          {prizes.map((prize) => (
            <article key={prize.label} className="glass money-chip">
              <p className="figure">{prize.figure}</p>
              <p>{prize.label}</p>
            </article>
          ))}
        </div>
        <div className="money money-quiet">
          {travelFees.map((fee) => (
            <article key={fee.label} className="glass money-chip">
              <p className="figure">{fee.figure}</p>
              <p>{fee.label}</p>
            </article>
          ))}
        </div>
        <p className="circuit-note">{circuit.points}</p>
      </div>
    </section>
  );
}
