import { ArrowDownRight, ArrowUpRight, Github, Linkedin, NotebookPen } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePreferences } from '../../context/preferences';
import { socialLinks } from '../../data/socialLinks';
import { Terminal } from '../terminal/Terminal';

const stack = ['Java', 'Spring Boot', 'Kotlin', 'Python', 'SQL'];
const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero() {
  const { t } = usePreferences();
  return (
    <section className="hero" id="home">
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <span />
            {t.hero.role} <span className="eyebrow-location">/ {t.hero.location}</span>
          </motion.p>
          <h1 aria-label={`${t.hero.first} ${t.hero.last}`}>
            {[t.hero.first, t.hero.last].map((word, w) => (
              <span
                key={word}
                className={`hero-word ${w ? 'hero-word-muted' : ''}`}
                aria-hidden="true"
              >
                {word.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: '0.5em', rotateX: -70 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 + w * 0.25 + i * 0.04, ease }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
          >
            <p className="hero-description">{t.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                {t.hero.ctaProjects} <ArrowDownRight size={17} />
              </a>
              <a className="button button-quiet" href="#contact">
                {t.hero.ctaContact} <ArrowUpRight size={16} />
              </a>
            </div>
            <p className="availability">
              <span className="pulse-dot" />
              {t.hero.availability}
            </p>
            <ul className="hero-stack" aria-label="Stack">
              {stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="hero-terminal"
          initial={{ opacity: 0, y: 28, rotateY: -8 }}
          animate={{ opacity: 1, y: 0, rotateY: -4 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
        >
          <Terminal intro className="terminal-hero" />
        </motion.div>
      </div>

      <div className="container hero-footer">
        <div className="hero-socials">
          <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href={socialLinks.blog} target="_blank" rel="noreferrer" aria-label="Blog">
            <NotebookPen size={17} />
          </a>
        </div>
        <a href="#about" className="scroll-cue">
          <span className="scroll-cue-line" aria-hidden="true" />
          {t.hero.scroll}
        </a>
      </div>
    </section>
  );
}
