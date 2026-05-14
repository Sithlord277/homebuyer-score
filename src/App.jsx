import { useState } from 'react';
import Hero from './components/Hero.jsx';
import Questionnaire from './components/Questionnaire.jsx';
import Results from './components/Results.jsx';
import LeadCapture from './components/LeadCapture.jsx';
import Disclaimer from './components/Disclaimer.jsx';

// step: 'landing' | 'quiz' | 'results' | 'lead' | 'submitted'
export default function App() {
  const [step, setStep] = useState('landing');
  const [score, setScore] = useState(0);

  function handleStart() {
    setStep('quiz');
    setTimeout(() => {
      document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  function handleQuizComplete(total) {
    setScore(total);
    setStep('results');
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  function handleContinueToLead() {
    setStep('lead');
    setTimeout(() => {
      document.getElementById('lead-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  function handleFormSubmit() {
    setStep('submitted');
  }

  return (
    <div className="app">
      <Hero onStart={handleStart} />

      {step !== 'landing' && (
        <div id="quiz-section">
          {step === 'quiz' && (
            <Questionnaire onComplete={handleQuizComplete} />
          )}
        </div>
      )}

      {(step === 'results' || step === 'lead' || step === 'submitted') && (
        <div id="results-section">
          <Results score={score} onContinue={handleContinueToLead} showCta={step === 'results'} />
        </div>
      )}

      {(step === 'lead' || step === 'submitted') && (
        <div id="lead-section">
          <LeadCapture onSubmit={handleFormSubmit} submitted={step === 'submitted'} />
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
