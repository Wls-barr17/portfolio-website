import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Braces, ChevronRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import type { ProjectCategory } from '../../types/project';
import { projects } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';

type Filter = 'All' | ProjectCategory;

// Only offer filters that actually match at least one project.
const filters: Filter[] = [
  'All',
  ...(
    ['Backend', 'Mobile', 'AI', 'Web', 'Database', 'University', 'Extension'] as ProjectCategory[]
  ).filter((c) => projects.some((p) => p.categories.includes(c))),
];

export function Projects() {
  const { t, lang } = usePreferences();
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const current = projects.find((project) => project.id === selected);
  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  function openCase(id: string, trigger: HTMLElement) {
    lastTriggerRef.current = trigger;
    setSelected(id);
  }

  useEffect(() => {
    if (!current) return;
    closeButtonRef.current?.focus();
    document.body.classList.add('modal-open');
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelected(null);
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled)',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      lastTriggerRef.current?.focus({ preventScroll: true });
    };
  }, [current]);

  return (
    <section
      className="section-shell projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <SectionHeading
          id="projects-title"
          number="05"
          path="~/projects"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />
        <div className="project-filters" role="group" aria-label={t.projects.filterLabel}>
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? 'filter-active' : ''}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item === 'All' ? t.projects.all : item}
              <small>
                {item === 'All'
                  ? projects.length
                  : projects.filter((p) => p.categories.includes(item)).length}
              </small>
            </button>
          ))}
        </div>
        <motion.div className="project-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                className={`project-card ${project.featured ? 'project-featured' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (i % 2) * 0.08, duration: 0.45 }}
              >
                <button
                  className="project-art"
                  onClick={(e) => openCase(project.id, e.currentTarget)}
                  aria-label={`${t.projects.openCase} ${project.title}`}
                >
                  <span className="project-art-index">
                    PROJECT / {String(i + 1).padStart(3, '0')}
                    {project.year && <> · {project.year}</>}
                  </span>
                  <span className="project-art-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                  <span className="art-code">
                    <Braces size={38} strokeWidth={1.2} />
                    <span>{project.title.toUpperCase()}</span>
                    <small>
                      {project.githubUrl ? t.projects.publicRepo : t.projects.linkUnavailable}
                    </small>
                    <i>
                      {project.technologies.slice(0, 2).join(' · ') || t.projects.detailsPending}
                    </i>
                  </span>
                  <span className="art-scan" aria-hidden="true" />
                </button>
                <div className="project-content">
                  <div className="project-meta">
                    <span>{t.projects.spotlight}</span>
                    <span>
                      {String(i + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description[lang]}</p>
                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                    {project.technologies.length === 0 && <span>{t.projects.detailsPending}</span>}
                  </div>
                  <div className="project-actions">
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        GitHub <ExternalLink size={15} />
                      </a>
                    ) : (
                      <span className="project-link-unavailable">
                        {t.projects.githubUnavailable}
                      </span>
                    )}
                    <button onClick={(e) => openCase(project.id, e.currentTarget)}>
                      {t.projects.caseStudy} <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && <p className="project-empty">{t.projects.empty}</p>}
        <p className="project-honesty">{t.projects.honesty}</p>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <motion.div
              ref={dialogRef}
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
            >
              <button
                ref={closeButtonRef}
                className="icon-button modal-close"
                onClick={() => setSelected(null)}
                aria-label={t.projects.closeCase}
              >
                <X size={17} />
              </button>
              <p className="eyebrow">
                <span /> {t.projects.caseEyebrow}
              </p>
              <h2 id="modal-title">{current.title}</h2>
              <p className="modal-lede">{current.description[lang]}</p>
              <div className="case-grid">
                <article>
                  <span>01 / {t.projects.problem}</span>
                  <p>{current.problem[lang]}</p>
                </article>
                <article>
                  <span>02 / {t.projects.approach}</span>
                  <p>{current.solution[lang]}</p>
                </article>
                <article className="case-architecture">
                  <span>03 / {t.projects.architecture}</span>
                  <div>
                    {current.architecture[lang].map((step, index) => (
                      <div key={step} className="architecture-step">
                        {index > 0 && <i aria-hidden="true">↓</i>}
                        <b>{step}</b>
                      </div>
                    ))}
                  </div>
                </article>
                <article>
                  <span>04 / {t.projects.status}</span>
                  <p>{current.note?.[lang]}</p>
                </article>
              </div>
              {current.githubUrl && (
                <a
                  className="button button-primary"
                  href={current.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.projects.viewRepo} <ArrowUpRight size={16} />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
