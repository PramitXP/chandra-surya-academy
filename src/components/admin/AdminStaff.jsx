import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { usePhotoUpload } from './AdminLogo.jsx';

function StaffCard({ member, onUpdate, onDelete, onReorder, isFirst, isLast, showToast }) {
  const [local, setLocal] = useState({ ...member });

  const { handleChange, warning } = usePhotoUpload(
    (src) => {
      setLocal((l) => ({ ...l, photo: src }));
      onUpdate(member.id, { photo: src });
    }
  );

  const save = () => {
    onUpdate(member.id, {
      name: local.name,
      title: local.title,
      bio: local.bio,
      email: local.email,
    });
    showToast('Staff member updated!', 'success');
  };

  const getInitials = (name) => name.split(' ').map((n) => n[0]).slice(0, 2).join('');

  return (
    <div className="admin-item-card">
      <div className="admin-item-card__header">
        <span className="admin-item-card__title">👤 {local.name}</span>
        <div className="admin-item-card__actions">
          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onReorder(member.id, 'up')} disabled={isFirst}>↑</button>
          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onReorder(member.id, 'down')} disabled={isLast}>↓</button>
          <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => onDelete(member.id)}>Delete</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '20px', alignItems: 'start' }}>
        {/* Photo */}
        <div style={{ textAlign: 'center' }}>
          {local.photo ? (
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <img
                src={local.photo}
                alt={local.name}
                className="admin-photo-circle"
              />
              <button
                style={{ position: 'absolute', top: '-4px', right: '-4px', width: '20px', height: '20px', borderRadius: '50%', background: '#c0392b', color: 'white', border: 'none', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onClick={() => {
                  setLocal((l) => ({ ...l, photo: null }));
                  onUpdate(member.id, { photo: null });
                }}
              >
                ×
              </button>
            </div>
          ) : (
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.3rem',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {getInitials(local.name)}
            </div>
          )}
          <label
            style={{ display: 'block', marginTop: '8px', fontSize: '0.75rem', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
          >
            Change Photo
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleChange}
              style={{ display: 'none' }}
            />
          </label>
          {warning && <p className="admin-warning" style={{ fontSize: '0.7rem' }}>{warning}</p>}
        </div>

        {/* Fields */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
            <div className="admin-form-group" style={{ margin: 0 }}>
              <label className="admin-label">Full Name</label>
              <input
                type="text"
                className="admin-input"
                value={local.name}
                onChange={(e) => setLocal((l) => ({ ...l, name: e.target.value }))}
              />
            </div>
            <div className="admin-form-group" style={{ margin: 0 }}>
              <label className="admin-label">Job Title</label>
              <input
                type="text"
                className="admin-input"
                value={local.title}
                onChange={(e) => setLocal((l) => ({ ...l, title: e.target.value }))}
              />
            </div>
          </div>
          <div className="admin-form-group">
            <label className="admin-label">Short Bio</label>
            <textarea
              className="admin-textarea"
              style={{ minHeight: '70px' }}
              value={local.bio}
              onChange={(e) => setLocal((l) => ({ ...l, bio: e.target.value }))}
            />
          </div>
          <div className="admin-form-group">
            <label className="admin-label">Email (optional)</label>
            <input
              type="email"
              className="admin-input"
              value={local.email}
              onChange={(e) => setLocal((l) => ({ ...l, email: e.target.value }))}
            />
          </div>
          <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={save}>
            💾 Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminStaff({ showToast }) {
  const { data, addItem, deleteItem, updateItem, reorderItem } = useSchool();

  const addMember = () => {
    addItem('staff', {
      id: Date.now(),
      name: 'New Staff Member',
      title: 'Staff',
      bio: 'Enter a short bio here.',
      email: '',
      photo: null,
    });
    showToast('Staff member added!', 'success');
  };

  const handleDelete = (id) => {
    if (confirm('Delete this staff member?')) {
      deleteItem('staff', id);
      showToast('Staff member removed', 'info');
    }
  };

  return (
    <div>
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">👥</span>
          Staff Directory ({data.staff.length} members)
        </h3>

        <div className="admin-items-list">
          {data.staff.map((member, index) => (
            <StaffCard
              key={member.id}
              member={member}
              onUpdate={updateItem.bind(null, 'staff')}
              onDelete={handleDelete}
              onReorder={reorderItem.bind(null, 'staff')}
              isFirst={index === 0}
              isLast={index === data.staff.length - 1}
              showToast={showToast}
            />
          ))}
        </div>

        <button className="admin-add-btn" onClick={addMember} style={{ marginTop: '16px' }}>
          ＋ Add Staff Member
        </button>
      </div>
    </div>
  );
}