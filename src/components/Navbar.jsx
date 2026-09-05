import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Navbar.css';

const NAV_LINKS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Staff', id: 'staff' },
  { label: 'News & Events', id: 'events' },
  { label: 'Admissions', id: 'admissions' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const { data } = useSchool();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id));
      let current = 'hero';
      sections.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) current = section.id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  const logo = data.logo;

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <div className="navbar__logo" onClick={() => scrollTo('hero')}>
          {logo.src ? (
            <img src={logo.src} alt={logo.alt} className="navbar__logo-img" />
          ) : (
            <div className="navbar__logo-fallback">
              {logo.text.charAt(0)}
            </div>
          )}
          <div className="navbar__logo-text">
            Chandrasurya Academy
            <span>Est. 2060</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="navbar__nav">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              className={`navbar__link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button className="navbar__cta" onClick={() => scrollTo('admissions')}>
            Apply Now
          </button>
          <button className="navbar__admin-btn" onClick={() => navigate('/login')}>
            🔐 Admin
          </button>
        </nav>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            className="navbar__mobile-link"
            onClick={() => scrollTo(link.id)}
          >
            {link.label}
          </button>
        ))}
        <button
          className="navbar__mobile-link"
          onClick={() => { navigate('/login'); setMenuOpen(false); }}
        >
          🔐 Admin Dashboard
        </button>
      </div>
    </header>
  );
}