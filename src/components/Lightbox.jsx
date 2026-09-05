import { useEffect, useCallback } from 'react';
import '../styles/Lightbox.css';

/**
 * Lightbox - full screen photo viewer modal
 * Props:
 *   images: array of { src, alt }
 *   currentIndex: number
 *   onClose: fn
 *   onPrev: fn
 *   onNext: fn
 */
export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  // Close on Escape, navigate with arrow keys
  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [handleKey]);

  if (!images || images.length === 0) return null;
  const current = images[currentIndex];

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      {/* Prevent clicks on image from closing */}
      <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <img
          className="lightbox__image"
          src={current.src}
          alt={current.alt || 'Gallery photo'}
        />
        {current.alt && <p className="lightbox__caption">{current.alt}</p>}
      </div>

      {/* Navigation arrows */}
      {images.length > 1 && (
        <>
          <button
            className="lightbox__prev"
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            className="lightbox__next"
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Next image"
          >
            ›
          </button>
          <div className="lightbox__counter">
            {currentIndex + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
}