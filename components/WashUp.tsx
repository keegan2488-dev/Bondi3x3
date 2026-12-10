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
          <article className="glass wash-headline">
            <p className="wash-figure">{washUp.headline.figure}</p>
            <p className="wash-label">{washUp.headline.label}</p>
          </article>
          <div className="wash-accounts">
            <p className="mono wash-kicker">Posted by</p>
            <ul>
              {washUp.accounts.map((a) => (
                <li key={a.handle} className="glass">
                  <span className="wash-handle">{a.handle}</span>
                  <span className="wash-who">{a.who}</span>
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
