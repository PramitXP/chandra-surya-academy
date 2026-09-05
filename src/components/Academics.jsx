import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Academics.css';

const SUBJECT_ICONS = {
  'Mathematics': '📐',
  'Science & Technology': '🔬',
  'Language Arts': '📚',
  'Social Studies': '🌍',
  'Arts & Music': '🎨',
  'Physical Education': '⚽',
};

export default function Academics() {
  const { data } = useSchool();
  const { academics } = data;

  return (
    <section id="academics" className="academics">
      <div className="container">
        <div className="academics__header">
          <span className="section-label">What We Teach</span>
          <h2 className="section-title">Academic Programs</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A comprehensive curriculum designed to challenge, inspire, and prepare students for a rapidly changing world.
          </p>
        </div>

        <div className="academics__grid">
          {academics.map((subject, index) => {
            const icon = SUBJECT_ICONS[subject.title] || '📖';
            return (
              <div key={subject.id} className="academics__card">
                {/* Photo or placeholder */}
                {subject.photo ? (
                  <img
                    src={subject.photo}
                    alt={subject.title}
                    className="academics__card-photo"
                  />
                ) : (
                  <div
                    className="academics__card-photo-placeholder photo-placeholder"
                    style={{
                      background: `linear-gradient(135deg, hsl(${(index * 45) % 360}, 40%, 92%) 0%, hsl(${(index * 45) % 360}, 30%, 85%) 100%)`,
                    }}
                  >
                    <span style={{ fontSize: '3rem' }}>{icon}</span>
                  </div>
                )}

                <div className="academics__card-body">
                  <p className="academics__card-number">
                    {String(index + 1).padStart(2, '0')} / Subject
                  </p>
                  <h3 className="academics__card-title">{subject.title}</h3>
                  <p className="academics__card-desc">{subject.description}</p>
                  <div className="academics__card-footer">
                    <span>{icon}</span>
                    Explore Program
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}