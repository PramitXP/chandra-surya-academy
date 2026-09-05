import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Hero.css';

export default function Hero() {
  const { data } = useSchool();
  const { schoolName, motto, welcomeMessage, backgroundImage } = data.hero;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      {/* Background */}
      <div
        className={`hero__background ${!backgroundImage ? 'no-image' : ''}`}
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
      />

      {/* Floating particles */}
      <div className="hero__particles">
        <div className="hero__particle" />
        <div className="hero__particle" />
        <div className="hero__particle" />
        <div className="hero__particle" />
        <div className="hero__particle" />
      </div>

      {/* Content */}
      <div className="hero__content">
        <div className="hero__badge">“Learn here and lead everywhere”</div>

        <h1 className="hero__name">
          Chandrasurya Academy
        </h1>

        {motto && (
          <p className="hero__motto">"{motto}"</p>
        )}

        {welcomeMessage && (
          <p className="hero__description">{welcomeMessage}</p>
        )}

        <div className="hero__actions">
          <button className="hero__btn-primary" onClick={() => scrollTo('admissions')}>
            Apply Now
          </button>
          <button className="hero__btn-secondary" onClick={() => scrollTo('about')}>
            Learn More →
          </button>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num">20+</span>
            <span className="hero__stat-label">Years</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num">800+</span>
            <span className="hero__stat-label">Students</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" onClick={() => scrollTo('about')}>
        <span>Scroll</span>
        <div className="hero__scroll-arrow">↓</div>
      </div>
    </section>
  );
}