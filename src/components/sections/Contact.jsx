import { useState } from 'react';
import { Mail, Github, Linkedin, Twitter, Send, MapPin, Coffee, CheckCircle, Phone } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { useInView } from '../../hooks';
import './Contact.css';

const contactLinks = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, color: 'cyan' },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}`, color: 'green' },
  { icon: Github, label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github, color: 'purple' },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedin.replace('https://', ''), href: profile.linkedin, color: 'cyan' },
  { icon: Twitter, label: 'Twitter', value: profile.twitter.replace('https://', ''), href: profile.twitter, color: 'cyan' },
];

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    // Simulate submission (replace with EmailJS or your API)
    await new Promise(r => setTimeout(r, 1400));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section className={`contact section-padding ${inView ? 'contact--visible' : ''}`} id="contact" ref={ref}>
      <div className="container">
        <div className="contact__header">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            Let's <span style={{ color: 'var(--accent-cyan)' }}>work together</span>
          </h2>
            <p className="contact__subtitle">
              Whether you need a web application, automation script, or just want to collaborate — I'm always open to meaningful conversations.
            </p>
        </div>

        <div className="contact__grid">
          {/* Left: Info */}
          <div className="contact__info">
            <div className="contact__avail-card">
              <div className="contact__avail-dot" />
              <div>
                <p className="contact__avail-title">Available for work</p>
                <p className="contact__avail-sub">
                  Open to freelance, consulting, and full-time opportunities.
                </p>
              </div>
            </div>

            <div className="contact__links">
              {contactLinks.map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="contact__link card">
                  <div className={`contact__link-icon contact__link-icon--${link.color}`}>
                    <link.icon size={18} />
                  </div>
                  <div>
                    <p className="contact__link-label">{link.label}</p>
                    <p className="contact__link-value mono">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <a href={profile.buymeacoffee} target="_blank" rel="noopener noreferrer" className="contact__coffee btn btn-ghost">
              <Coffee size={16} /> Buy me a coffee
            </a>
          </div>

          {/* Right: Form */}
          <div className="contact__form-wrap">
            <p className="mono" style={{ fontSize: '12px', color: 'var(--accent-cyan)', marginBottom: '24px', letterSpacing: '0.1em' }}>
              // SEND A MESSAGE
            </p>
            {status === 'success' ? (
              <div className="contact__success">
                <CheckCircle size={40} style={{ color: 'var(--accent-green)' }} />
                <h3 className="display" style={{ fontSize: '22px' }}>Message sent!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__label" htmlFor="name">Name</label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Fidel Ouma"
                      className="contact__input"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="contact__field">
                    <label className="contact__label" htmlFor="email">Email</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="fidel@example.com"
                      className="contact__input"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="subject">Subject</label>
                  <input
                    id="subject" name="subject" type="text" required
                      placeholder="Software testing, content writing, collaboration, etc."
                    className="contact__input"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message" required rows={6}
                    placeholder="Tell me about your project..."
                    className="contact__input contact__textarea"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <span className="contact__spinner" />
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
