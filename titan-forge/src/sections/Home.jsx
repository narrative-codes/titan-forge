import './Home.css';

const Home = () => {
  return (
    <section id="home" className="tf-home">
      <video
        className="tf-home__video"
        src="/assets/gym boy.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Light gradient only for text readability — video stays sharp, no blur */}
      <div className="tf-home__scrim" />

      <div className="tf-home__content">
        <span className="tf-eyebrow">Titan Forge Gym</span>
        <h1 className="tf-home__title">
          FORGE A<br />
          STRONGER<br />
          <span>YOU</span>
        </h1>
        <p className="tf-home__sub">
          Raw strength. Real discipline. Built rep by rep, day after day —
          this is where energy turns into power.
        </p>
        <a href="#about" className="tf-home__cta">
          Start Your Journey
        </a>
      </div>

      <a href="#about" className="tf-home__scroll" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
};

export default Home;
