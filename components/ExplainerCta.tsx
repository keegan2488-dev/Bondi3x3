/** Big link to the 3x3 explainer page, straight under the hero. */
export function ExplainerCta() {
  return (
    <section className="explainer-band" aria-label="3x3 explained">
      <div className="wrap">
        <a className="story-cta explainer-cta" href="/3x3/">
          <span className="story-cta-kicker">New to 3x3? Three a side, one hoop, ten minutes</span>
          <span className="story-cta-title">3x3, explained</span>
          <span className="story-cta-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
