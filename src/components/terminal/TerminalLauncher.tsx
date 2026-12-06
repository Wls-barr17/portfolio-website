import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SquareTerminal, X } from 'lucide-react';
import { usePreferences } from '../../context/preferences';
import { Terminal } from './Terminal';

/** Floating button (and Ctrl/⌘+K or `) that opens the terminal from anywhere on the page. */
export function TerminalLauncher() {
  const { t } = usePreferences();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const typing = target.closest('input, textarea, [contenteditable="true"]');
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '`' && !typing)) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <button
        ref={triggerRef}
        className="terminal-fab"
        onClick={() => setOpen(true)}
        aria-label={t.a11y.openTerminal}
        aria-expanded={open}
        title={`${t.a11y.openTerminal} (Ctrl+K)`}
      >
        <SquareTerminal size={20} />
        <kbd>Ctrl K</kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="terminal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              className="terminal-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={t.terminal.title}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <button
                className="icon-button terminal-close"
                onClick={close}
                aria-label={t.a11y.closeTerminal}
              >
                <X size={16} />
              </button>
              <Terminal autoFocus onNavigate={close} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
