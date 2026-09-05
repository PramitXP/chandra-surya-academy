import { useRef, useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';

const CLOUDINARY_CLOUD_NAME = 'daezrxxga';
const CLOUDINARY_UPLOAD_PRESET = 'chandra_surya_academy';

// Shared photo upload utility used across admin components
export function usePhotoUpload(onUploaded) {
  const [dragover, setDragover] = useState(false);
  const [warning, setWarning] = useState('');
  const [uploading, setUploading] = useState(false);

  const processFile = async (file) => {
    setWarning('');
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setWarning('Unsupported file type. Use JPG, PNG, WEBP, or GIF.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: formData }
      );

      const data = await response.json();
      if (data.secure_url) {
        onUploaded(data.secure_url, file.name);
      } else {
        setWarning('Upload failed. Please try again.');
      }
    } catch (error) {
      setWarning('Upload failed. Please check your connection.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragover(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleChange = (e) => {
    processFile(e.target.files[0]);
    e.target.value = '';
  };

  return { dragover, setDragover, handleDrop, handleChange, warning, uploading };
}

export default function AdminLogo({ showToast }) {
  const { data, updateSection } = useSchool();
  const { logo } = data;
  const [localLogo, setLocalLogo] = useState({ ...logo });
  const { dragover, setDragover, handleDrop, handleChange, warning, uploading } = usePhotoUpload(
    (src) => setLocalLogo((l) => ({ ...l, src }))
  );

  const save = () => {
    updateSection('logo', localLogo);
    showToast('Logo updated successfully!', 'success');
  };

  return (
    <div>
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">🖼️</span>
          School Logo
        </h3>

        {/* Current preview */}
        <div style={{ marginBottom: '24px' }}>
          <p className="admin-label">Current Logo Preview</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', background: 'var(--gray-100)', borderRadius: 'var(--border-radius)' }}>
            {localLogo.src ? (
              <img src={localLogo.src} alt="Logo" style={{ width: '64px', height: '64px', objectFit: 'contain', borderRadius: '8px' }} />
            ) : (
              <div style={{ width: '64px', height: '64px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem' }}>
                C
              </div>
            )}
            <div>
              <div style={{ fontWeight: 700, color: 'var(--primary-dark)' }}>Chandrasurya Academy</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Est. 2060</div>
            </div>
          </div>
        </div>

        {/* Alt text */}
        <div className="admin-form-group">
          <label className="admin-label">Logo Alt Text (Accessibility)</label>
          <input
            type="text"
            className="admin-input"
            value={localLogo.alt}
            onChange={(e) => setLocalLogo((l) => ({ ...l, alt: e.target.value }))}
          />
        </div>

        {/* Upload area */}
        <div className="admin-form-group">
          <label className="admin-label">Upload Logo Image</label>
          <div
            className={`admin-upload-area ${dragover ? 'dragover' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
            onDragLeave={() => setDragover(false)}
            onDrop={handleDrop}
          >
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} disabled={uploading} />
            <div className="admin-upload-icon">{uploading ? '⏳' : '📁'}</div>
            <p className="admin-upload-text">{uploading ? 'Uploading to Cloudinary...' : 'Drag & drop or click to upload'}</p>
            <p className="admin-upload-hint">JPG, PNG, WEBP, GIF</p>
          </div>
          {warning && <p className="admin-warning">{warning}</p>}
        </div>

        {localLogo.src && (
          <div style={{ marginBottom: '16px' }}>
            <div className="admin-photo-preview">
              <img src={localLogo.src} alt="Preview" />
              <button
                className="admin-photo-preview__remove"
                onClick={() => setLocalLogo((l) => ({ ...l, src: null }))}
              >
                ×
              </button>
            </div>
          </div>
        )}

        <button className="admin-btn admin-btn-primary" onClick={save} disabled={uploading}>
          💾 Save Logo
        </button>
      </div>
    </div>
  );
}
