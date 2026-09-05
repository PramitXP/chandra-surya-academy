import { useSchool } from '../context/SchoolContext.jsx';
import '../styles/Staff.css';

export default function Staff() {
  const { data } = useSchool();
  const { staff } = data;

  // Get initials for the avatar placeholder
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('');
  };

  return (
    <section id="staff" className="staff">
      <div className="container">
        <div className="staff__header">
          <span className="section-label">Our People</span>
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Our dedicated faculty and staff are the heart of Chandrasurya Academy, committed to nurturing every student's potential.
          </p>
        </div>

        <div className="staff__grid">
          {staff.map((member) => (
            <div key={member.id} className="staff__card">
              {/* Photo or initials avatar */}
              <div className="staff__photo-wrapper">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="staff__photo"
                  />
                ) : (
                  <div className="staff__photo-placeholder">
                    {getInitials(member.name)}
                  </div>
                )}
              </div>

              <h3 className="staff__name">{member.name}</h3>
              <span className="staff__title-badge">{member.title}</span>
              <p className="staff__bio">{member.bio}</p>

              {member.email && (
                <a href={`mailto:${member.email}`} className="staff__email">
                  <span>✉</span>
                  {member.email}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}