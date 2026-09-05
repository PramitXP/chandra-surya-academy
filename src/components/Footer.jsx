import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Footer.css';

const NAV_LINKS = [
  { label: 'Home', id: 'hero' },
  { label: 'About Us', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Our Staff', id: 'staff' },
  { label: 'News & Events', id: 'events' },
  { label: 'Admissions', id: 'admissions' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const { data } = useSchool();
  const { logo, contact } = data;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const socials = [
    { href: contact.facebook, label: 'FB', icon: 'f' },
    { href: contact.twitter, label: 'TW', icon: '𝕏' },
    { href: contact.instagram, label: 'IG', icon: '◎' },
    { href: contact.tiktok, label: 'TT', icon: '♪' },
  ].filter((s) => s.href);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand column */}
          <div className="footer__about">
            <div className="footer__brand">
              {logo.src ? (
                <img src={logo.src} alt={logo.alt} className="footer__logo-img" />
              ) : (
                <div className="footer__logo-fallback">{logo.text.charAt(0)}</div>
              )}
              <span className="footer__brand-name">{logo.text}</span>
            </div>
            <p className="footer__tagline">
              Nurturing curious minds and building tomorrow's leaders since 2060. Excellence in education, character in life.
            </p>
            {socials.length > 0 && (
              <div className="footer__socials">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer__social"
                    title={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div>
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <button className="footer__link" onClick={() => scrollTo(l.id)}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="footer__col-title">Contact Info</h4>
            <div className="footer__contact-info">
              <div className="footer__contact-item">
                <span className="footer__contact-icon">📍</span>
                <span>{contact.address}</span>
              </div>
              <div className="footer__contact-item">
                <span className="footer__contact-icon">📞</span>
                <span>{contact.phone}</span>
              </div>
              <div className="footer__contact-item">
                <span className="footer__contact-icon">✉️</span>
                <span>{contact.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} {logo.text}. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <button className="footer__bottom-link">Privacy Policy</button>
            <button className="footer__bottom-link">Terms of Use</button>
          </div>
        </div>
      </div>
    </footer>
  );
}