import { useEffect, useRef } from 'react';
import { ArrowDownRight, Github, Linkedin, Twitter, Coffee, MapPin, Zap } from 'lucide-react';
import { profile, stats } from '../../data/portfolio';
import { useTypingEffect } from '../../hooks';
import './Hero.css';

const typingWords = [
  'Software Developer',
  'Data Scientist',
  'Networking Expert',
  'Full-Stack Engineer',
  'Problem Solver',
];

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: profile.twitter, label: 'Twitter' },
  { icon: Coffee, href: profile.buymeacoffee, label: 'Buy me a coffee' },
];

export default function Hero() {
  const typed = useTypingEffect(typingWords, 75, 2200);
  const canvasRef = useRef(null);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.width = canvas.offsetWidth;
    let h = canvas.height = canvas.offsetHeight;
    let raf;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.5 + 0.1,
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.o})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      // Lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,212,255,${0.08 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }

    draw();
    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero grid-bg">
      <div className="hero__bg" style={{ background: "url('/moldays.jpeg') center/cover no-repeat", opacity: 0.4 }} />
      <canvas ref={canvasRef} className="hero__canvas" />

      {/* Glows */}
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      <div className="container hero__content">
        {/* Status badge */}
        <div className="hero__status">
          <span className="hero__status-dot" />
          <span className="mono" style={{ fontSize: '12px', color: 'var(--accent-green)', letterSpacing: '0.08em' }}>
            AVAILABLE FOR WORK
          </span>
          <span className="hero__status-sep">·</span>
          <MapPin size={12} style={{ color: '#fff' }} />
          <span style={{ fontSize: '12px', color: '#fff' }}>{profile.location}</span>
        </div>

        {/* Eyebrow */}
        <p className="hero__eyebrow mono">
          <span style={{ color: 'var(--accent-cyan)' }}>const</span>{' '}
          <span style={{ color: 'var(--accent-green)' }}>engineer</span>{' '}
          <span style={{ color: 'var(--text-secondary)' }}>=</span>{' '}
          <span style={{ color: 'var(--accent-orange)' }}>"{profile.name}"</span>
          <span style={{ color: 'var(--text-muted)' }}>;</span>
        </p>

        {/* Headline */}
        <h1 className="hero__headline display">
          <span className="hero__headline-line">Hi, I'm</span>
          <span className="hero__headline-name">{profile.name}</span>
        </h1>

        {/* Typed role */}
        <div className="hero__typed mono">
          <span style={{ color: 'var(--text-muted)' }}>// </span>
          <span style={{ color: 'var(--accent-cyan)' }}>{typed}</span>
          <span className="hero__cursor">|</span>
        </div>

        {/* Tagline */}
        <p className="hero__tagline">{profile.tagline}</p>
        <p className="hero__bio">{profile.bio}</p>

        {/* CTAs */}
        <div className="hero__ctas">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Github size={16} /> View GitHub
          </a>
          <button onClick={scrollToAbout} className="btn btn-outline">
            Explore Work <ArrowDownRight size={16} />
          </button>
        </div>

        {/* Socials */}
        <div className="hero__socials">
          {socials.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hero__social-link">
              <s.icon size={18} />
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="hero__stats">
          {stats.map(stat => (
            <div key={stat.label} className="hero__stat">
              <span className={`hero__stat-value display text--${stat.color}`}>{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="hero__scroll-indicator" onClick={scrollToAbout}>
        <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>SCROLL</span>
        <div className="hero__scroll-line">
          <div className="hero__scroll-dot" />
        </div>
      </button>
    </section>
  );
}
