export default function Hero({ onStart }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">Free Homebuyer Tool</div>
        <h1 className="hero-headline">
          Are You Ready to Buy a Home<br className="br-desktop" /> in the Next 90 Days?
        </h1>
        <p className="hero-subheadline">
          Answer 7 quick questions and get your Homebuyer Readiness Score.
        </p>
        <button className="btn btn-primary btn-large" onClick={onStart}>
          Start My Score
        </button>
        <p className="hero-note">Takes less than 2 minutes &bull; No credit check required</p>
      </div>
    </section>
  );
}
