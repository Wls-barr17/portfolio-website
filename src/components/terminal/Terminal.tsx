import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { usePreferences } from '../../context/preferences';
import type { SectionId } from '../../data/socialLinks';
import {
  cdTargets,
  completions,
  neofetch,
  runCommand,
  type Render,
  type TerminalApi,
} from './commands';

interface Line {
  id: number;
  kind: 'input' | 'output' | 'error' | 'system';
  render: Render;
}

interface Props {
  /** Types and runs `neofetch` on mount, like a freshly opened shell. */
  intro?: boolean;
  autoFocus?: boolean;
  onNavigate?: () => void;
  className?: string;
}

let lineId = 0;
const line = (kind: Line['kind'], render: Render): Line => ({ id: ++lineId, kind, render });

function scrollToSection(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Terminal({ intro = false, autoFocus = false, onNavigate, className = '' }: Props) {
  const { t, lang, theme, setTheme, setLang } = usePreferences();
  const [lines, setLines] = useState<Line[]>(() =>
    intro ? [] : [line('system', ({ t: d }) => d.terminal.welcome)],
  );
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [booting, setBooting] = useState(intro);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  // Boot sequence: system lines, then "type" neofetch.
  useEffect(() => {
    if (!intro) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: number[] = [];
    const later = (ms: number, fn: () => void) =>
      timers.push(window.setTimeout(fn, reduce ? 0 : ms));

    later(250, () => setLines([line('system', ({ t: d }) => d.terminal.boot[0])]));
    later(650, () => setLines((l) => [...l, line('system', ({ t: d }) => d.terminal.boot[1])]));
    const word = 'neofetch';
    for (let i = 1; i <= word.length; i++) later(950 + i * 70, () => setValue(word.slice(0, i)));
    later(950 + word.length * 70 + 260, () => {
      setValue('');
      setLines((l) => [
        ...l,
        line('input', () => 'neofetch'),
        line('output', neofetch()),
        line('system', ({ t: d }) => d.terminal.welcome),
      ]);
      setBooting(false);
    });
    return () => timers.forEach(clearTimeout);
  }, [intro]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim();
      const nextHistory = command ? [...history, command] : history;
      const api: TerminalApi = {
        setTheme,
        setLang,
        theme,
        lang,
        history: nextHistory,
        goTo: (id) => {
          onNavigate?.();
          scrollToSection(id);
        },
      };
      const result = runCommand(command, api);
      setHistory(nextHistory);
      setCursor(null);
      if ('clear' in result) {
        setLines([]);
        return;
      }
      const kind = result.error ? 'error' : 'output';
      setLines((prev) => [
        ...prev,
        line('input', () => raw),
        ...result.output.map((render) => line(kind, render)),
      ]);
    },
    [history, lang, onNavigate, setLang, setTheme, theme],
  );

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      execute(value);
      setValue('');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue('');
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (event.key === 'Tab') {
      const parts = value.trimStart().split(/\s+/);
      const pool = parts.length > 1 && parts[0] === 'cd' ? cdTargets : completions;
      const partial = parts[parts.length - 1];
      if (!partial) return;
      const match = pool.filter((c) => c.startsWith(partial.toLowerCase()));
      if (match.length === 1) {
        event.preventDefault();
        parts[parts.length - 1] = match[0];
        setValue(parts.join(' ') + ' ');
      } else if (match.length > 1) {
        event.preventDefault();
        setLines((prev) => [
          ...prev,
          line('input', () => value),
          line('system', () => match.join('  ')),
        ]);
      }
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  }

  return (
    <div className={`terminal ${className}`}>
      <div className="terminal-head">
        <div className="terminal-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>{t.terminal.title}</span>
        <span className="terminal-live">● {theme === 'dark' ? 'zsh' : 'bash'}</span>
      </div>
      <div
        className="terminal-body"
        ref={bodyRef}
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
        role="log"
        aria-live="polite"
      >
        {lines.map((l) =>
          l.kind === 'input' ? (
            <p key={l.id} className="t-line t-input">
              <span className="t-prompt" aria-hidden="true">
                ~$
              </span>{' '}
              {l.render({ t, lang })}
            </p>
          ) : (
            <div key={l.id} className={`t-line t-${l.kind}`}>
              {l.render({ t, lang })}
            </div>
          ),
        )}
        <div className="t-line t-input t-current">
          <label htmlFor={inputId} className="t-prompt">
            ~$
          </label>
          <input
            id={inputId}
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            readOnly={booting}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label={t.hero.terminalHint}
            placeholder={booting ? '' : t.hero.terminalHint}
          />
        </div>
      </div>
    </div>
  );
}
