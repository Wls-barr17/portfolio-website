import type { Localized } from '../i18n';

export type ProjectCategory =
  | 'Backend'
  | 'Frontend'
  | 'Mobile'
  | 'Database'
  | 'AI'
  | 'University'
  | 'Game'
  | 'Web'
  | 'Extension';

/** public = source on GitHub · private = repo not public · progress = repo exists, source pending */
export type ProjectStatus = 'public' | 'private' | 'progress';

export interface Decision {
  title: string;
  body: string;
}

export interface Project {
  id: string;
  title: string;
  year?: string;
  /** One-line summary shown on the card. */
  description: Localized;
  technologies: string[];
  categories: ProjectCategory[];
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  /** The situation and why it is hard. */
  context: Localized;
  /** What was built, at a high level. */
  approach: Localized;
  /** Request/data flow, top to bottom. */
  architecture: Localized<string[]>;
  /** Engineering decisions and the trade-offs behind them. */
  decisions: Localized<Decision[]>;
  /** Concrete capabilities delivered. */
  highlights: Localized<string[]>;
  /** Known limits and what comes next. */
  nextSteps: Localized<string[]>;
  /** Where the information comes from / source availability. */
  note?: Localized;
}
