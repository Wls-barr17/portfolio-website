export const socialLinks = {
  github: 'https://github.com/Wls-barr17',
  githubHandle: '@Wls-barr17',
  linkedin: 'https://www.linkedin.com/in/wilson-bbarrera',
  email: 'wilsonbarrera.ac@gmail.com',
  resume: '/documents/cv_wilsonbarrera.pdf',
  blog: 'https://notebook-personal-17.web.app/',
};

/** Section ids, in page order. Used by the navbar, terminal `cd` and scroll spy. */
export const sectionIds = [
  'about',
  'profile',
  'skills',
  'projects',
  'journey',
  'blog',
  'contact',
] as const;
export type SectionId = (typeof sectionIds)[number];
