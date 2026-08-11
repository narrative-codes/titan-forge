import MagicBento from '../components/MagicBento';
import './About.css';

const About = () => {
  return (
    <section id="about" className="tf-section tf-about">
      <div className="tf-about__intro">
        <span className="tf-eyebrow">About Titan Forge</span>
        <h2 className="tf-heading tf-about__title">Our Aim</h2>
        <p className="tf-about__text">
          We don't just help you build a stronger body — we build unbreakable
          discipline. Every rep, every set, every drop of sweat is training
          your mind as much as your muscle.
          <br />
          That's what makes you unstoppable.
        </p>
      </div>

      <div className="tf-about__grid">
        <MagicBento
          textAutoHide
          enableStars
          enableSpotlight
          enableBorderGlow
          enableTilt={false}
          enableMagnetism={false}
          clickEffect
          spotlightRadius={400}
          particleCount={12}
          glowColor="132, 0, 255"
          disableAnimations={false}
        />
      </div>
    </section>
  );
};

export default About;
