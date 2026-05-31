import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experience, leadership } from '../../data/portfolio';
import { useInView } from '../../hooks';
import './Experience.css';

const leadershipIcons = {
  heart: '❤️',
  users: '👥',
  book: '📖',
};

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section className={`experience section-padding ${inView ? 'experience--visible' : ''}`} id="experience" ref={ref}>
      <div className="container">
        <div className="experience__grid">
          {/* Work experience */}
          <div>
            <p className="section-label">Work History</p>
            <h2 className="section-title" style={{ marginBottom: '48px' }}>
              Experience
            </h2>
            <div className="experience__timeline">
              {experience.map((exp, i) => (
                <div key={i} className="experience__item">
                  <div className="experience__dot" />
                  <div className="experience__card card">
                    <div className="experience__card-header">
                      <div>
                        <h3 className="experience__title display">{exp.title}</h3>
                        <p className="experience__company">{exp.company}</p>
                      </div>
                      <div className="experience__meta">
                        <span className="experience__type tag tag-cyan">{exp.type}</span>
                        <span className="experience__period mono">
                          <Calendar size={12} /> {exp.period}
                        </span>
                      </div>
                    </div>
                    <p className="experience__desc">{exp.description}</p>
                    <ul className="experience__highlights">
                      {exp.highlights.map((h, j) => (
                        <li key={j}>
                          <CheckCircle2 size={14} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership */}
          <div>
            <p className="section-label">Community</p>
            <h2 className="section-title" style={{ marginBottom: '48px' }}>
              Leadership
            </h2>
            <div className="experience__leadership">
              {leadership.map((item, i) => (
                <div key={i} className="leadership-card card">
                  <div className="leadership-card__icon">{leadershipIcons[item.icon]}</div>
                  <div>
                    <h3 className="leadership-card__role display">{item.role}</h3>
                    <p className="leadership-card__org">{item.org}</p>
                    <p className="leadership-card__period mono">
                      <Calendar size={11} /> {item.period}
                    </p>
                    <p className="leadership-card__desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
