import { Github, Linkedin, Mail, NotebookPen } from 'lucide-react';
import { usePreferences } from '../../context/preferences';
import { socialLinks } from '../../data/socialLinks';

export function Footer() {
  const { t } = usePreferences();
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a className="wordmark" href="#home" aria-label={t.a11y.home}>
          <span className="wordmark-prompt">~/</span>W<span>B</span>
          <i>.</i>
        </a>
        <p>
          <span className="footer-prompt">$ echo</span> "{t.footer.motto}"
        </p>
        <div className="footer-socials">
          <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href={socialLinks.blog} target="_blank" rel="noreferrer" aria-label="Blog">
            <NotebookPen size={16} />
          </a>
          <a href={`mailto:${socialLinks.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>
      <div className="container footer-meta">
        <span>
          © {new Date().getFullYear()} Wilson Barrera · {t.footer.built}
        </span>
        <a href="#home" className="back-top">
          {t.footer.backTop}
        </a>
      </div>
    </footer>
  );
}
