import { useState } from 'react';

const QUESTIONS = [
  {
    id: 'housing',
    label: 'Do you currently rent or own?',
    options: [
      { label: 'Rent', points: 5 },
      { label: 'Own', points: 5 },
      { label: 'Living with family/friends', points: 3 },
    ],
  },
  {
    id: 'credit',
    label: 'What is your estimated credit score range?',
    options: [
      { label: '760+', points: 20 },
      { label: '700-759', points: 18 },
      { label: '640-699', points: 14 },
      { label: '580-639', points: 8 },
      { label: 'Under 580', points: 2 },
      { label: 'Not sure', points: 6 },
    ],
  },
  {
    id: 'savings',
    label: 'How much do you have saved for down payment and closing costs?',
    options: [
      { label: '$20,000+', points: 20 },
      { label: '$10,000-$19,999', points: 16 },
      { label: '$5,000-$9,999', points: 12 },
      { label: '$1,000-$4,999', points: 6 },
      { label: 'Less than $1,000', points: 2 },
      { label: 'Not sure', points: 5 },
    ],
  },
  {
    id: 'employment',
    label: 'What is your employment type?',
    options: [
      { label: 'W-2 employed', points: 20 },
      { label: 'Self-employed', points: 14 },
      { label: 'Retired', points: 12 },
      { label: 'Recently changed jobs', points: 8 },
      { label: 'Not currently employed', points: 2 },
      { label: 'Other', points: 8 },
    ],
  },
  {
    id: 'income',
    label: 'What is your approximate monthly household income?',
    options: [
      { label: '$10,000+', points: 20 },
      { label: '$7,500-$9,999', points: 17 },
      { label: '$5,000-$7,499', points: 14 },
      { label: '$3,000-$4,999', points: 8 },
      { label: 'Under $3,000', points: 3 },
      { label: 'Not sure', points: 6 },
    ],
  },
  {
    id: 'debt',
    label: 'What is your approximate monthly debt payment total?',
    options: [
      { label: 'Under $500', points: 15 },
      { label: '$500-$999', points: 12 },
      { label: '$1,000-$1,999', points: 8 },
      { label: '$2,000+', points: 3 },
      { label: 'Not sure', points: 6 },
    ],
  },
  {
    id: 'timeline',
    label: 'When would you like to buy?',
    options: [
      { label: 'Immediately / already looking', points: 10 },
      { label: 'Within 90 days', points: 10 },
      { label: '3-6 months', points: 8 },
      { label: '6-12 months', points: 5 },
      { label: 'More than 12 months', points: 3 },
      { label: 'Not sure', points: 4 },
    ],
  },
];

export default function Questionnaire({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [attempted, setAttempted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUESTIONS.length;

  function handleSelect(questionId, label) {
    setAnswers((prev) => ({ ...prev, [questionId]: label }));
  }

  function handleSubmit() {
    if (!allAnswered) {
      setAttempted(true);
      const firstUnanswered = QUESTIONS.find((q) => answers[q.id] === undefined);
      if (firstUnanswered) {
        document.getElementById(`q-${firstUnanswered.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const total = QUESTIONS.reduce((sum, q) => {
      const selected = q.options.find((opt) => opt.label === answers[q.id]);
      return sum + (selected ? selected.points : 0);
    }, 0);
    onComplete(total);
  }

  return (
    <section className="questionnaire">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">Readiness Checkpoint</p>
          <h2>Your seven signals</h2>
          <p>Answer each checkpoint and we will map your buying lane.</p>
        </div>

        <div className="progress-card" aria-label={`${answeredCount} of ${QUESTIONS.length} questions answered`}>
          <div className="progress-copy">
            <span>Quiz momentum</span>
            <strong>{answeredCount}/{QUESTIONS.length}</strong>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-bar" style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }} />
          </div>
        </div>

        <div className="questions-list">
          {QUESTIONS.map((q, idx) => {
            const isUnanswered = attempted && answers[q.id] === undefined;
            return (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className={`question-card${isUnanswered ? ' question-card--error' : ''}`}
              >
                <p className="question-number">Checkpoint {idx + 1} of {QUESTIONS.length}</p>
                <p className="question-label">{q.label}</p>
                <div className="options-grid">
                  {q.options.map((opt) => (
                    <button
                      key={opt.label}
                      className={`option-btn${answers[q.id] === opt.label ? ' option-btn--selected' : ''}`}
                      onClick={() => handleSelect(q.id, opt.label)}
                      type="button"
                    >
                      <span className="option-dot" aria-hidden="true" />
                      {opt.label}
                    </button>
                  ))}
                </div>
                {isUnanswered && (
                  <p className="error-msg">Please select an answer to continue.</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="submit-wrap">
          <button className="btn btn-primary btn-large" onClick={handleSubmit} type="button">
            <span>Get My Score</span>
            <span aria-hidden="true" className="btn-icon">-&gt;</span>
          </button>
          {attempted && !allAnswered && (
            <p className="submit-error">Please answer all questions above before submitting.</p>
          )}
        </div>
      </div>
    </section>
  );
}
