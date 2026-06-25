export default function Hero({ onStart }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-shell">
          <div className="hero-content">
            <p className="hero-kicker">Homebuyer Readiness Tool</p>
            <h1 className="hero-headline">Find your buying lane before the market moves.</h1>
            <p className="hero-subheadline">
              Seven practical questions turn credit, cash, income, debt, and timeline into a
              readiness score you can actually use.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-large" onClick={onStart} type="button">
                <span>Start My Score</span>
                <span aria-hidden="true" className="btn-icon">-&gt;</span>
              </button>
              <p className="hero-note">2 minutes. No credit pull. No guesswork spiral.</p>
            </div>
          </div>

          <div className="hero-panel" aria-label="Readiness score preview">
            <div className="panel-topline">
              <span>Score range</span>
              <strong>0-110</strong>
            </div>
            <div className="score-preview">
              <span className="score-preview-number">?</span>
              <span className="score-preview-label">Your lane unlocks after the quiz</span>
            </div>
            <div className="readiness-lanes" aria-hidden="true">
              <span className="lane lane-red">Plan</span>
              <span className="lane lane-amber">Tighten</span>
              <span className="lane lane-green">Go</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
