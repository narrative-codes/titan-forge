import DepthCarousel from '../components/DepthCarousel';
import './Environment.css';

const items = [
  { image: '/assets/enviroment.jpg', alt: 'Gym environment' },
  { image: '/assets/girl.jpg', alt: 'Member training' },
  { image: '/assets/together fun.jpg', alt: 'Members enjoying together' }
];

const Environment = () => {
  return (
    <section id="environment" className="tf-section tf-env">
      <div className="tf-env__intro">
        <span className="tf-eyebrow">The Space</span>
        <h2 className="tf-heading tf-env__title">
          Feel Free <span>Environment</span>
        </h2>
        <p className="tf-env__text">
          No judgment, no pressure — just a space built for people who show
          up for themselves. Train hard, breathe easy, and feel completely
          at home every time you walk in.
        </p>
      </div>

      <div className="tf-env__slider">
        <DepthCarousel
          items={items}
          depth={200}
          spread={80}
          tilt={20}
          tiltDirection="right"
          perspective={1400}
          visibleCards={3}
          falloff={0.22}
          blur={5}
          autoplay
          autoplayDelay={3600}
          loop
          cardWidth={300}
          cardHeight={380}
          radius={18}
          tint="#05060a"
          duration={700}
          ease="power3.out"
          showControls
          showIndicators
        />
      </div>
    </section>
  );
};

export default Environment;
