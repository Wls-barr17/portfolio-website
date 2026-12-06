import { motion } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import { skillGroups } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function Skills() {
  const { t, lang } = usePreferences();
  return (
    <section className="section-shell" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          number="04"
          path="~/skills"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              className="card skill-card"
              key={group.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <span className="card-index">
                <code>~/skills/{group.id}</code>
                <span>
                  {group.items.length} {t.skills.items}
                </span>
              </span>
              <h3>{group.title[lang]}</h3>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
