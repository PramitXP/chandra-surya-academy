import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

export default function AdminAdmissions({ showToast }) {
  const { data, updateSection, addAdmissionsPhoto, deleteAdmissionsPhoto } = useSchool();
  const [localContent, setLocalContent] = useState(data.admissions.content);
  const [localSteps, setLocalSteps] = useState([...data.admissions.process]);

  const { dragover, setDragover, handleDrop, handleChange, warning } = usePhotoUpload(
    (src, name) => {
      addAdmissionsPhoto({ id: Date.now(), src, alt: name || 'Admissions photo' });
      showToast('Photo added!', 'success');
    }
  );

  const saveText = () => {
    updateSection('admissions', {
      ...data.admissions,
      content: localContent,
      process: localSteps,
    });
    showToast('Admissions content saved!', 'success');
  };

  const updateStep = (index, val) => {
    setLocalSteps((steps) => steps.map((s, i) => (i === index ? val : s)));
  };

  const addStep = () => setLocalSteps((s) => [...s, '']);

  const removeStep = (index) => setLocalSteps((s) => s.filter((_, i) => i !== index));

  return (
    <div>
      {/* Text Content */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">📋</span>
          Admissions Content
        </h3>

        <div className="admin-form-group">
          <label className="admin-label">Main Content</label>
          <textarea
            className="admin-textarea"
            style={{ minHeight: '120px' }}
            value={localContent}
            onChange={(e) => setLocalContent(e.target.value)}
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Application Process Steps</label>
          <div className="admin-process-list">
            {localSteps.map((step, i) => (
              <div key={i} className="admin-process-item">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', width: '20px', flexShrink: 0 }}>{i + 1}.</span>
                <input
                  type="text"
                  className="admin-input"
                  value={step}
                  onChange={(e) => updateStep(i, e.target.value)}
                />
                <button
                  className="admin-btn admin-btn-danger admin-btn-sm"
                  onClick={() => removeStep(i)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            className="admin-btn admin-btn-ghost admin-btn-sm"
            onClick={addStep}
            style={{ marginTop: '8px' }}
          >
            ＋ Add Step
          </button>
        </div>

        <button className="admin-btn admin-btn-primary" onClick={saveText}>
          💾 Save Admissions Content
        </button>
      </div>

      {/* Photos */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">📷</span>
          Admissions Photos
        </h3>

        {data.admissions.photos.length > 0 && (
          <div className="admin-gallery-grid" style={{ marginBottom: '20px' }}>
            {data.admissions.photos.map((photo) => (
              <div key={photo.id} className="admin-gallery-item">
                <img src={photo.src} alt={photo.alt} />
                <button
                  className="admin-gallery-item__remove"
                  onClick={() => {
                    deleteAdmissionsPhoto(photo.id);
                    showToast('Photo removed', 'info');
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          className={`admin-upload-area ${dragover ? 'dragover' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
          onDragLeave={() => setDragover(false)}
          onDrop={handleDrop}
        >
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} />
          <div className="admin-upload-icon">📁</div>
          <p className="admin-upload-text">Drag & drop or click to add photo</p>
          <p className="admin-upload-hint">JPG, PNG, WEBP, GIF · Max 2MB recommended</p>
        </div>
        {warning && <p className="admin-warning">{warning}</p>}
      </div>
    </div>
  );
}