import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import AdminLogo from '../components/admin/AdminLogo.jsx';
import AdminHero from '../components/admin/AdminHero.jsx';
import AdminAbout from '../components/admin/AdminAbout.jsx';
import AdminAcademics from '../components/admin/AdminAcademics.jsx';
import AdminStaff from '../components/admin/AdminStaff.jsx';
import AdminEvents from '../components/admin/AdminEvents.jsx';
import AdminAdmissions from '../components/admin/AdminAdmissions.jsx';
import AdminContact from '../components/admin/AdminContact.jsx';
import AdminAccount from '../components/admin/AdminAccount.jsx';
import '../styles/Admin.css';

// Toast notification component
function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : 'ℹ️'}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

const SECTION_TITLES = {
  logo: 'School Logo',
  hero: 'Hero Section',
  about: 'About',
  academics: 'Academic Programs',
  staff: 'Staff Directory',
  events: 'News & Events',
  admissions: 'Admissions',
  contact: 'Contact Information',
  account: 'Account Settings',
};

/**
 * Admin page - protected dashboard for managing school website content.
 * Shows sidebar + content area with section editor.
 */
export default function Admin() {
  const [activeSection, setActiveSection] = useState('hero');
  const [toasts, setToasts] = useState([]);

  // Show a toast notification
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  // Render the active admin section
  const renderSection = () => {
    const props = { showToast };
    switch (activeSection) {
      case 'logo': return <AdminLogo {...props} />;
      case 'hero': return <AdminHero {...props} />;
      case 'about': return <AdminAbout {...props} />;
      case 'academics': return <AdminAcademics {...props} />;
      case 'staff': return <AdminStaff {...props} />;
      case 'events': return <AdminEvents {...props} />;
      case 'admissions': return <AdminAdmissions {...props} />;
      case 'contact': return <AdminContact {...props} />;
      case 'account': return <AdminAccount {...props} />;
      default: return <AdminHero {...props} />;
    }
  };

  return (
    <div className="admin">
      <AdminSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <div className="admin-main">
        {/* Top bar */}
        <div className="admin-topbar">
          <div>
            <h1 className="admin-topbar__title">{SECTION_TITLES[activeSection]}</h1>
            <p className="admin-topbar__breadcrumb">
              Dashboard → {SECTION_TITLES[activeSection]}
            </p>
          </div>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'var(--gray-100)',
              borderRadius: '8px',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              transition: 'background var(--transition)',
            }}
          >
            🌐 View Website
          </Link>
        </div>

        {/* Section content */}
        <div className="admin-content">
          {renderSection()}
        </div>
      </div>

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}