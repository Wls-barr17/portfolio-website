import type { ReactNode } from 'react';

export const Hl = ({ children }: { children: ReactNode }) => (
  <span className="t-hl">{children}</span>
);
export const Dim = ({ children }: { children: ReactNode }) => (
  <span className="t-dim">{children}</span>
);
