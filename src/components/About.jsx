import { useState } from 'react';
import { useSchool } from '../context/SchoolContext.jsx';
import Lightbox from './Lightbox.jsx';
import '../styles/About.css';

export default function About() {
  const { data } = useSchool();
  const { history, vision, gallery, missionPoints = [] } = data.about;
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const openLightbox = (index) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox({ open: false, index: 0 });
  const prevPhoto = () =>
    setLightbox((l) => ({ ...l, index: (l.index - 1 + gallery.length) % gallery.length }));
  const nextPhoto = () =>
    setLightbox((l) => ({ ...l, index: (l.index + 1) % gallery.length }));

  return (
    <section id="about" className="about">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '12px' }}>
          <span className="section-label">Our Story</span>
        </div>
        <h2 className="section-title" style={{ marginBottom: '56px' }}>
          About Chandrasurya Academy
        </h2>

        {/* Content Grid */}
        <div className="about__grid">
          <div>
            {/* History */}
            <div className="about__text-block">
              <span className="about__text-label">Our History</span>
              <h3 className="about__text-title">Two Decades of Excellence</h3>
              <p className="about__text-body">{history}</p>
            </div>

            {/* Mission Points */}
            <div className="about__mission">
              <h3 className="about__mission-title">🎯 Mission</h3>
              <p className="about__mission-intro">Chandrasurya Academy is committed to:</p>
              {missionPoints.length > 0 ? (
                <ul className="about__mission-list">
                  {missionPoints.map((point) => (
                    <li key={point.id} className="about__mission-item">
                      <span className="about__mission-point-title">{point.title}:</span>{' '}
                      {point.description}
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>No mission points added yet.</p>
              )}

              {/* Vision */}
              <div className="about__feature-card" style={{ marginTop: '24px' }}>
                <span className="about__feature-icon">🌟</span>
                <h4 className="about__feature-title">Our Vision</h4>
                <p className="about__feature-text">{vision}</p>
              </div>
            </div>
          </div>

          {/* Right side - Stats or decorative */}
          <div>
            <div
              style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
                borderRadius: 'var(--border-radius-lg)',
                padding: '40px',
                color: 'white',
                height: '100%',
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '24px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  marginBottom: '8px',
                }}
              >
                Why Choose To Chandrasurya Academy?
              </h3>
              {[
                { icon: '📚', title: 'Academic Excellence', text: 'Commitment to high standards of teaching, learning, and scholarly achievement.' },
                { icon: '⭐', title: 'Integrity and Ethics', text: 'Promotion of honesty, accountability, transparency, and moral responsibility in all actions.' },
                { icon: '👥', title: 'Leadership and Responsibility', text: 'Encouraging initiative, decision-making, and a sense of duty toward society and the nation.' },
                { icon: '🤝', title: 'Inclusivity and Respect', text: 'Valuing diversity, fostering mutual respect, and ensuring a supportive learning environment for all.' },
                { icon: '💡', title: 'Innovation and Creativity', text: 'Supporting new ideas, critical inquiry, and adaptive thinking in a rapidly changing world.' },
                { icon: '🏘️', title: 'Collaboration and Community Engagement', text: 'Strengthening cooperative relationships among students, teachers, parents, and the wider community.' },
                { icon: '⏰', title: 'Discipline and Professionalism', text: 'Maintaining a culture of punctuality, responsibility, and institutional dignity.' },                
              ].map((item) => (
                <div key={item.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>{item.title}</div>
                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', lineHeight: '1.5' }}>{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="about__gallery-header">
          <span className="section-label">Campus Life</span>
          <h2 className="section-title">Our Gallery</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A glimpse into life at Chandrasurya Academy
          </p>
        </div>

        <div className="about__gallery">
          {gallery.length > 0 ? (
            gallery.map((photo, index) => (
              <div
                key={photo.id}
                className="about__gallery-item"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt || 'Gallery photo'}
                  className="about__gallery-img"
                />
                <div className="about__gallery-overlay">
                  <span className="about__gallery-zoom">🔍</span>
                </div>
              </div>
            ))
          ) : (
            <div className="about__gallery-empty">
              <p>📷 Gallery photos will appear here.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '8px', color: 'var(--text-light)' }}>
                Add photos from the Admin panel.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox.open && gallery.length > 0 && (
        <Lightbox
          images={gallery}
          currentIndex={lightbox.index}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </section>
  );
}