import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Events.css';

// Format date nicely
function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return dateStr;
  }
}

export default function Events() {
  const { data } = useSchool();
  const { events } = data;

  return (
    <section id="events" className="events">
      <div className="container">
        <div className="events__header">
          <span className="section-label">Stay Informed</span>
          <h2 className="section-title">News & Events</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Stay up to date with the latest happenings, achievements, and upcoming events at Chandrasurya Academy.
          </p>
        </div>

        {events.length > 0 ? (
          <div className="events__grid">
            {events.map((event) => (
              <article key={event.id} className="events__card">
                {/* Event photo */}
                {event.photo ? (
                  <img
                    src={event.photo}
                    alt={event.title}
                    className="events__card-photo"
                  />
                ) : (
                  <div className="events__card-photo-placeholder">
                    <span className="events__card-emoji">📅</span>
                    <span>Event Photo</span>
                  </div>
                )}

                <div className="events__card-body">
                  <div className="events__card-date">
                    <span className="events__card-date-icon">📅</span>
                    {formatDate(event.date)}
                  </div>

                  <h3 className="events__card-title">{event.title}</h3>
                  <p className="events__card-desc">{event.description}</p>

                  <div className="events__card-tag">
                    📌 Chandrasurya Academy
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="events__empty">
            <p>📰 No events posted yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}