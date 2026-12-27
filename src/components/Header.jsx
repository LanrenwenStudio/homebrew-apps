import React, { useEffect, useRef, useState } from 'react';
import { sound } from '../utils/sound';

export default function Header({
  currentLang,
  onChangeLang,
  onCopyCmd,
  soundEnabled,
  onToggleSound,
  t,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    sound.playTap();
    setMenuOpen(false);
  };

  return (
    <header className="topbar" ref={headerRef}>
      <a
        href="#stage"
        className="mark"
        onMouseEnter={() => sound.playHover()}
        onClick={closeMenu}
      >
        <span className="mark-emblem" aria-hidden="true">
          <span className="mark-dot"></span>
        </span>
        <span className="mark-text">烂人文</span>
      </a>

      <div className="header-tools">
        <button
          type="button"
          className={`control-pill sound-pill ${soundEnabled ? 'active' : ''}`}
          onClick={onToggleSound}
          onMouseEnter={() => sound.playHover()}
          title={soundEnabled ? 'Mute sound' : 'Enable sound effects'}
          aria-label={t('nav.sound')}
          aria-pressed={soundEnabled}
        >
          <span className="sound-waves" aria-hidden="true">
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
            <span className="wave-bar"></span>
          </span>
          <span className="pill-label">{t('nav.sound')}</span>
        </button>

        <button
          type="button"
          className="control-pill"
          onClick={() => {
            sound.playTap();
            onChangeLang(currentLang === 'zh-Hans' ? 'en' : 'zh-Hans');
          }}
          onMouseEnter={() => sound.playHover()}
          aria-label="Toggle language"
        >
          <span className="pill-label">{currentLang === 'zh-Hans' ? 'EN' : '中文'}</span>
        </button>

        <button
          type="button"
          className="control-pill menu-toggle"
          ref={menuButtonRef}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          onClick={() => {
            sound.playTap();
            setMenuOpen((open) => !open);
          }}
        >
          <span className={`menu-icon ${menuOpen ? 'is-open' : ''}`} aria-hidden="true">
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <nav
        id="site-navigation"
        className={`links ${menuOpen ? 'is-open' : ''}`}
        aria-label={t('nav.label')}
      >
        <a
          href="#about"
          className="control-pill"
          onMouseEnter={() => sound.playHover()}
          onClick={closeMenu}
        >
          <span className="pill-label">{t('nav.about')}</span>
        </a>

        <a
          href="#contact"
          className="control-pill"
          onMouseEnter={() => sound.playHover()}
          onClick={closeMenu}
        >
          <span className="pill-label">{t('nav.contact')}</span>
        </a>
        <button
          type="button"
          className="control-pill"
          onClick={() => {
            closeMenu();
            onCopyCmd('kevinxft@gmail.com');
          }}
          onMouseEnter={() => sound.playHover()}
        >
          <span className="pill-label">{t('nav.write')}</span>
        </button>

        <a
          href="https://github.com/LanrenwenStudio"
          target="_blank"
          rel="noopener noreferrer"
          className="control-pill github-pill"
          onMouseEnter={() => sound.playHover()}
          onClick={closeMenu}
        >
          <span className="pill-label">{t('nav.github')}</span>
          <span className="pill-arrow" aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
