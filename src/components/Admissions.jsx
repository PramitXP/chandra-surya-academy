import { useState } from 'react';
import { useSchool } from '../context/SchoolContext.jsx';
import Lightbox from './Lightbox.jsx';
import '../styles/Admissions.css';

export default function Admissions() {
  const { data } = useSchool();
  const { content, process: steps, photos } = data.admissions;
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const openLightbox = (index) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox({ open: false, index: 0 });
  const prevPhoto = () =>
    setLightbox((l) => ({ ...l, index: (l.index - 1 + photos.length) % photos.length }));
  const nextPhoto = () =>
    setLightbox((l) => ({ ...l, index: (l.index + 1) % photos.length }));

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="admissions" className="admissions">
      <div className="container">
        <div className="admissions__inner">
          {/* Left: Text content */}
          <div>
            <span className="section-label admissions__section-label">Join Us</span>
            <h2 className="section-title admissions__title">Admissions</h2>
            <p className="admissions__content">{content}</p>

            {/* Process steps */}
            {steps && steps.length > 0 && (
              <div className="admissions__steps">
                {steps.map((step, i) => (
                  <div key={i} className="admissions__step">
                    <div className="admissions__step-num">{i + 1}</div>
                    <p className="admissions__step-text">{step}</p>
                  </div>
                ))}
              </div>
            )}

            <button className="admissions__cta" onClick={scrollToContact}>
              📋 Contact Admissions →
            </button>
          </div>

          {/* Right: Photos */}
          <div>
            {photos.length > 0 ? (
              <div className="admissions__photos">
                {photos.slice(0, 3).map((photo, index) => (
                  <div
                    key={photo.id}
                    className="admissions__photo-item"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt || 'Admissions photo'}
                      className="admissions__photo-img"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="admissions__photo-placeholder" style={{ height: '240px' }}>
                  <span>🏫</span>
                  <p>Campus photos will appear here</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="admissions__photo-placeholder" style={{ height: '160px' }}>
                    <span>📚</span>
                  </div>
                  <div className="admissions__photo-placeholder" style={{ height: '160px' }}>
                    <span>🎓</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {lightbox.open && photos.length > 0 && (
        <Lightbox
          images={photos}
          currentIndex={lightbox.index}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </section>
  );
}