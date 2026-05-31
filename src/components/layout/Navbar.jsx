import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Terminal, Heart } from 'lucide-react';
import { profile } from '../../data/portfolio';
import './Navbar.css';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleAnchorClick = (e, link) => {
    if (link && link.to && link.to.includes('#')) {
      e.preventDefault();
      const id = link.to.slice(2);
      if (location.pathname !== '/') {
        window.location.href = link.to;
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <Heart size={16} />
          </div>
          <span className="navbar__logo-name">
            <span>{profile.name}</span>
          </span>
        </Link>

        {/* Desktop links */}
          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link.to}>
                {link.to.includes('#') ? (
                  <a
                    href={link.to}
                    className="navbar__link"
                    onClick={e => handleAnchorClick(e, link)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    to={link.to}
                    className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

        {/* CTA */}
        <div className="navbar__cta">
          <a
            href={profile.cv}
            className="btn btn-outline"
            style={{ padding: '8px 20px', fontSize: '12px' }}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Terminal size={14} /> Resume
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="navbar__mobile">
              <ul>
                {navLinks.map(link => (
                  <li key={link.to}>
                    {link.to.includes('#') ? (
                      <a
                        href={link.to}
                        onClick={e => { handleAnchorClick(e, link); setMenuOpen(false); }}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.to} onClick={() => setMenuOpen(false)}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <a href={profile.cv} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                <Terminal size={14} /> View Resume
              </a>
            </div>
          )}
    </nav>
  );
}
