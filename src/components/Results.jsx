const TIERS = [
  {
    min: 80,
    max: 110,
    title: 'Green Light Buyer',
    color: 'green',
    icon: '✓',
    message:
      'You may be closer to buying than you think. Your answers suggest you could be a strong candidate to review pre-approval options with a licensed mortgage professional.',
  },
  {
    min: 50,
    max: 79,
    title: 'Almost There Buyer',
    color: 'amber',
    icon: '◑',
    message:
      'You may have a few items to tighten up, but you could still have options. A short planning conversation may help you understand what to work on first.',
  },
  {
    min: 0,
    max: 49,
    title: 'Planning Stage Buyer',
    color: 'red',
    icon: '◎',
    message:
      'You may not be ready today, but that does not mean homeownership is off the table. A 3–6 month plan could help you improve your position.',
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

          {showCta && (
            <button className="btn btn-primary btn-large" onClick={onContinue} type="button">
              Request My Free Buyer Strategy Call
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function tierColor(color) {
  if (color === 'green') return '#2e9e6b';
  if (color === 'amber') return '#e8a020';
  return '#c0392b';
}
