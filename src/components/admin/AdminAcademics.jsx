import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

function SubjectCard({ subject, onUpdate, onDelete, onReorder, isFirst, isLast, showToast }) {
  const [local, setLocal] = useState({ ...subject });

  const { handleChange, warning } = usePhotoUpload(
    (src) => {
      const updated = { ...local, photo: src };
      setLocal(updated);
      onUpdate(subject.id, { photo: src });
    }
  );

  const saveText = () => {
    onUpdate(subject.id, { title: local.title, description: local.description });
    showToast('Subject updated!', 'success');
  };

  return (
    <div className="admin-item-card">
      <div className="admin-item-card__header">
        <span className="admin-item-card__title">📚 {local.title || 'Untitled Subject'}</span>
        <div className="admin-item-card__actions">
          <button
            className="admin-btn admin-btn-ghost admin-btn-sm"
            onClick={() => onReorder(subject.id, 'up')}
            disabled={isFirst}
            title="Move up"
          >
            ↑
          </button>
          <button
            className="admin-btn admin-btn-ghost admin-btn-sm"
            onClick={() => onReorder(subject.id, 'down')}
            disabled={isLast}
            title="Move down"
          >
            ↓
          </button>
          <button
            className="admin-btn admin-btn-danger admin-btn-sm"
            onClick={() => onDelete(subject.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="admin-item-card__grid">
        <div>
          <div className="admin-form-group">
            <label className="admin-label">Subject Title</label>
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
          <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={saveText}>
            💾 Save
          </button>
        </div>

        <div>
          <label className="admin-label">Subject Photo</label>
          {local.photo ? (
            <div style={{ marginBottom: '12px' }}>
              <img src={local.photo} alt={local.title} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' }} />
              <button
                className="admin-btn admin-btn-danger admin-btn-sm"
                style={{ marginTop: '8px' }}
                onClick={() => {
                  setLocal((l) => ({ ...l, photo: null }));
                  onUpdate(subject.id, { photo: null });
                }}
              >
                Remove Photo
              </button>
            </div>
          ) : (
            <div className="admin-upload-area" style={{ padding: '20px' }}>
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} />
              <div className="admin-upload-icon" style={{ fontSize: '1.5rem' }}>📁</div>
              <p className="admin-upload-text" style={{ fontSize: '0.8rem' }}>Upload photo</p>
            </div>
          )}
          {warning && <p className="admin-warning">{warning}</p>}
        </div>
      </div>
    </div>
  );
}

export default function AdminAcademics({ showToast }) {
  const { data, addItem, deleteItem, updateItem, reorderItem } = useSchool();

  const addSubject = () => {
    const id = Date.now();
    addItem('academics', {
      id,
      title: 'New Subject',
      description: 'Enter a description for this subject.',
      photo: null,
    });
    showToast('Subject added!', 'success');
  };

  const handleDelete = (id) => {
    if (confirm('Delete this subject?')) {
      deleteItem('academics', id);
      showToast('Subject deleted', 'info');
    }
  };

  return (
    <div>
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">🎓</span>
          Academic Programs ({data.academics.length})
        </h3>

        <div className="admin-items-list">
          {data.academics.map((subject, index) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              onUpdate={updateItem.bind(null, 'academics')}
              onDelete={handleDelete}
              onReorder={reorderItem.bind(null, 'academics')}
              isFirst={index === 0}
              isLast={index === data.academics.length - 1}
              showToast={showToast}
            />
          ))}
        </div>

        <button className="admin-add-btn" onClick={addSubject} style={{ marginTop: '16px' }}>
          ＋ Add New Subject
        </button>
      </div>
    </div>
  );
}