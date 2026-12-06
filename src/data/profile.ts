import type { Localized } from '../i18n';

/** Skill groups as listed on the résumé (public/documents/cv_wilsonbarrera.pdf). */
export const skillGroups: Array<{ id: string; title: Localized; items: string[] }> = [
  {
    id: 'languages',
    title: { en: 'Languages', es: 'Lenguajes' },
    items: ['Java', 'Kotlin', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'GML'],
  },
  {
    id: 'backend',
    title: { en: 'Backend', es: 'Backend' },
    items: ['Spring Boot', 'Spring Web', 'JPA / Hibernate', 'REST APIs', 'Node.js'],
  },
  {
    id: 'mobile',
    title: { en: 'Mobile', es: 'Móvil' },
    items: ['Android', 'Jetpack Compose', 'Room', 'Retrofit', 'MVVM'],
  },
  {
    id: 'databases',
    title: { en: 'Databases', es: 'Bases de datos' },
    items: ['MySQL', 'PostgreSQL', 'Supabase', 'Firestore'],
  },
  {
    id: 'ai',
    title: { en: 'Computer vision & AI', es: 'Visión e IA' },
    items: ['YOLOv8', 'OpenCV', 'DeepSORT', 'Machine Learning', 'CUDA'],
  },
  {
    id: 'tools',
    title: { en: 'Cloud & tools', es: 'Cloud y herramientas' },
    items: ['Google Cloud', 'Git', 'GitHub', 'Linux', 'Jira', 'Figma', 'Docker', 'Postman'],
  },
];

/** Add a `url` to any entry to link its credential (Credly, Google, etc.). */
export const certifications: Array<{ name: string; issuer?: string; year: string; url?: string }> =
  [
    { name: 'Cloud Computing Foundations', issuer: 'Google Cloud', year: '2026' },
    { name: 'Enterprise Design Thinking Practitioner', issuer: 'IBM', year: '2025' },
    { name: 'Enterprise Design Thinking — Team Essentials for AI', issuer: 'IBM', year: '2025' },
    { name: 'Scrum Fundamentals Certified', issuer: 'SCRUMstudy', year: '2024' },
    { name: 'Six Sigma Yellow Belt', year: '2024' },
  ];

export type LanguageLevel = 'native' | 'advanced' | 'intermediate';

export const spokenLanguages: Array<{
  name: Localized;
  level: LanguageLevel;
  /** Short level shown in the terminal, e.g. "B2+". */
  short: Localized;
  detail: Localized;
  value: number;
  flag: string;
}> = [
  {
    name: { en: 'Spanish', es: 'Español' },
    level: 'native',
    short: { en: 'native', es: 'nativo' },
    detail: { en: 'Mother tongue', es: 'Lengua materna' },
    value: 100,
    flag: 'ES',
  },
  {
    name: { en: 'English', es: 'Inglés' },
    level: 'advanced',
    short: { en: 'B2+', es: 'B2+' },
    detail: { en: 'B2+ · Cambridge First Certificate', es: 'B2+ · Cambridge First Certificate' },
    value: 82,
    flag: 'EN',
  },
  {
    name: { en: 'Italian', es: 'Italiano' },
    level: 'intermediate',
    short: { en: 'intermediate', es: 'intermedio' },
    detail: { en: 'Intermediate', es: 'Intermedio' },
    value: 55,
    flag: 'IT',
  },
];

export const education: Array<{ title: Localized; school: string; period: Localized }> = [
  {
    title: { en: 'B.S. in Software Engineering', es: 'Ingeniería de Software' },
    school: 'Universidad Manuela Beltrán · Colombia',
    period: { en: '2023 — Present', es: '2023 — Actualidad' },
  },
  {
    title: { en: 'UAS (drone) Pilot', es: 'Piloto UAS (drones)' },
    school: 'Academia Aeronáutica de Colombia',
    period: { en: 'Jan — Jun 2026', es: 'Ene — Jun 2026' },
  },
];

export const methodologies = [
  'Scrum',
  'Design Thinking',
  'Six Sigma · Yellow Belt',
  'Clean Code',
  'MVVM',
];

export type TimelineKind = 'edu' | 'work' | 'project' | 'cert';

export const timeline: Array<{
  hash: string;
  year: string;
  kind: TimelineKind;
  title: Localized;
  body: Localized;
  current?: boolean;
}> = [
  {
    hash: 'a9f3c1e',
    year: '2026',
    kind: 'project',
    title: { en: 'AgroGuardian — cattle detection', es: 'AgroGuardian — detección de ganado' },
    body: {
      en: 'Computer vision system with YOLOv8 + DeepSORT; custom models evaluated with precision, recall and mAP50.',
      es: 'Sistema de visión con YOLOv8 + DeepSORT; modelos propios evaluados con precision, recall y mAP50.',
    },
  },
  {
    hash: '7c2e0b4',
    year: '2026',
    kind: 'edu',
    title: { en: 'UAS Pilot program', es: 'Programa de Piloto UAS' },
    body: {
      en: 'Academia Aeronáutica de Colombia, January — June 2026.',
      es: 'Academia Aeronáutica de Colombia, enero — junio 2026.',
    },
  },
  {
    hash: '5d81f9a',
    year: '2026',
    kind: 'cert',
    title: { en: 'Google Cloud Computing Foundations', es: 'Google Cloud Computing Foundations' },
    body: { en: 'Cloud fundamentals certificate.', es: 'Certificado de fundamentos de cloud.' },
  },
  {
    hash: 'e47b2d0',
    year: '2025',
    kind: 'project',
    title: { en: 'HomeOS app + Outfitly bot', es: 'App HomeOS + bot Outfitly' },
    body: {
      en: 'Android app (Kotlin, Compose, MVVM) with a Spring Boot + Supabase backend and Gmail API reports; Telegram outfit assistant in Python.',
      es: 'App Android (Kotlin, Compose, MVVM) con backend Spring Boot + Supabase y reportes vía Gmail API; asistente de outfits en Telegram con Python.',
    },
  },
  {
    hash: '3a6c8e1',
    year: '2025',
    kind: 'cert',
    title: { en: 'IBM Enterprise Design Thinking', es: 'IBM Enterprise Design Thinking' },
    body: {
      en: 'Practitioner and Team Essentials for AI badges.',
      es: 'Insignias Practitioner y Team Essentials for AI.',
    },
  },
  {
    hash: 'b19d4f7',
    year: '2024',
    kind: 'work',
    current: true,
    title: { en: 'Freelance developer', es: 'Desarrollador freelance' },
    body: {
      en: 'REST APIs with Spring Boot, auth endpoints, CRUD and SQL/Firebase persistence with a modular, clean-code approach.',
      es: 'APIs REST con Spring Boot, endpoints de autenticación, CRUD y persistencia SQL/Firebase con enfoque modular y clean code.',
    },
  },
  {
    hash: '0f5a7c3',
    year: '2024',
    kind: 'cert',
    title: {
      en: 'Scrum Fundamentals & Six Sigma Yellow Belt',
      es: 'Scrum Fundamentals y Six Sigma Yellow Belt',
    },
    body: {
      en: 'Agile and process-quality foundations.',
      es: 'Bases de agilidad y calidad de procesos.',
    },
  },
  {
    hash: '9e2b6d8',
    year: '2023',
    kind: 'edu',
    current: true,
    title: { en: 'Started Software Engineering', es: 'Inicio de Ingeniería de Software' },
    body: {
      en: 'Universidad Manuela Beltrán. First shipped project: Slime Wars, a 2D local multiplayer game.',
      es: 'Universidad Manuela Beltrán. Primer proyecto terminado: Slime Wars, un juego 2D multijugador local.',
    },
  },
];
