import { useSchool } from '../../context/SchoolContext.jsx';
import { useNavigate } from 'react-router-dom';

const MENU_ITEMS = [
  { id: 'logo', icon: '🖼️', label: 'School Logo' },
  { id: 'hero', icon: '🏠', label: 'Hero Section' },
  { id: 'about', icon: '📖', label: 'About' },
  { id: 'academics', icon: '🎓', label: 'Academics' },
  { id: 'staff', icon: '👥', label: 'Staff Directory' },
  { id: 'events', icon: '📅', label: 'News & Events' },
  { id: 'admissions', icon: '📋', label: 'Admissions' },
  { id: 'contact', icon: '📞', label: 'Contact' },
  { id: 'account', icon: '👤', label: 'Account Settings' },
];

export default function AdminSidebar({ activeSection, setActiveSection }) {
  const { data, logout } = useSchool();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="admin-sidebar">
      {/* Brand header */}
      <div className="admin-sidebar__header">
        <div className="admin-sidebar__brand">
          {data.logo.src ? (
            <img src={data.logo.src} alt="Logo" className="admin-sidebar__logo" />
          ) : (
            <div className="admin-sidebar__logo-fallback">
              {data.logo.text.charAt(0)}
            </div>
          )}
          <div>
            <div className="admin-sidebar__school-name">Chandrasurya Academy</div>
          </div>
        </div>
        <div className="admin-sidebar__subtitle">Admin Dashboard</div>
      </div>

      {/* Navigation */}
      <nav className="admin-sidebar__nav">
        <div className="admin-sidebar__section-label">Content Sections</div>
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`admin-sidebar__item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="admin-sidebar__item-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="admin-sidebar__footer">
        <button className="admin-sidebar__logout" onClick={handleLogout}>
          <span className="admin-sidebar__item-icon">🚪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}