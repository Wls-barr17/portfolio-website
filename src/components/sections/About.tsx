import { BrainCircuit, Server, Smartphone } from 'lucide-react';
import { usePreferences } from '../../context/preferences';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

const serviceIcons = [Server, Smartphone, BrainCircuit];
const factKeys = ['base', 'study', 'since', 'now'] as const;

export function About() {
  const { t } = usePreferences();
  return (
    <section className="section-shell" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          number="01"
          path="~/about"
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={t.about.description}
        />
        <div className="about-layout">
          <Reveal className="card about-story">
            <span className="card-index">
              cat whoami.md <span>01</span>
            </span>
            <p className="about-lede">{t.about.story}</p>
            <p className="muted-copy">{t.about.storyMuted}</p>
            <div className="about-photo-gallery" aria-label={t.about.photosLabel}>
              <figure>
                <img src="/images/profile1.png" alt={t.about.photoPortrait} loading="lazy" />
              </figure>
              <figure>
                <img src="/images/profile.jpeg" alt={t.about.photoNY} loading="lazy" />
              </figure>
            </div>
          </Reveal>

          <div className="about-side">
            <Reveal className="card facts-card" delay={0.08}>
              <span className="card-index">
                {t.about.facts} <span>02</span>
              </span>
              <dl className="facts-grid">
                {factKeys.map((key) => (
                  <div key={key}>
                    <dt>{t.about.factLabels[key]}</dt>
                    <dd>{t.about.factValues[key]}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="card services-card" delay={0.14}>
              <span className="card-index">
                {t.about.whatIDo} <span>03</span>
              </span>
              <ul className="services-list">
                {t.about.services.map((service, i) => {
                  const Icon = serviceIcons[i];
                  return (
                    <li key={service.title}>
                      <span className="service-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3>{service.title}</h3>
                        <p>{service.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
