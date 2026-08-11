import './Trainer.css';

const Trainer = () => {
  return (
    <section id="trainer" className="tf-section tf-trainer">
      <div className="tf-trainer__text">
        <span className="tf-eyebrow">Meet Your Coach</span>
        <h2 className="tf-heading tf-trainer__title">Trainer</h2>
        <p className="tf-trainer__desc">
          Behind every transformation is a coach who pushes you past the
          point you'd stop on your own. Our trainers don't just count reps —
          they read your form, correct your habits, and hold you accountable
          when motivation runs out.
        </p>
        <p className="tf-trainer__desc tf-trainer__desc--muted">
          Years of hands-on experience, one goal: turning your effort into
          real, lasting results.
        </p>
      </div>

      <div className="tf-trainer__media">
        <video
          className="tf-trainer__video"
          src="/assets/trainer.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="tf-trainer__frame" />
      </div>
    </section>
  );
};

export default Trainer;
