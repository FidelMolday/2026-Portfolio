import { Link } from 'react-router-dom';
import { ArrowRight, Github, ExternalLink, Star, GitFork } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { useInView } from '../../hooks';
import './ProjectsPreview.css';

const colorMap = {
  cyan: 'var(--accent-cyan)',
  green: 'var(--accent-green)',
  purple: 'var(--accent-purple)',
  orange: 'var(--accent-orange)',
};

const tagMap = {
  cyan: 'tag-cyan',
  green: 'tag-green',
  purple: 'tag-purple',
  orange: 'tag-orange',
};

const featured = projects.filter(p => p.featured);

export default function ProjectsPreview() {
  const [ref, inView] = useInView();

  return (
    <section className={`projects-preview section-padding ${inView ? 'projects-preview--visible' : ''}`} id="projects" ref={ref}>
      <div className="container">
        <div className="projects-preview__header">
          <div>
            <p className="section-label">Featured Projects</p>
            <h2 className="section-title">
              Things I've <span style={{ color: 'var(--accent-cyan)' }}>built</span>
            </h2>
          </div>
          <Link to="/projects" className="btn btn-outline">
            All Projects <ArrowRight size={16} />
          </Link>
        </div>

        <div className="projects-preview__grid">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const accentColor = colorMap[project.color];

  return (
    <div
      className="project-card card"
      style={{ '--accent': accentColor, animationDelay: `${index * 120}ms` }}
    >
      {/* Top bar */}
      <div className="project-card__top">
        <div className="project-card__meta">
          <span className={`tag ${tagMap[project.color]}`}>{project.category}</span>
          <span className={`project-card__status project-card__status--${project.status.toLowerCase().replace(' ', '-')}`}>
            ● {project.status}
          </span>
        </div>
        <div className="project-card__actions">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="project-card__icon-btn">
              <Github size={16} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="project-card__icon-btn">
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Accent line */}
      <div className="project-card__line" style={{ background: accentColor }} />

      {/* Content */}
      <h3 className="project-card__title display">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>

      {/* Tags */}
      <div className="project-card__tags">
        {project.tech.slice(0, 4).map(t => (
          <span key={t} className="project-card__tech mono">{t}</span>
        ))}
        {project.tech.length > 4 && (
          <span className="project-card__tech mono">+{project.tech.length - 4}</span>
        )}
      </div>

      {/* Stats */}
      <div className="project-card__stats">
        <span className="project-card__stat">
          <Star size={12} /> {project.stats.stars}
        </span>
        <span className="project-card__stat">
          <GitFork size={12} /> {project.stats.forks}
        </span>
        <span className="project-card__year mono">{project.year}</span>
      </div>
    </div>
  );
}
