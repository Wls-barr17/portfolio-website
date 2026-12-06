import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, NotebookPen, Send } from 'lucide-react';
import { usePreferences } from '../../context/preferences';
import { socialLinks } from '../../data/socialLinks';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

type FormState = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const { t } = usePreferences();
  const [state, setState] = useState<FormState>('idle');
  const [status, setStatus] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) throw new Error(t.contact.unavailable);
      const result: { message?: string } = await response.json();
      if (!response.ok) throw new Error(result.message ?? t.contact.failed);
      form.reset();
      setState('success');
      setStatus(t.contact.sent);
    } catch (error) {
      setState('error');
      setStatus(error instanceof Error ? error.message : t.contact.failed);
    }
  }

  const links = [
    {
      href: socialLinks.github,
      icon: Github,
      label: 'GitHub',
      sub: socialLinks.githubHandle,
      external: true,
    },
    {
      href: socialLinks.linkedin,
      icon: Linkedin,
      label: 'LinkedIn',
      sub: 'Wilson Barrera',
      external: true,
    },
    {
      href: socialLinks.blog,
      icon: NotebookPen,
      label: 'Blog',
      sub: new URL(socialLinks.blog).host,
      external: true,
    },
    {
      href: `mailto:${socialLinks.email}`,
      icon: Mail,
      label: 'Email',
      sub: socialLinks.email,
      external: false,
    },
  ];

  return (
    <section className="section-shell contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          number="08"
          path="~/contact"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />
        <div className="contact-layout">
          <Reveal>
            <form className="card contact-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <h3>{t.contact.formTitle}</h3>
                <span>{t.contact.formHint}</span>
              </div>
              <label htmlFor="contact-name">{t.contact.name}</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                placeholder={t.contact.namePh}
                required
              />
              <label htmlFor="contact-email">{t.contact.email}</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder={t.contact.emailPh}
                required
              />
              <label htmlFor="contact-message">{t.contact.message}</label>
              <textarea
                id="contact-message"
                name="message"
                minLength={10}
                maxLength={5000}
                placeholder={t.contact.messagePh}
                required
              />
              <label className="honeypot" aria-hidden="true">
                {t.contact.honeypot}
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
              <button
                type="submit"
                className="button button-primary form-button"
                disabled={state === 'sending'}
              >
                {state === 'sending' ? t.contact.sending : t.contact.send} <Send size={16} />
              </button>
              <p className={`form-status ${state}`} role="status" aria-live="polite">
                {status}
              </p>
            </form>
          </Reveal>
          <Reveal delay={0.08} className="card contact-aside">
            <div className="contact-open">
              <span className="pulse-dot" />
              {t.contact.open}
            </div>
            <h3>{t.contact.asideTitle}</h3>
            <p>{t.contact.asideBody}</p>
            <div className="contact-links">
              {links.map(({ href, icon: Icon, label, sub, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon />
                  <span>
                    <b>{label}</b>
                    <small>{sub}</small>
                  </span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            <a className="resume-link" href={socialLinks.resume} target="_blank" rel="noreferrer">
              {t.contact.viewResume} <ArrowUpRight size={15} />
            </a>
            <a className="resume-download" href={socialLinks.resume} download>
              {t.contact.downloadResume}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
