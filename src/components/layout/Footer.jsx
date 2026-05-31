import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Coffee, Heart } from 'lucide-react';
import { profile } from '../../data/portfolio';
import './Footer.css';

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: profile.twitter, label: 'Twitter' },
  { icon: Coffee, href: profile.buymeacoffee, label: 'Buy me a coffee' },
];

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Top row */}
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <Heart size={18} />
              <span>{profile.name}</span>
            </div>
            <p className="footer__bio">
              ML Engineer, Data Scientist & Instructor based in {profile.location}.
              Turning data into insights, building intelligent systems, and empowering through education.
            </p>
            <div className="footer__socials">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="footer__social">
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__nav">
            <p className="footer__nav-title">Navigation</p>
            <ul>
              {links.map(l => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__contact">
            <p className="footer__nav-title">Contact</p>
            <a href={`mailto:${profile.email}`} className="footer__email">{profile.email}</a>
            <div className="footer__avail">
              <span className="footer__avail-dot" />
              Available for work
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Fidel Ouma. Built with <Heart size={12} className="footer__heart" /> in Nairobi.
          </p>
          <p className="footer__stack mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            React · Framer Motion · Hosted on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
