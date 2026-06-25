const TIERS = [
  {
    min: 80,
    max: 110,
    title: 'Green Light Buyer',
    color: 'green',
    icon: 'OK',
    message:
      'You may be closer to buying than you think. Your answers suggest you could be a strong candidate to review pre-approval options with a licensed mortgage professional.',
    nextSteps: ['Compare loan paths', 'Pressure-test payment comfort', 'Get documents ready'],
  },
  {
    min: 50,
    max: 79,
    title: 'Almost There Buyer',
    color: 'amber',
    icon: 'UP',
    message:
      'You may have a few items to tighten up, but you could still have options. A short planning conversation may help you understand what to work on first.',
    nextSteps: ['Prioritize the biggest gap', 'Estimate cash-to-close', 'Build a 30-day action plan'],
  },
  {
    min: 0,
    max: 49,
    title: 'Planning Stage Buyer',
    color: 'red',
    icon: 'GO',
    message:
      'You may not be ready today, but that does not mean homeownership is off the table. A 3-6 month plan could help you improve your position.',
    nextSteps: ['Pick the first readiness lever', 'Set a savings target', 'Check back with a cleaner score'],
  },
];

function getTier(score) {
  return TIERS.find((t) => score >= t.min && score <= t.max) || TIERS[2];
}

export default function Results({ score, onContinue, showCta }) {
  const tier = getTier(score);
  const pct = Math.round((score / 110) * 100);

  return (
    <section className="results">
      <div className="container">
        <div className={`result-card result-card--${tier.color}`}>
          <p className="section-kicker">Your buying lane</p>
          <div className="result-score-wrap">
            <div className="result-score-circle">
              <span className="result-score-number">{score}</span>
              <span className="result-score-max">/ 110</span>
            </div>
          </div>

          <div className={`result-badge result-badge--${tier.color}`}>
            <span className="result-badge-icon">{tier.icon}</span>
            {tier.title}
          </div>

          <div className="result-meter-wrap">
            <div className="result-meter">
              <div className="result-meter-fill" style={{ width: `${pct}%`, backgroundColor: tierColor(tier.color) }} />
            </div>
            <div className="result-meter-labels">
              <span>0</span>
              <span>55</span>
              <span>110</span>
            </div>
          </div>

          <p className="result-message">{tier.message}</p>

          <div className="next-step-list" aria-label="Suggested next steps">
            {tier.nextSteps.map((step) => (
              <div key={step} className="next-step-item">
                <span aria-hidden="true">+</span>
                {step}
              </div>
            ))}
          </div>

          {showCta && (
            <button className="btn btn-primary btn-large" onClick={onContinue} type="button">
              <span>Map My Next Move</span>
              <span aria-hidden="true" className="btn-icon">-&gt;</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function tierColor(color) {
  if (color === 'green') return 'oklch(0.67 0.18 154)';
  if (color === 'amber') return 'oklch(0.75 0.17 72)';
  return 'oklch(0.64 0.21 25)';
}
