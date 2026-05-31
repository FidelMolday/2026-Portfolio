import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Star, GitFork, ArrowLeft, Search } from 'lucide-react';
import { projects } from '../data/portfolio';
import './Projects.css';

const categories = ['All', ...new Set(projects.map(p => p.category))];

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

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = projects.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="projects-page">
      {/* Hero */}
      <div className="projects-page__hero grid-bg">
        <div className="container">
          <Link to="/" className="projects-page__back mono">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <p className="section-label" style={{ marginTop: '32px' }}>Portfolio</p>
          <h1 className="section-title projects-page__title display">
            All <span style={{ color: 'var(--accent-cyan)' }}>Projects</span>
          </h1>
            <p className="projects-page__subtitle">
              A curated collection of software projects, published works, and community initiatives.
            </p>
        </div>
      </div>

      <div className="container">
        {/* Filters */}
        <div className="projects-page__controls">
          <div className="projects-page__filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`projects-page__filter ${activeCategory === cat ? 'projects-page__filter--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="projects-page__search">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="projects-page__search-input"
            />
          </div>
        </div>

        {/* Count */}
        <p className="projects-page__count mono">
          Showing <span style={{ color: 'var(--accent-cyan)' }}>{filtered.length}</span> projects
        </p>

        {/* Grid */}
        <div className="projects-page__grid">
          {filtered.map(project => (
            <div
              key={project.id}
              className="project-full-card card"
              style={{ '--accent': colorMap[project.color] }}
              onClick={() => setSelected(project)}
            >
              {/* Status */}
              <div className="project-full-card__top">
                <span className={`tag ${tagMap[project.color]}`}>{project.category}</span>
                <span className={`project-card-status project-card-status--${project.status.toLowerCase().replace(' ', '-')}`}>
                  ● {project.status}
                </span>
              </div>
              <div className="project-full-card__accent" style={{ background: colorMap[project.color] }} />
              <h3 className="project-full-card__title display">{project.title}</h3>
              <p className="project-full-card__year mono">{project.year}</p>
              <p className="project-full-card__desc">{project.description}</p>

              <div className="project-full-card__tech">
                {project.tech.map(t => (
                  <span key={t} className="project-full-card__tag mono">{t}</span>
                ))}
              </div>

              <div className="project-full-card__footer">
                <div className="project-full-card__stats">
                  <span><Star size={12} /> {project.stats.stars}</span>
                  <span><GitFork size={12} /> {project.stats.forks}</span>
                </div>
                <div className="project-full-card__actions" onClick={e => e.stopPropagation()}>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="project-card__icon-btn">
                      <Github size={15} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live" className="project-card__icon-btn">
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="projects-page__empty">
            <p className="mono" style={{ color: 'var(--text-muted)' }}>
              // No projects found matching "{search}"
            </p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="project-modal" onClick={() => setSelected(null)}>
          <div className="project-modal__panel" onClick={e => e.stopPropagation()}>
            <button className="project-modal__close" onClick={() => setSelected(null)}>✕</button>

            <div className="project-modal__header">
              <span className={`tag ${tagMap[selected.color]}`}>{selected.category}</span>
              <span className={`project-card-status project-card-status--${selected.status.toLowerCase().replace(' ', '-')}`}>
                ● {selected.status}
              </span>
            </div>

            <div className="project-modal__accent" style={{ background: colorMap[selected.color] }} />
            <h2 className="project-modal__title display">{selected.title}</h2>
            <p className="project-modal__year mono">{selected.year}</p>
            <p className="project-modal__desc">{selected.longDescription}</p>

            <div>
              <p className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.1em' }}>
                // TECH STACK
              </p>
              <div className="project-modal__tech">
                {selected.tech.map(t => (
                  <span key={t} className="tag tag-cyan">{t}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.1em' }}>
                // TAGS
              </p>
              <div className="project-modal__tech">
                {selected.tags.map(t => (
                  <span key={t} className={`tag tag-${selected.color}`}>{t}</span>
                ))}
              </div>
            </div>

            <div className="project-modal__stats">
              <div className="project-modal__stat">
                <span className="display" style={{ fontSize: '24px', color: colorMap[selected.color] }}>{selected.stats.stars}</span>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>GitHub Stars</span>
              </div>
              <div className="project-modal__stat">
                <span className="display" style={{ fontSize: '24px', color: colorMap[selected.color] }}>{selected.stats.forks}</span>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Forks</span>
              </div>
              <div className="project-modal__stat">
                <span className="display" style={{ fontSize: '24px', color: colorMap[selected.color] }}>{selected.stats.issues}</span>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Open Issues</span>
              </div>
            </div>

            <div className="project-modal__actions">
              {selected.github && (
                <a href={selected.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <Github size={16} /> View on GitHub
                </a>
              )}
              {selected.live && (
                <a href={selected.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
