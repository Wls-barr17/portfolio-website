import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import { useActiveSection } from '../../hooks/useActiveSection';
import { sectionIds } from '../../data/socialLinks';
import type { Lang } from '../../i18n';

const navIds = ['about', 'profile', 'skills', 'projects', 'journey', 'blog'] as const;

export function Navbar() {
  const { t, theme, toggleTheme, lang, setLang } = usePreferences();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const active = useActiveSection(sectionIds);
  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  const close = () => setOpen(false);

  const controls = (
    <div className="nav-controls">
      <div className="lang-switch" role="group" aria-label={t.a11y.language}>
        {(['en', 'es'] as Lang[]).map((code) => (
          <button
            key={code}
            type="button"
            className={lang === code ? 'is-active' : ''}
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="icon-button theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? t.a11y.toLight : t.a11y.toDark}
        title={theme === 'dark' ? t.a11y.toLight : t.a11y.toDark}
      >
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </motion.span>
      </button>
    </div>
  );

  return (
    <header className={`navbar ${scrolled || open ? 'navbar-scrolled' : ''}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <nav className="nav-shell container" aria-label={t.a11y.mainNav}>
        <a className="wordmark" href="#home" aria-label={t.a11y.home} onClick={close}>
          <span className="wordmark-prompt">~/</span>W<span>B</span>
          <i>.</i>
        </a>

        <div className={`nav-links ${open ? 'nav-links-open' : ''}`} id="nav-links">
          {navIds.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
              className={active === id ? 'is-active' : ''}
              aria-current={active === id ? 'true' : undefined}
            >
              <small>0{i + 1}</small>
              {t.nav[id]}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={close}>
            {t.nav.contact} <span>↗</span>
          </a>
        </div>

        <div className="nav-actions">
          {controls}
          <button
            className="icon-button menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            aria-expanded={open}
            aria-controls="nav-links"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
