import { motion } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import { SectionHeading } from '../ui/SectionHeading';

export function Principles() {
  const { t } = usePreferences();
  return (
    <section className="section-shell principles-section" aria-labelledby="principles-title">
      <div className="container principles-layout">
        <SectionHeading
          id="principles-title"
          number="03"
          eyebrow={t.principles.eyebrow}
          title={t.principles.title}
          description={t.principles.description}
        />
        <ol className="principle-list">
          {t.principles.items.map((principle, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
            >
              <span>0{i + 1}</span>
              <strong>{principle}</strong>
              <span aria-hidden="true">↗</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
