import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

export default function AdminHero({ showToast }) {
  const { data, updateSection } = useSchool();
  const [local, setLocal] = useState({ ...data.hero });

  const { dragover, setDragover, handleDrop, handleChange, warning } = usePhotoUpload(
    (src) => setLocal((l) => ({ ...l, backgroundImage: src }))
  );

  const save = () => {
    updateSection('hero', local);
    showToast('Hero section updated!', 'success');
  };

  const field = (key, label, isTextarea = false) => (
    <div className="admin-form-group" key={key}>
      <label className="admin-label">{label}</label>
      {isTextarea ? (
        <textarea
          className="admin-textarea"
          value={local[key]}
          onChange={(e) => setLocal((l) => ({ ...l, [key]: e.target.value }))}
        />
      ) : (
        <input
          type="text"
          className="admin-input"
          value={local[key]}
          onChange={(e) => setLocal((l) => ({ ...l, [key]: e.target.value }))}
        />
      )}
    </div>
  );

  return (
    <div>
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">🏠</span>
          Hero Section
        </h3>

        {field('motto', 'School Motto')}
        {field('welcomeMessage', 'Welcome Message', true)}

        {/* Background Image */}
        <div className="admin-form-group">
          <label className="admin-label">Background Image</label>
          <div
            className={`admin-upload-area ${dragover ? 'dragover' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
            onDragLeave={() => setDragover(false)}
            onDrop={handleDrop}
          >
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} />
            <div className="admin-upload-icon">🖼️</div>
            <p className="admin-upload-text">Drag & drop hero background image</p>
            <p className="admin-upload-hint">Recommended: wide landscape photo (1920×1080+)</p>
          </div>
          {warning && <p className="admin-warning">{warning}</p>}
        </div>

        {local.backgroundImage && (
          <div className="admin-form-group">
            <div className="admin-photo-preview">
              <img src={local.backgroundImage} alt="Hero background preview" />
              <button
                className="admin-photo-preview__remove"
                onClick={() => setLocal((l) => ({ ...l, backgroundImage: null }))}
              >
                ×
              </button>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '6px' }}>
              Current hero background image
            </p>
          </div>
        )}

        <button className="admin-btn admin-btn-primary" onClick={save}>
          💾 Save Hero Section
        </button>
      </div>

      {/* Live Preview */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">👁️</span>
          Preview
        </h3>
        <div
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
            padding: '48px 40px',
            background: local.backgroundImage
              ? `linear-gradient(rgba(15,35,71,0.8), rgba(26,58,107,0.7)), url(${local.backgroundImage}) center/cover`
              : 'linear-gradient(135deg, #0f2347 0%, #1a3a6b 60%, #2a5298 100%)',
            color: 'white',
          }}
        >
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(244,197,99,0.8)', marginBottom: '12px' }}>
            Premier School of Excellence
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, marginBottom: '12px' }}>
            Chandrasurya Academy
          </h2>
          <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: 'rgba(255,255,255,0.75)', marginBottom: '16px', borderLeft: '3px solid #e8a020', paddingLeft: '16px' }}>
            "{local.motto}"
          </p>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)', maxWidth: '500px', lineHeight: 1.7 }}>
            {local.welcomeMessage}
          </p>
        </div>
      </div>
    </div>
  );
}