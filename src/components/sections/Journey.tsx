import { motion } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import { timeline } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function Journey() {
  const { t, lang } = usePreferences();
  return (
    <section className="section-shell" id="journey" aria-labelledby="journey-title">
      <div className="container journey-layout">
        <div className="journey-intro">
          <SectionHeading
            id="journey-title"
            number="06"
            path="~/journey"
            eyebrow={t.journey.eyebrow}
            title={t.journey.title}
            description={t.journey.description}
          />
          <div className="journey-legend" aria-hidden="true">
            {(['work', 'edu', 'project', 'cert'] as const).map((k) => (
              <span key={k} className={`kind kind-${k}`}>
                {t.journey.kinds[k]}
              </span>
            ))}
          </div>
        </div>
        <ol className="git-log">
          {timeline.map((entry, i) => (
            <motion.li
              key={entry.hash}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: Math.min(i * 0.05, 0.25), duration: 0.45 }}
            >
              <span className={`git-node kind-${entry.kind}`} aria-hidden="true" />
              <div className="git-entry">
                <p className="git-meta">
                  <code className="git-hash">{entry.hash}</code>
                  {entry.current && (
                    <span className="git-head">HEAD → {lang === 'es' ? 'actual' : 'current'}</span>
                  )}
                  <span className={`kind kind-${entry.kind}`}>{t.journey.kinds[entry.kind]}</span>
                  <time>{entry.year}</time>
                </p>
                <h3>{entry.title[lang]}</h3>
                <p>{entry.body[lang]}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
