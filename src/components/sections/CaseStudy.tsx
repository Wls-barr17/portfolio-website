import { forwardRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { usePreferences } from '../../context/preferences';
import type { Project } from '../../types/project';

interface Props {
  project: Project;
  onClose: () => void;
}

function Block({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <section className="case-block">
      <h3>
        <span>{index}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Full case-study dialog. The ref goes to the close button so it can receive focus. */
export const CaseStudy = forwardRef<HTMLButtonElement, Props>(function CaseStudy(
  { project, onClose },
  closeRef,
) {
  const { t, lang } = usePreferences();
  const p = t.projects;

  return (
    <motion.div
      className="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12 }}
    >
      <button
        ref={closeRef}
        className="icon-button modal-close"
        onClick={onClose}
        aria-label={p.closeCase}
      >
        <X size={17} />
      </button>

      <header className="case-header">
        <p className="eyebrow">
          <span /> {p.caseEyebrow}
        </p>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-lede">{project.description[lang]}</p>
        <dl className="case-meta">
          {project.year && (
            <div>
              <dt>{p.year}</dt>
              <dd>{project.year}</dd>
            </div>
          )}
          <div>
            <dt>{p.statusLabel}</dt>
            <dd>
              <span className={`status-dot status-${project.status}`} aria-hidden="true" />
              {p.statuses[project.status]}
            </dd>
          </div>
          <div className="case-meta-stack">
            <dt>{p.stack}</dt>
            <dd>
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <div className="case-body">
        <div className="case-columns">
          <Block index="01" title={p.context}>
            <p>{project.context[lang]}</p>
          </Block>
          <Block index="02" title={p.approach}>
            <p>{project.approach[lang]}</p>
          </Block>
        </div>

        <Block index="03" title={p.architecture}>
          <ol className="case-flow">
            {project.architecture[lang].map((step, i) => (
              <li key={step}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {step}
              </li>
            ))}
          </ol>
        </Block>

        <Block index="04" title={p.decisions}>
          <div className="case-decisions">
            {project.decisions[lang].map((d) => (
              <article key={d.title}>
                <h4>{d.title}</h4>
                <p>{d.body}</p>
              </article>
            ))}
          </div>
        </Block>

        <div className="case-columns">
          <Block index="05" title={p.highlights}>
            <ul className="case-list case-list-check">
              {project.highlights[lang].map((h) => (
                <li key={h}>
                  <Check size={14} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </Block>
          <Block index="06" title={p.nextSteps}>
            <ul className="case-list case-list-next">
              {project.nextSteps[lang].map((n) => (
                <li key={n}>
                  <span aria-hidden="true">→</span>
                  {n}
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </div>

      <footer className="case-footer">
        {project.note && <p>{project.note[lang]}</p>}
        {project.githubUrl && (
          <a
            className="button button-primary"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            {p.viewRepo} <ArrowUpRight size={16} />
          </a>
        )}
      </footer>
    </motion.div>
  );
});
