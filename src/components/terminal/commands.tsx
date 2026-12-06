import type { ReactNode } from 'react';
import type { Theme } from '../../context/preferences';
import type { Dictionary, Lang } from '../../i18n';
import { certifications, skillGroups, spokenLanguages } from '../../data/profile';
import { projects } from '../../data/projects';
import { sectionIds, socialLinks, type SectionId } from '../../data/socialLinks';
import { Dim, Hl } from './TerminalText';

export interface RenderContext {
  t: Dictionary;
  lang: Lang;
}

/** Output is stored as a render function so history re-translates when the language changes. */
export type Render = (ctx: RenderContext) => ReactNode;

export interface TerminalApi {
  setTheme: (theme: Theme) => void;
  setLang: (lang: Lang) => void;
  theme: Theme;
  lang: Lang;
  history: string[];
  goTo: (id: SectionId) => void;
}

export type CommandResult = { clear: true } | { output: Render[]; error?: boolean };

export const commandNames = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'certs',
  'langs',
  'neofetch',
  'blog',
  'cv',
  'contact',
  'cd',
  'theme',
  'lang',
  'history',
  'clear',
] as const;

const hidden = ['ls', 'pwd', 'date', 'echo', 'sudo', 'rm', 'exit', 'cat', 'github', 'linkedin'];

export const completions = [...commandNames, ...hidden];
export const cdTargets: readonly string[] = sectionIds;

const ascii = String.raw` __      __ ___
 \ \    / /| _ )
  \ \/\/ / | _ \
   \_/\_/  |___/`;

function open(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function neofetch(): Render {
  return ({ t, lang }) => (
    <div className="t-neofetch">
      <pre className="t-ascii" aria-hidden="true">
        {ascii}
      </pre>
      <div>
        <p>
          <Hl>wilson</Hl>@<Hl>portfolio</Hl>
        </p>
        <p className="t-dim">-----------------</p>
        <p>
          <Hl>role</Hl>: {t.hero.role}
        </p>
        <p>
          <Hl>{lang === 'es' ? 'ubicación' : 'location'}</Hl>: {t.hero.location}
        </p>
        <p>
          <Hl>uni</Hl>: Universidad Manuela Beltrán
        </p>
        <p>
          <Hl>stack</Hl>: Java · Spring · Kotlin · Python
        </p>
        <p>
          <Hl>{lang === 'es' ? 'idiomas' : 'langs'}</Hl>: ES ({t.profile.native.toLowerCase()}) · EN
          (B2)
        </p>
        <p>
          <Hl>status</Hl>: <span className="t-ok">{t.hero.availability.toLowerCase()}</span>
        </p>
        <p className="t-swatches" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </p>
      </div>
    </div>
  );
}

export function runCommand(raw: string, api: TerminalApi): CommandResult {
  const [cmd = '', ...args] = raw.trim().split(/\s+/);
  const arg = args[0]?.toLowerCase();
  const out = (...renders: Render[]): CommandResult => ({ output: renders });

  switch (cmd.toLowerCase()) {
    case '':
      return out();
    case 'help':
      return out(({ t }) => (
        <div>
          <p>{t.terminal.helpHeader}</p>
          <div className="t-help">
            {commandNames.map((name) => (
              <p key={name}>
                <Hl>{name.padEnd(10, ' ')}</Hl>
                <Dim>{t.terminal.help[name]}</Dim>
              </p>
            ))}
          </div>
        </div>
      ));
    case 'whoami':
      return out(({ t }) => t.terminal.whoami);
    case 'about':
      return out(({ t }) => t.terminal.about);
    case 'neofetch':
      return out(neofetch());
    case 'skills':
      return out(({ lang }) => (
        <div>
          {skillGroups.map((g) => (
            <p key={g.id}>
              <Hl>{g.title[lang].toLowerCase().padEnd(22, ' ')}</Hl>
              {g.items.join(', ')}
            </p>
          ))}
        </div>
      ));
    case 'ls':
      if (arg === 'projects' || arg === 'projects/') return runCommand('projects', api);
      return out(() => (
        <p className="t-ls">
          {sectionIds.map((id) => (
            <span key={id} className="t-dir">
              {id}/
            </span>
          ))}
          <span>README.md</span>
          <span>cv_wilsonbarrera.pdf</span>
        </p>
      ));
    case 'projects':
      return out(({ lang }) => (
        <div>
          {projects.map((p) => (
            <p key={p.id}>
              <span className="t-dim">drwxr-xr-x </span>
              <Hl>{p.id}</Hl> <Dim>— {p.description[lang]}</Dim>
            </p>
          ))}
        </div>
      ));
    case 'certs':
      return out(() => (
        <div>
          {certifications.map((c) => (
            <p key={c.name}>
              <span className="t-ok">✔</span> {c.name}{' '}
              <Dim>
                {c.issuer ? `${c.issuer} · ` : ''}
                {c.year}
              </Dim>
            </p>
          ))}
        </div>
      ));
    case 'langs':
      return out(({ t, lang }) => (
        <div>
          {spokenLanguages.map((l) => (
            <p key={l.flag}>
              <Hl>{l.name[lang].padEnd(9, ' ')}</Hl>
              <span className="t-bar">
                {'█'.repeat(Math.round(l.value / 10))}
                <span className="t-dim">{'░'.repeat(10 - Math.round(l.value / 10))}</span>
              </span>{' '}
              {l.level === 'native' ? t.profile.native : t.profile.advanced}{' '}
              <Dim>· {l.detail[lang]}</Dim>
            </p>
          ))}
        </div>
      ));
    case 'cat':
      if (arg === 'readme.md') return runCommand('about', api);
      return out(() => `cat: ${args[0] ?? ''}: try "cat README.md"`);
    case 'blog':
      open(socialLinks.blog);
      return out(({ t }) => `${t.terminal.opening} ${socialLinks.blog}`);
    case 'cv':
    case 'resume':
      open(socialLinks.resume);
      return out(({ t }) => `${t.terminal.opening} cv_wilsonbarrera.pdf`);
    case 'github':
      open(socialLinks.github);
      return out(({ t }) => `${t.terminal.opening} ${socialLinks.github}`);
    case 'linkedin':
      open(socialLinks.linkedin);
      return out(({ t }) => `${t.terminal.opening} ${socialLinks.linkedin}`);
    case 'contact':
      return out(
        ({ t }) => t.terminal.contactLine,
        () => (
          <p>
            <Hl>email</Hl> <a href={`mailto:${socialLinks.email}`}>{socialLinks.email}</a>
          </p>
        ),
      );
    case 'cd': {
      if (!arg || arg === '~' || arg === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return out();
      }
      const target = arg.replace(/\/$/, '') as SectionId;
      if (!sectionIds.includes(target)) {
        return {
          output: [({ t }) => `cd: ${arg}: ${t.terminal.noDir}`, ({ t }) => t.terminal.cdUsage],
          error: true,
        };
      }
      api.goTo(target);
      return out(() => <Dim>~/{target}</Dim>);
    }
    case 'theme': {
      const next: Theme =
        arg === 'light' || arg === 'dark' ? arg : api.theme === 'dark' ? 'light' : 'dark';
      api.setTheme(next);
      return out(({ t }) => `${t.terminal.themeSet} ${next}.`);
    }
    case 'lang': {
      const next: Lang = arg === 'en' || arg === 'es' ? arg : api.lang === 'en' ? 'es' : 'en';
      api.setLang(next);
      return out(({ t }) => t.terminal.langSet);
    }
    case 'history':
      return out(() => (
        <div>
          {api.history.map((h, i) => (
            <p key={i}>
              <Dim>{String(i + 1).padStart(3, ' ')}</Dim> {h}
            </p>
          ))}
        </div>
      ));
    case 'pwd':
      return out(() => '/home/wilson/portfolio');
    case 'date':
      return out(({ lang }) => new Date().toLocaleString(lang === 'es' ? 'es-CO' : 'en-US'));
    case 'echo':
      return out(() => args.join(' '));
    case 'sudo':
      return { output: [({ t }) => t.terminal.sudo], error: true };
    case 'rm':
      return { output: [({ t }) => t.terminal.rm], error: true };
    case 'exit':
      return out(({ t }) => t.terminal.exit);
    case 'clear':
      return { clear: true };
    default:
      return {
        output: [({ t }) => `${cmd}: ${t.terminal.notFound}. ${t.terminal.tryHelp}`],
        error: true,
      };
  }
}
