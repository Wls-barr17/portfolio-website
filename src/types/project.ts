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

export interface Project {
  id: string;
  title: string;
  year?: string;
  description: Localized;
  technologies: string[];
  categories: ProjectCategory[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  problem: Localized;
  solution: Localized;
  architecture: Localized<string[]>;
  note?: Localized;
}
