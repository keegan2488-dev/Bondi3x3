import { washUp } from "@/content/pro";

export function WashUp() {
  return (
    <section className="section wash-up" id="wash-up" aria-labelledby="wash-up-title">
      <div className="wrap">
        <p className="eyebrow">{washUp.eyebrow}</p>
        <h2 className="display" id="wash-up-title">
          {washUp.title}
        </h2>
        <p className="lede">{washUp.lede}</p>
        <div className="wash-grid">
          <div className="wash-figures">
            {washUp.figures.map((f) => (
              <article key={f.label} className="glass wash-headline">
                <p className="wash-figure">{f.figure}</p>
                <p className="wash-label">{f.label}</p>
              </article>
            ))}
          </div>
          <div className="wash-accounts">
            <p className="mono wash-kicker">Posted by</p>
            <ul>
              {washUp.accounts.map((a) => (
                <li key={a.handle} className="glass">
                  <span className="wash-handle">{a.handle}</span>
                  <span className="wash-who">{a.who}</span>
                  {a.total ? (
                    <span className="wash-followers">
                      <span className="wash-total">{a.total}</span>
                      <span className="wash-total-label">followers</span>
                    </span>
                  ) : null}
                  {a.followers.length ? (
                    <span className="wash-split mono">
                      {a.followers.map((f) => `${f.platform} ${f.count}`).join(" · ")}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mono study-note">{washUp.source}</p>
      </div>
    </section>
  );
}
