import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

function EventCard({ event, onUpdate, onDelete, onReorder, isFirst, isLast, showToast }) {
  const [local, setLocal] = useState({ ...event });

  const { handleChange, warning } = usePhotoUpload(
    (src) => {
      setLocal((l) => ({ ...l, photo: src }));
      onUpdate(event.id, { photo: src });
    }
  );

  const save = () => {
    onUpdate(event.id, {
      title: local.title,
      date: local.date,
      description: local.description,
    });
    showToast('Event updated!', 'success');
  };

  return (
    <div className="admin-item-card">
      <div className="admin-item-card__header">
        <span className="admin-item-card__title">📅 {local.title}</span>
        <div className="admin-item-card__actions">
          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onReorder(event.id, 'up')} disabled={isFirst}>↑</button>
          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onReorder(event.id, 'down')} disabled={isLast}>↓</button>
          <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => onDelete(event.id)}>Delete</button>
        </div>
      </div>

      <div className="admin-item-card__grid">
        <div>
          <div className="admin-form-group">
            <label className="admin-label">Event Title</label>
            <input
              type="text"
              className="admin-input"
              value={local.title}
              onChange={(e) => setLocal((l) => ({ ...l, title: e.target.value }))}
            />
          </div>
          <div className="admin-form-group">
            <label className="admin-label">Date</label>
            <input
              type="date"
              className="admin-input"
              value={local.date}
              onChange={(e) => setLocal((l) => ({ ...l, date: e.target.value }))}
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

        <div>
          <label className="admin-label">Event Photo</label>
          {local.photo ? (
            <div>
              <img src={local.photo} alt={local.title} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px', marginBottom: '8px' }} />
              <button
                className="admin-btn admin-btn-danger admin-btn-sm"
                onClick={() => {
                  setLocal((l) => ({ ...l, photo: null }));
                  onUpdate(event.id, { photo: null });
                }}
              >
                Remove Photo
              </button>
            </div>
          ) : (
            <div className="admin-upload-area" style={{ padding: '20px' }}>
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleChange} />
              <div className="admin-upload-icon" style={{ fontSize: '1.5rem' }}>📁</div>
              <p className="admin-upload-text" style={{ fontSize: '0.8rem' }}>Upload event photo</p>
            </div>
          )}
          {warning && <p className="admin-warning">{warning}</p>}
        </div>
      </div>
    </div>
  );
}

export default function AdminEvents({ showToast }) {
  const { data, addItem, deleteItem, updateItem, reorderItem } = useSchool();

  const addEvent = () => {
    addItem('events', {
      id: Date.now(),
      title: 'New Event',
      date: new Date().toISOString().split('T')[0],
      description: 'Enter event details here.',
      photo: null,
    });
    showToast('Event added!', 'success');
  };

  const handleDelete = (id) => {
    if (confirm('Delete this event?')) {
      deleteItem('events', id);
      showToast('Event deleted', 'info');
    }
  };

  return (
    <div>
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">📅</span>
          News & Events ({data.events.length})
        </h3>

        <div className="admin-items-list">
          {data.events.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              onUpdate={updateItem.bind(null, 'events')}
              onDelete={handleDelete}
              onReorder={reorderItem.bind(null, 'events')}
              isFirst={index === 0}
              isLast={index === data.events.length - 1}
              showToast={showToast}
            />
          ))}
        </div>

        <button className="admin-add-btn" onClick={addEvent} style={{ marginTop: '16px' }}>
          ＋ Add New Event
        </button>
      </div>
    </div>
  );
}