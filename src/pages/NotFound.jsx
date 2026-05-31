import { Link } from 'react-router-dom';
import { Terminal, Home } from 'lucide-react';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound__content">
        <p className="mono notfound__code">
          <span style={{ color: 'var(--accent-cyan)' }}>ERROR</span>{' '}
          <span style={{ color: 'var(--accent-orange)' }}>404</span>
        </p>
        <h1 className="notfound__title display">Page not found.</h1>
        <p className="notfound__terminal mono">
          <span style={{ color: 'var(--accent-green)' }}>$</span>{' '}
          <span style={{ color: 'var(--text-muted)' }}>locate /page/requested</span>
          <br />
          <span style={{ color: 'var(--accent-orange)' }}>ERROR:</span>{' '}
          <span style={{ color: 'var(--text-secondary)' }}>No such file or directory</span>
          <br />
          <span style={{ color: 'var(--accent-green)' }}>$</span>{' '}
          <span className="cursor-blink" />
        </p>
        <div className="notfound__ctas">
          <Link to="/" className="btn btn-primary">
            <Home size={16} /> Go Home
          </Link>
          <Link to="/projects" className="btn btn-outline">
            <Terminal size={16} /> View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
