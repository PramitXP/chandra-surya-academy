import { useState } from 'react';
import { useSchool } from '../../context/SchoolContext.jsx';
import { auth } from '../../firebase.js';
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';

export default function AdminAccount({ showToast }) {
  const { data, updateSection } = useSchool();
  const [localName, setLocalName] = useState(data.account?.adminName || 'Admin');
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const saveName = () => {
    updateSection('account', {
      ...data.account,
      adminName: localName,
    });
    showToast('Name updated successfully!', 'success');
  };

  const changePassword = async () => {
    setError('');

    if (passwords.newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      if (!user) {
        setError('No user logged in.');
        setLoading(false);
        return;
      }

      // Re-authenticate first
      const credential = EmailAuthProvider.credential(
        user.email,
        passwords.currentPassword
      );
      await reauthenticateWithCredential(user, credential);

      // Update password
      await updatePassword(user, passwords.newPassword);

      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('Password changed successfully!', 'success');
    } catch (error) {
      console.error('Password change error:', error.code);
      if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        setError('Current password is incorrect.');
      } else if (error.code === 'auth/weak-password') {
        setError('New password is too weak. Use at least 6 characters.');
      } else if (error.code === 'auth/requires-recent-login') {
        setError('Please log out and log back in before changing your password.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Admin Name */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">👤</span>
          Admin Profile
        </h3>

        <div className="admin-form-group">
          <label className="admin-label">Admin Name</label>
          <input
            type="text"
            className="admin-input"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Email</label>
          <input
            type="text"
            className="admin-input"
            value={auth.currentUser?.email || ''}
            disabled
            style={{ opacity: 0.6, cursor: 'not-allowed' }}
          />
          <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '4px' }}>
            Email cannot be changed here. Contact Firebase console to update.
          </p>
        </div>

        <button className="admin-btn admin-btn-primary" onClick={saveName}>
          💾 Save Name
        </button>
      </div>

      {/* Change Password */}
      <div className="admin-card">
        <h3 className="admin-card__title">
          <span className="admin-card__title-icon">🔐</span>
          Change Password
        </h3>

        {error && (
          <div style={{ background: '#fdecea', border: '1px solid #f5c6cb', color: '#c0392b', padding: '12px 16px', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '16px' }}>
            ⚠️ {error}
          </div>
        )}

        <div className="admin-form-group">
          <label className="admin-label">Current Password</label>
          <input
            type="password"
            className="admin-input"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
            placeholder="Enter current password"
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">New Password</label>
          <input
            type="password"
            className="admin-input"
            value={passwords.newPassword}
            onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
            placeholder="Enter new password (min 6 characters)"
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Confirm New Password</label>
          <input
            type="password"
            className="admin-input"
            value={passwords.confirmPassword}
            onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))}
            placeholder="Confirm new password"
          />
        </div>

        <button
          className="admin-btn admin-btn-primary"
          onClick={changePassword}
          disabled={loading}
        >
          {loading ? '⏳ Changing...' : '🔐 Change Password'}
        </button>
      </div>
    </div>
  );
}