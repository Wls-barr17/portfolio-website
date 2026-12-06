import { Award, BadgeCheck, GraduationCap, Languages, Sparkles, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import { certifications, education, methodologies, spokenLanguages } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Profile() {
  const { t, lang } = usePreferences();
  return (
    <section className="section-shell" id="profile" aria-labelledby="profile-title">
      <div className="container">
        <SectionHeading
          id="profile-title"
          number="02"
          path="~/profile"
          eyebrow={t.profile.eyebrow}
          title={t.profile.title}
          description={t.profile.description}
        />
        <div className="profile-grid">
          <Reveal className="card certs-card">
            <header className="card-header">
              <Award size={18} strokeWidth={1.6} />
              <h3>{t.profile.certs}</h3>
              <small>{t.profile.certsNote}</small>
            </header>
            <ul className="cert-list">
              {certifications.map((cert, i) => {
                const body = (
                  <>
                    <span className="cert-badge" aria-hidden="true">
                      <BadgeCheck size={20} strokeWidth={1.5} />
                    </span>
                    <span className="cert-text">
                      <b>{cert.name}</b>
                      <small>{cert.issuer ?? '—'}</small>
                    </span>
                    <span className="cert-year">{cert.year}</span>
                  </>
                );
                return (
                  <motion.li
                    key={cert.name}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                  >
                    {cert.url ? (
                      <a href={cert.url} target="_blank" rel="noreferrer">
                        {body}
                      </a>
                    ) : (
                      <div>{body}</div>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className="card langs-card" delay={0.06}>
            <header className="card-header">
              <Languages size={18} strokeWidth={1.6} />
              <h3>{t.profile.languages}</h3>
            </header>
            {spokenLanguages.map((l) => (
              <div className="lang-row" key={l.flag}>
                <span className="lang-flag">{l.flag}</span>
                <div className="lang-info">
                  <p>
                    <b>{l.name[lang]}</b>
                    <span>{l.level === 'native' ? t.profile.native : t.profile.advanced}</span>
                  </p>
                  <motion.div
                    className="lang-track"
                    aria-hidden="true"
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true }}
                  >
                    <motion.i
                      variants={{ hidden: { scaleX: 0 }, shown: { scaleX: l.value / 100 } }}
                      transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
                    />
                  </motion.div>
                  <small>{l.detail[lang]}</small>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal className="card edu-card" delay={0.1}>
            <header className="card-header">
              <GraduationCap size={18} strokeWidth={1.6} />
              <h3>{t.profile.education}</h3>
            </header>
            <ol className="edu-list">
              {education.map((e) => (
                <li key={e.school}>
                  <span className="edu-period">{e.period[lang]}</span>
                  <b>{e.title[lang]}</b>
                  <small>{e.school}</small>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="card badges-card" delay={0.14}>
            <header className="card-header">
              <Workflow size={18} strokeWidth={1.6} />
              <h3>{t.profile.methods}</h3>
            </header>
            <div className="badge-cloud">
              {methodologies.map((m) => (
                <span className="badge" key={m}>
                  {m}
                </span>
              ))}
            </div>
            <header className="card-header card-header-sub">
              <Sparkles size={18} strokeWidth={1.6} />
              <h3>{t.profile.soft}</h3>
            </header>
            <div className="badge-cloud">
              {t.profile.softSkills.map((s) => (
                <span className="badge badge-soft" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
