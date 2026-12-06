import { ArrowUpRight, NotebookPen } from 'lucide-react';
import { usePreferences } from '../../context/preferences';
import { socialLinks } from '../../data/socialLinks';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Blog() {
  const { t } = usePreferences();
  const host = new URL(socialLinks.blog).host;
  return (
    <section className="section-shell blog-section" id="blog" aria-labelledby="blog-title">
      <div className="container blog-layout">
        <div>
          <SectionHeading
            id="blog-title"
            number="07"
            path="~/blog"
            eyebrow={t.blog.eyebrow}
            title={t.blog.title}
            description={t.blog.description}
          />
          <a
            className="button button-primary"
            href={socialLinks.blog}
            target="_blank"
            rel="noreferrer"
          >
            <NotebookPen size={16} /> {t.blog.cta} <ArrowUpRight size={16} />
          </a>
        </div>
        <Reveal delay={0.1}>
          <a className="blog-window" href={socialLinks.blog} target="_blank" rel="noreferrer">
            <div className="terminal-head">
              <div className="terminal-lights" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span>{host}</span>
              <ArrowUpRight size={14} />
            </div>
            <div className="blog-body">
              <p className="t-input">
                <span className="t-prompt">~$</span> cat ~/blog/{t.blog.file}
              </p>
              {t.blog.lines.map((ln, i) => (
                <p
                  key={i}
                  className={
                    ln.startsWith('#') ? 'md-h' : ln.startsWith('>') ? 'md-quote' : 'md-li'
                  }
                >
                  {ln || ' '}
                </p>
              ))}
              <p className="t-input">
                <span className="t-prompt">~$</span> open {host}
                <span className="cursor">_</span>
              </p>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
