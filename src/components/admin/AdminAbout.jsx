import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

function MissionPointCard({ point, onUpdate, onDelete, onReorder, isFirst, isLast, showToast }) {
  const [local, setLocal] = useState({ ...point });

  const save = () => {
    onUpdate(point.id, { title: local.title, description: local.description });
    showToast('Mission point updated!', 'success');
  };

  return (
    <div className="admin-item-card">
      <div className="admin-item-card__header">
        <span className="admin-item-card__title">📌 {local.title || 'Untitled Point'}</span>
        <div className="admin-item-card__actions">
          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onReorder(point.id, 'up')} disabled={isFirst}>↑</button>
          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onReorder(point.id, 'down')} disabled={isLast}>↓</button>
          <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => onDelete(point.id)}>Delete</button>
        </div>
      </div>

      <div className="admin-form-group">
        <label className="admin-label">Point Title</label>
        <input
          type="text"
          className="admin-input"
          value={local.title}
          onChange={(e) => setLocal((l) => ({ ...l, title: e.target.value }))}
        />
      </div>

      <div className="admin-form-group">
        <label className="admin-label">Description</label>
        <textarea
          className="admin-textarea"
          value={local.description}
          onChange={(e) => setLocal((l) => ({ ...l, description: e.target.value }))}
        />
      </div>

      <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={save}>
        💾 Save
      </button>
    </div>
  );
}

export default function AdminAbout({ showToast }) {
  const { data, updateSection, addGalleryPhoto, deleteGalleryPhoto } = useSchool();
  const [local, setLocal] = useState({
    history: data.about.history,
    vision: data.about.vision,
  });

  const { dragover, setDragover, handleDrop, handleChange, warning } = usePhotoUpload(
    (src, name) => {
      const photo = { id: Date.now(), src, alt: name || 'Gallery photo' };
      addGalleryPhoto(photo);
      showToast('Photo added to gallery!', 'success');
    }
  );

  const save = () => {
    updateSection('about', { ...data.about, ...local });
    showToast('About section saved!', 'success');
  };

  // Mission point helpers
  const addMissionPoint = () => {
    const newPoint = { id: Date.now(), title: 'New Mission Point', description: 'Enter description here.' };
    updateSection('about', {
      ...data.about,
      missionPoints: [...(data.about.missionPoints || []), newPoint],
    });
    showToast('Mission point added!', 'success');
  };

  const updateMissionPoint = (id, updates) => {
    updateSection('about', {
      ...data.about,
      missionPoints: data.about.missionPoints.map((p) => p.id === id ? { ...p, ...updates } : p),
    });
  };

  const deleteMissionPoint = (id) => {
    if (confirm('Delete this mission point?')) {
      updateSection('about', {
        ...data.about,
        missionPoints: data.about.missionPoints.filter((p) => p.id !== id),
      });
      showToast('Mission point deleted', 'info');
    }
  };

  const reorderMissionPoint = (id, direction) => {
    const arr = [...(data.about.missionPoints || [])];
    const idx = arr.findIndex((p) => p.id === id);
    if (direction === 'up' && idx > 0) {
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
    } else if (direction === 'down' && idx < arr.length - 1) {
      [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
    }
    updateSection('about', { ...data.about, missionPoints: arr });
  };

  return (
    <div>
      {/* Text Content */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">📖</span>
          About Section – Text Content
        </h3>

        <div className="admin-form-group">
          <label className="admin-label">School History</label>
          <textarea
            className="admin-textarea"
            style={{ minHeight: '120px' }}
            value={local.history}
            onChange={(e) => setLocal((l) => ({ ...l, history: e.target.value }))}
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Vision Statement</label>
          <textarea
            className="admin-textarea"
            value={local.vision}
            onChange={(e) => setLocal((l) => ({ ...l, vision: e.target.value }))}
          />
        </div>

        <button className="admin-btn admin-btn-primary" onClick={save}>
          💾 Save About Section
        </button>
      </div>

      {/* Mission Points */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">🎯</span>
          Mission Points ({(data.about.missionPoints || []).length})
        </h3>

        <div className="admin-items-list">
          {(data.about.missionPoints || []).map((point, index) => (
            <MissionPointCard
              key={point.id}
              point={point}
              onUpdate={updateMissionPoint}
              onDelete={deleteMissionPoint}
              onReorder={reorderMissionPoint}
              isFirst={index === 0}
              isLast={index === data.about.missionPoints.length - 1}
              showToast={showToast}
            />
          ))}
        </div>

        <button className="admin-add-btn" onClick={addMissionPoint} style={{ marginTop: '16px' }}>
          ＋ Add Mission Point
        </button>
      </div>

      {/* Gallery Manager */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">📷</span>
          Photo Gallery
        </h3>

        {data.about.gallery.length > 0 && (
          <div className="admin-gallery-grid" style={{ marginBottom: '20px' }}>
            {data.about.gallery.map((photo) => (
              <div key={photo.id} className="admin-gallery-item">
                <img src={photo.src} alt={photo.alt} />
                <button
                  className="admin-gallery-item__remove"
                  onClick={() => {
                    deleteGalleryPhoto(photo.id);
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
          <p className="admin-upload-text">Drag & drop or click to add gallery photo</p>
          <p className="admin-upload-hint">JPG, PNG, WEBP, GIF</p>
        </div>
        {warning && <p className="admin-warning">{warning}</p>}

        <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '10px' }}>
          {data.about.gallery.length} photo{data.about.gallery.length !== 1 ? 's' : ''} in gallery
        </p>
      </div>
    </div>
  );
}