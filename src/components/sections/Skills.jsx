import { useState } from 'react';
import { Monitor, Server, BarChart3, Wrench } from 'lucide-react';
import { skills } from '../../data/portfolio';
import { useInView } from '../../hooks';
import './Skills.css';

const tabList = [
  { key: 'frontend', label: 'Frontend', icon: Monitor, data: skills.frontend },
  { key: 'backend', label: 'Backend', icon: Server, data: skills.backend },
  { key: 'dataScience', label: 'Data Science', icon: BarChart3, data: skills.dataScience },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const [ref, inView] = useInView();
  const activeTabData = tabList.find(t => t.key === activeTab);
  const activeData = activeTabData ? activeTabData.data : [];

  return (
    <section className={'skills section-padding ' + (inView ? 'skills--visible' : '')} id="skills" ref={ref}>
      <div className="container">
        <div className="skills__header">
          <div>
            <p className="section-label">Technical Skills</p>
            <h2 className="section-title">
              What I <span style={{ color: 'var(--accent-cyan)' }}>work with</span>
            </h2>
          </div>
          <p className="skills__subtitle">
            4+ years of experience in web development, data science, and system engineering.
          </p>
        </div>

        <div className="skills__tabs">
          {tabList.map(function(t) {
            return (
              <button
                key={t.key}
                className={'skills__tab ' + (activeTab === t.key ? 'skills__tab--active' : '')}
                onClick={function() { setActiveTab(t.key); }}
              >
                <t.icon size={16} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="skills__bars">
          {activeData.map(function(skill, i) {
            return (
              <div key={skill.name} className="skills__bar-item" style={{ animationDelay: (i * 60) + 'ms' }}>
                <div className="skills__bar-header">
                  <span className="skills__bar-name">{skill.name}</span>
                  <span className="skills__bar-level mono">{skill.level}%</span>
                </div>
                <div className="skills__bar-track">
                  <div
                    className="skills__bar-fill"
                    style={{ width: inView ? skill.level + '%' : '0%', transitionDelay: (i * 60 + 200) + 'ms' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="skills__tools">
          <p className="section-label" style={{ marginBottom: '24px' }}>
            <Wrench size={14} /> Tools & Technologies
          </p>
          <div className="skills__tool-tags">
            {skills.tools.map(function(tool) {
              return <span key={tool} className="tag tag-cyan">{tool}</span>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
