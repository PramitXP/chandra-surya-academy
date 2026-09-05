import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Contact.css';

export default function Contact() {
  const { data } = useSchool();
  const { address, phone, email, officeHours, facebook, twitter, instagram, tiktok, mapPhoto } = data.contact;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    emailjs.init('PiQfNWcepMneoxB-3');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs.send(
      'service_gjumd4g',
      'template_0epjta7',
      {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }
    ).then(() => {
      setSubmitted(true);
      setSending(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }).catch(() => {
      setSending(false);
      alert('Something went wrong. Please try again.');
    });
  };

  const socialLinks = [
    { href: facebook, icon: 'f', label: 'Facebook' },
    { href: twitter, icon: '𝕏', label: 'Twitter/X' },
    { href: instagram, icon: '◎', label: 'Instagram' },
    { href: tiktok, icon: '♪', label: 'TikTok' },
  ].filter((s) => s.href);

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__header">
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We'd love to hear from you. Reach out with any questions about admissions, programs, or school life.
          </p>
        </div>

        <div className="contact__grid">
          {/* Form */}
          <div className="contact__form-wrapper">
            <h3 className="contact__form-title">Send us a Message</h3>

            {submitted ? (
              <div className="contact__success">
                ✅ Thank you for your message! We'll get back to you shortly.
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__label">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="contact__input"
                      placeholder=""
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label className="contact__label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="contact__input"
                      placeholder=""
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label className="contact__label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="contact__input"
                    placeholder=""
                    required
                  />
                </div>

                <div className="contact__field">
                  <label className="contact__label">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="contact__textarea"
                    placeholder=""
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="contact__submit"
                  disabled={sending}
                >
                  {sending ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="contact__info">
            <div>
              <h3 className="contact__info-title">School Information</h3>

              <div className="contact__info-items">
                <div className="contact__info-item">
                  <div className="contact__info-icon">📍</div>
                  <div>
                    <div className="contact__info-label">Address</div>
                    <div className="contact__info-value">{address}</div>
                  </div>
                </div>

                <div className="contact__info-item">
                  <div className="contact__info-icon">📞</div>
                  <div>
                    <div className="contact__info-label">Phone</div>
                    <div className="contact__info-value">{phone}</div>
                  </div>
                </div>

                <div className="contact__info-item">
                  <div className="contact__info-icon">✉️</div>
                  <div>
                    <div className="contact__info-label">Email</div>
                    <div className="contact__info-value">
                      <a href={`mailto:${email}`} style={{ color: 'var(--primary)' }}>{email}</a>
                    </div>
                  </div>
                </div>

                <div className="contact__info-item">
                  <div className="contact__info-icon">🕐</div>
                  <div>
                    <div className="contact__info-label">Office Hours</div>
                    <div className="contact__info-value">{officeHours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map/Building photo */}
            <div className="contact__map-photo">
              {mapPhoto ? (
                <img src={mapPhoto} alt="School location" className="contact__map-img" />
              ) : (
                <div className="contact__map-placeholder">
                  <span>🗺️</span>
                  <p>Map / building photo</p>
                </div>
              )}
            </div>

            {/* Social links */}
            {socialLinks.length > 0 && (
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
                  Follow Us
                </p>
                <div className="contact__socials">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact__social-link"
                      title={s.label}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}