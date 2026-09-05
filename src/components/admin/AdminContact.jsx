import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

export default function AdminContact({ showToast }) {
  const { data, updateSection } = useSchool();
  const [local, setLocal] = useState({ ...data.contact });

  const { dragover, setDragover, handleDrop, handleChange, warning } = usePhotoUpload(
    (src) => setLocal((l) => ({ ...l, mapPhoto: src }))
  );

  const save = () => {
    updateSection('contact', local);
    showToast('Contact info saved!', 'success');
  };

  const field = (key, label, type = 'text') => (
    <div className="admin-form-group" key={key}>
      <label className="admin-label">{label}</label>
      <input
        type={type}
        className="admin-input"
        value={local[key] || ''}
        onChange={(e) => setLocal((l) => ({ ...l, [key]: e.target.value }))}
      />
    </div>
  );

  return (
    <div>
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">📞</span>
          School Contact Information
        </h3>

        {field('address', 'Address')}
        {field('phone', 'Phone Number', 'tel')}
        {field('email', 'Email Address', 'email')}
        {field('officeHours', 'Office Hours')}

        <hr style={{ border: 'none', borderTop: '1px solid var(--gray-200)', margin: '20px 0' }} />

        <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--primary-dark)', marginBottom: '16px' }}>
          Social Media Links
        </h4>

        {field('facebook', 'Facebook URL', 'url')}
        {field('twitter', 'Twitter/X URL', 'url')}
        {field('instagram', 'Instagram URL', 'url')}
        {field('tiktok', 'TikTok URL', 'url')}

        <button className="admin-btn admin-btn-primary" onClick={save}>
          💾 Save Contact Info
        </button>
      </div>

      {/* Map/Building Photo */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">🗺️</span>
          Map / Building Photo
        </h3>

        {local.mapPhoto && (
          <div style={{ marginBottom: '20px' }}>
            <img
              src={local.mapPhoto}
              alt="Map/building"
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px' }}
            />
            <button
              className="admin-btn admin-btn-danger admin-btn-sm"
              style={{ marginTop: '8px' }}
              onClick={() => setLocal((l) => ({ ...l, mapPhoto: null }))}
            >
              Remove Photo
            </button>
          </div>
        )}

        <div
          className={`admin-upload-area ${dragover ? 'dragover' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
          onDragLeave={() => setDragover(false)}
          onDrop={handleDrop}
        >
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} />
          <div className="admin-upload-icon">🗺️</div>
          <p className="admin-upload-text">Upload a map screenshot or building photo</p>
          <p className="admin-upload-hint">JPG, PNG, WEBP, GIF</p>
        </div>
        {warning && <p className="admin-warning">{warning}</p>}

        {local.mapPhoto && (
          <div style={{ marginTop: '12px' }}>
            <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={save}>
              💾 Save Photo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}