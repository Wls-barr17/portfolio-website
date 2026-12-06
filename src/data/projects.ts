import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 'agroguardian-cattle-detection-model',
    title: 'AgroGuardian — Cattle Detection',
    year: '2026',
    description: {
      en: 'A Python project for detecting, tracking and counting cattle in video, documented with YOLOv8 and DeepSORT.',
      es: 'Proyecto en Python para detectar, rastrear y contar ganado en video, documentado con YOLOv8 y DeepSORT.',
    },
    technologies: ['Python', 'YOLOv8', 'DeepSORT', 'OpenCV', 'CUDA'],
    categories: ['AI', 'Backend'],
    githubUrl: 'https://github.com/Wls-barr17/agroguardian-cattle-detection-model',
    featured: true,
    problem: {
      en: 'Counting cattle in video can double-count animals that move through the frame more than once.',
      es: 'Contar ganado en video puede duplicar animales que cruzan el encuadre más de una vez.',
    },
    solution: {
      en: 'The repository documents a video pipeline combining YOLOv8 detection, DeepSORT tracking, counting logic and annotated output.',
      es: 'El repositorio documenta un pipeline de video que combina detección con YOLOv8, seguimiento con DeepSORT, lógica de conteo y salida anotada.',
    },
    architecture: {
      en: [
        'Input video frames',
        'YOLOv8 detection',
        'DeepSORT tracking',
        'Counting and annotated video',
      ],
      es: [
        'Frames de video',
        'Detección con YOLOv8',
        'Seguimiento con DeepSORT',
        'Conteo y video anotado',
      ],
    },
    note: {
      en: 'The project README documents this workflow. Its performance figures are omitted here because they are not independently verified.',
      es: 'El README del proyecto documenta este flujo. Las métricas de rendimiento se omiten porque no han sido verificadas de forma independiente.',
    },
  },
  {
    id: 'homeos',
    title: 'HomeOS',
    description: {
      en: 'A web system described as comparing prices and promotions from nearby Ara and D1 markets using scraped market data.',
      es: 'Sistema web descrito para comparar precios y promociones de mercados Ara y D1 cercanos usando datos obtenidos por scraping.',
    },
    technologies: [],
    categories: ['Web'],
    githubUrl: 'https://github.com/Wls-barr17/HomeOS',
    featured: true,
    problem: {
      en: 'The repository describes shoppers comparing prices and sales across nearby markets.',
      es: 'El repositorio describe a compradores comparando precios y ofertas entre mercados cercanos.',
    },
    solution: {
      en: 'Its README describes a web system that gathers market data from Ara and D1 for price comparison.',
      es: 'Su README describe un sistema web que reúne datos de Ara y D1 para comparar precios.',
    },
    architecture: {
      en: ['Ara and D1 market data', 'Scraped prices and promotions', 'Web comparison system'],
      es: [
        'Datos de mercados Ara y D1',
        'Precios y promociones por scraping',
        'Sistema web de comparación',
      ],
    },
    note: {
      en: 'The public repository currently contains its README and .gitignore; application source code is not visible there, so implementation details could not be verified.',
      es: 'El repositorio público contiene por ahora su README y .gitignore; el código fuente no es visible, así que los detalles de implementación no pudieron verificarse.',
    },
  },
  {
    id: 'outfitly-ai-telegram',
    title: 'Outfitly AI Telegram',
    year: '2025',
    description: {
      en: 'A Telegram outfit-suggestion bot using weather data and per-user style preferences.',
      es: 'Bot de Telegram que sugiere outfits usando datos del clima y preferencias de estilo por usuario.',
    },
    technologies: ['Python', 'Telegram Bot API', 'Weather API'],
    categories: ['Backend', 'AI'],
    githubUrl: 'https://github.com/Wls-barr17/outfitly-ai-telegram',
    problem: {
      en: 'Helping people choose an outfit using the weather and their personal style preferences.',
      es: 'Ayudar a las personas a elegir qué ponerse según el clima y sus preferencias de estilo.',
    },
    solution: {
      en: 'A Telegram bot with weather-aware suggestions, preference management and independent sessions per user.',
      es: 'Un bot de Telegram con sugerencias según el clima, gestión de preferencias y sesiones independientes por usuario.',
    },
    architecture: {
      en: [
        'Telegram chat',
        'Python bot logic',
        'Weather API + user preferences',
        'Recommendation engine',
      ],
      es: [
        'Chat de Telegram',
        'Lógica del bot en Python',
        'API del clima + preferencias',
        'Motor de recomendaciones',
      ],
    },
    note: {
      en: 'The public repository currently contains documentation only; implementation details could not be verified from published source files.',
      es: 'El repositorio público contiene por ahora solo documentación; los detalles de implementación no pudieron verificarse con archivos fuente publicados.',
    },
  },
  {
    id: 'music-fetch-app',
    title: 'Music Fetch App',
    description: {
      en: 'An Android music app with authentication, music browsing and streaming, integrated with Firebase and Firestore.',
      es: 'App Android de música con autenticación, exploración y streaming, integrada con Firebase y Firestore.',
    },
    technologies: ['Java', 'Android', 'Firebase', 'Firestore', 'Volley'],
    categories: ['Mobile', 'Backend'],
    githubUrl: 'https://github.com/Wls-barr17/music-fetch-app',
    problem: {
      en: 'A mobile music app with account access and music content as its focus.',
      es: 'Una app móvil de música centrada en el acceso con cuenta y el contenido musical.',
    },
    solution: {
      en: 'An Android application using Firebase Authentication, Firestore and Volley networking.',
      es: 'Aplicación Android con Firebase Authentication, Firestore y red con Volley.',
    },
    architecture: {
      en: [
        'Android app (Java)',
        'Firebase Authentication',
        'Firestore music data',
        'Volley networking',
      ],
      es: [
        'App Android (Java)',
        'Firebase Authentication',
        'Datos musicales en Firestore',
        'Red con Volley',
      ],
    },
    note: {
      en: 'The repository includes Android application source. Its README lists an activity-based architecture.',
      es: 'El repositorio incluye el código fuente de la app Android. Su README describe una arquitectura basada en activities.',
    },
  },
  {
    id: 'slime-wars-game',
    title: 'Slime Wars',
    year: '2023',
    description: {
      en: 'A local two-player arena fighting game built with GameMaker Studio 2 and GML.',
      es: 'Juego de pelea local para dos jugadores hecho con GameMaker Studio 2 y GML.',
    },
    technologies: ['GameMaker Studio 2', 'GML', 'Aseprite'],
    categories: ['Game'],
    githubUrl: 'https://github.com/Wls-barr17/slime-wars-game',
    problem: {
      en: 'Create a compact local multiplayer game where two players can move, fight and compete in an arena.',
      es: 'Crear un juego multijugador local compacto donde dos jugadores se muevan, peleen y compitan en una arena.',
    },
    solution: {
      en: 'Movement, hitboxes, attacks, health, power-ups, particles, audio and round restarts, organized as independent systems.',
      es: 'Movimiento, hitboxes, ataques, vida, power-ups, partículas, audio y reinicio de rondas, organizados como sistemas independientes.',
    },
    architecture: {
      en: [
        'GameMaker Studio 2',
        'Movement and collision systems',
        'Combat and health systems',
        'Power-ups and rounds',
      ],
      es: [
        'GameMaker Studio 2',
        'Sistemas de movimiento y colisión',
        'Sistemas de combate y vida',
        'Power-ups y rondas',
      ],
    },
    note: {
      en: 'The repository includes the GameMaker project. Its README says gameplay screenshots are still to be added.',
      es: 'El repositorio incluye el proyecto de GameMaker. Su README indica que faltan capturas del juego.',
    },
  },
  {
    id: 'university-bullying-reporting-system',
    title: 'University Bullying Reporting System',
    description: {
      en: 'A university-focused website for bullying case reporting, with forum and appointment features.',
      es: 'Sitio web universitario para reportar casos de acoso, con foro y gestión de citas.',
    },
    technologies: ['PHP', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    categories: ['University', 'Web', 'Backend'],
    githubUrl: 'https://github.com/Wls-barr17/university-bullying-reporting-system',
    problem: {
      en: 'Students should be able to report and discuss bullying cases at their university.',
      es: 'Los estudiantes deberían poder reportar y conversar sobre casos de acoso en su universidad.',
    },
    solution: {
      en: 'The published files include pages and handlers for reports, login, forums and appointments.',
      es: 'Los archivos publicados incluyen páginas y handlers para reportes, login, foros y citas.',
    },
    architecture: {
      en: ['HTML, CSS and JavaScript pages', 'PHP handlers', 'SQL data file'],
      es: ['Páginas HTML, CSS y JavaScript', 'Handlers en PHP', 'Archivo de datos SQL'],
    },
    note: {
      en: 'Based on the repository description and visible file list; a deployed system has not been verified.',
      es: 'Basado en la descripción del repositorio y sus archivos visibles; no se ha verificado un sistema desplegado.',
    },
  },
  {
    id: 'parche-me',
    title: 'PARche.me',
    description: {
      en: 'Project details are pending a public repository link.',
      es: 'Los detalles del proyecto están pendientes de un enlace público al repositorio.',
    },
    technologies: [],
    categories: [],
    problem: {
      en: 'Project details are not available from the provided repository URL.',
      es: 'Los detalles no están disponibles en la URL de repositorio proporcionada.',
    },
    solution: {
      en: 'The description will be added once a working public repository link is available.',
      es: 'La descripción se agregará cuando haya un enlace público funcional.',
    },
    architecture: {
      en: ['Details pending verification'],
      es: ['Detalles pendientes de verificación'],
    },
    note: {
      en: 'The supplied GitHub URL returned a 404, so no GitHub button is shown until the link is corrected.',
      es: 'La URL de GitHub proporcionada devolvió 404, así que no se muestra botón hasta corregir el enlace.',
    },
  },
];
