import { Code2, BarChart3, Network, Users } from 'lucide-react';
import { profile, certifications } from '../../data/portfolio';
import { useInView } from '../../hooks';
import './About.css';

const highlights = [
  { icon: Code2, label: 'Software & System Developer', desc: '4+ years building scalable web applications and systems using Python, JavaScript, React, Django, and modern frameworks. Experienced in full-stack, mobile, and AI integration.' },
  { icon: BarChart3, label: 'Data Scientist & ML Practitioner', desc: 'Hands-on experience in data analysis, visualization, and machine learning. Skilled in Power BI, Pandas, NumPy, and Scikit-learn for building predictive models and AI solutions.' },
  { icon: Network, label: 'Networking & IT Support', desc: 'Practical experience in networking technology, system configuration, and IT support. CCNA trained with hands-on experience at World Vision ensuring reliable network operations.' },
  { icon: Users, label: 'Leader & Team Player', desc: 'Serving in church eldership, GDG Social Media Lead, and academic team leader. Proven in managing fundraising, projects, and driving community engagement.' },
];

const colorMap = {
  cyan: 'var(--accent-cyan)',
  green: 'var(--accent-green)',
  purple: 'var(--accent-purple)',
  orange: 'var(--accent-orange)',
};

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section className={`about section-padding ${inView ? 'about--visible' : ''}`} id="about" ref={ref}>
      <div className="container">
        <div className="about__grid">
          {/* Left: Text */}
          <div className="about__text">
            <p className="section-label">About Me</p>
            <h2 className="section-title about__title">
              I hack things<br />
              <span style={{ color: 'var(--accent-cyan)' }}>to build them</span><br />
              better.
            </h2>
            <p className="about__bio">
              {profile.bio}
            </p>
            <p className="about__bio">
              Beyond coding, I serve in church leadership roles including eldership, deaconry, and treasury,
              where I manage fundraising projects and acquisitions. As Social Media Lead for Google Developer
              Group (GDG), I coordinate community engagement and outreach. I believe in leading with
              commitment, integrity, and strategic focus in everything I do.
            </p>

            {/* Highlights */}
            <div className="about__highlights">
              {highlights.map(h => (
                <div key={h.label} className="about__highlight">
                  <div className="about__highlight-icon">
                    <h.icon size={18} />
                  </div>
                  <div>
                    <p className="about__highlight-label">{h.label}</p>
                    <p className="about__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo + certs */}
          <div className="about__right">
            {/* Avatar placeholder */}
            <div className="about__avatar-wrap">
              <div className="about__avatar">
                <div className="about__avatar-inner">
                  <Network size={56} style={{ color: 'var(--accent-cyan)', opacity: 0.8 }} />
                  <p className="mono" style={{ color: 'var(--accent-cyan)', fontSize: '12px', marginTop: 8 }}>
                     {profile.name.split(' ')[0]}
                   </p>
                </div>
              </div>
              <div className="about__avatar-ring about__avatar-ring--1" />
              <div className="about__avatar-ring about__avatar-ring--2" />
              {/* Floating badge */}
              <div className="about__avatar-badge">
                <span style={{ color: 'var(--accent-green)', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>
                  ● OPEN TO WORK
                </span>
              </div>
            </div>

            {/* Certifications */}
            <div className="about__certs">
              <p className="section-label" style={{ marginBottom: '20px' }}>Certifications</p>
              <div className="about__cert-list">
                {certifications.map(cert => (
                  <div key={cert.name} className="about__cert">
                    <div
                      className="about__cert-badge"
                      style={{ color: colorMap[cert.color], borderColor: `${colorMap[cert.color]}40`, background: `${colorMap[cert.color]}08` }}
                    >
                      {cert.badge}
                    </div>
                    <div>
                      <p className="about__cert-name">{cert.name}</p>
                      <p className="about__cert-meta">{cert.issuer} · {cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
