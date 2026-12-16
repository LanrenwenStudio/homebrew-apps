import React from 'react';

export default function Footer({ t }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="colophon">
      <div className="colophon-meta">
        <span className="colophon-author">
          © {currentYear} Kevin · {t('footer.mark')}
        </span>
        <span className="colophon-dot colophon-craft-dot" aria-hidden="true">·</span>
        <span className="colophon-craft">Handcrafted with care</span>
      </div>

      <nav className="colophon-links" aria-label="Footer Navigation">
        <a href="#about" className="colophon-link">
          {t('nav.about')}
        </a>
        <span className="colophon-dot" aria-hidden="true">·</span>
        <a href="#contact" className="colophon-link">
          {t('nav.contact')}
        </a>
        <span className="colophon-dot" aria-hidden="true">·</span>
        <a href="/privacy.html" target="_blank" rel="noopener noreferrer" className="colophon-link">
          {t('footer.privacy')}
        </a>
        <span className="colophon-dot" aria-hidden="true">·</span>
        <a href="/terms.html" target="_blank" rel="noopener noreferrer" className="colophon-link">
          {t('footer.terms')}
        </a>
        <span className="colophon-dot" aria-hidden="true">·</span>
        <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="colophon-link colophon-link-mono">
          llms.txt
        </a>
      </nav>

      <div className="colophon-status">
        <span className="footer-badge">
          <span className="footer-badge-dot"></span>
          <span className="footer-version">v1.3.55</span>
        </span>
      </div>
    </footer>
  );
}
