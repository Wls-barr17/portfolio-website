import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 'domiflow-transaction-system',
    title: 'DomiFlow',
    description: {
      en: 'A delivery marketplace with a customer storefront, merchant and courier operations, and an admin CRM — backed by a transactional Spring Boot API.',
      es: 'Marketplace de domicilios con tienda para clientes, operación para comercios y repartidores, y un CRM de administración — sobre una API transaccional en Spring Boot.',
    },
    technologies: ['Java 17', 'Spring Boot 3', 'React', 'PostgreSQL', 'Supabase', 'JWT'],
    categories: ['Backend', 'Web', 'Database'],
    githubUrl: 'https://github.com/Wls-barr17/domiflow-transaction-system',
    featured: true,
    problem: {
      en: 'A delivery platform has to coordinate customers, merchants, couriers and administrators around the same orders, payments and inventory without inconsistencies.',
      es: 'Una plataforma de domicilios debe coordinar clientes, comercios, repartidores y administradores sobre los mismos pedidos, pagos e inventario sin inconsistencias.',
    },
    solution: {
      en: 'Role-based React app (customer, merchant, courier, CRM) on a Spring Boot REST API with JWT security and business rules in transactional services, over a PostgreSQL schema with constraints, triggers and views.',
      es: 'App React por roles (cliente, comercio, repartidor, CRM) sobre una API REST en Spring Boot con seguridad JWT y reglas de negocio en servicios transaccionales, con un esquema PostgreSQL con restricciones, triggers y vistas.',
    },
    architecture: {
      en: [
        'React 18 + Vite (role-based routes)',
        'Spring Boot REST API + JWT',
        'Transactional services (JdbcTemplate)',
        'PostgreSQL on Supabase',
      ],
      es: [
        'React 18 + Vite (rutas por rol)',
        'API REST Spring Boot + JWT',
        'Servicios transaccionales (JdbcTemplate)',
        'PostgreSQL en Supabase',
      ],
    },
    note: {
      en: 'Source is public. The schema covers identity, addresses, merchants, catalog, inventory, promotions, coupons, orders, payments, deliveries and ratings, with UML class and component diagrams. Demo merchants are fictional.',
      es: 'El código es público. El esquema cubre identidad, direcciones, comercios, catálogo, inventario, promociones, cupones, pedidos, pagos, entregas y calificaciones, con diagramas UML de clases y componentes. Los comercios de demo son ficticios.',
    },
  },
  {
    id: 'agroguardian-cattle-detection-model',
    title: 'AgroGuardian — Cattle Detection',
    year: '2026',
    description: {
      en: 'A computer vision system that detects, tracks and counts cattle in video using YOLOv8 and DeepSORT.',
      es: 'Sistema de visión por computador que detecta, rastrea y cuenta ganado en video con YOLOv8 y DeepSORT.',
    },
    technologies: ['Python', 'YOLOv8', 'DeepSORT', 'OpenCV', 'CUDA'],
    categories: ['AI'],
    githubUrl: 'https://github.com/Wls-barr17/agroguardian-cattle-detection-model',
    featured: true,
    problem: {
      en: 'Counting cattle in video can double-count animals that move through the frame more than once.',
      es: 'Contar ganado en video puede duplicar animales que cruzan el encuadre más de una vez.',
    },
    solution: {
      en: 'A video pipeline combining YOLOv8 detection, DeepSORT tracking, counting logic and annotated output, with custom models evaluated on precision, recall and mAP50.',
      es: 'Un pipeline de video que combina detección con YOLOv8, seguimiento con DeepSORT, lógica de conteo y salida anotada, con modelos propios evaluados con precision, recall y mAP50.',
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
      en: 'The project README documents this workflow. Performance figures are omitted here because they are not independently verified.',
      es: 'El README del proyecto documenta este flujo. Las métricas de rendimiento se omiten porque no han sido verificadas de forma independiente.',
    },
  },
  {
    id: 'homeos',
    title: 'HomeOS',
    year: '2025',
    description: {
      en: 'A mobile app to run your household: maintenance, finances, laundry, budget comparison, shopping lists and monthly dashboards in one place.',
      es: 'App móvil para gestionar el hogar: mantenimiento, finanzas, lavandería, comparación de presupuesto, listas y dashboards mensuales en un solo lugar.',
    },
    technologies: ['Kotlin', 'Jetpack Compose', 'Spring Boot', 'Supabase', 'Room', 'Retrofit'],
    categories: ['Mobile', 'Backend'],
    githubUrl: 'https://github.com/Wls-barr17/HomeOS',
    featured: true,
    problem: {
      en: 'Household management is scattered across notes, spreadsheets and reminders: bills, repairs, laundry, groceries and budgets rarely live in one place.',
      es: 'La gestión del hogar está dispersa en notas, hojas de cálculo y recordatorios: cuentas, reparaciones, lavandería, mercado y presupuestos casi nunca están en un solo lugar.',
    },
    solution: {
      en: 'An Android app with modules for finances, maintenance and repairs, laundry, lists and tracking, budget comparison and monthly dashboards, synced to a Spring Boot backend.',
      es: 'Una app Android con módulos de finanzas, mantenimiento y reparaciones, lavandería, listas y seguimiento, comparación de presupuesto y dashboards mensuales, sincronizada con un backend en Spring Boot.',
    },
    architecture: {
      en: [
        'Android (Kotlin, Compose, MVVM)',
        'Room local persistence',
        'Retrofit → Spring Boot API',
        'Supabase PostgreSQL + Gmail API reports',
      ],
      es: [
        'Android (Kotlin, Compose, MVVM)',
        'Persistencia local con Room',
        'Retrofit → API Spring Boot',
        'Supabase PostgreSQL + reportes con Gmail API',
      ],
    },
    note: {
      en: 'Stack as described on my résumé. The public repository does not yet contain the application source.',
      es: 'Stack según mi hoja de vida. El repositorio público aún no contiene el código fuente de la app.',
    },
  },
  {
    id: 'bullying-reporting-system',
    title: 'BullyBlock UMB',
    description: {
      en: 'A support and case-reporting platform for the Universidad Manuela Beltrán community, with a private student portal and a staff CRM.',
      es: 'Plataforma de apoyo y reporte de casos para la comunidad de la Universidad Manuela Beltrán, con un portal privado para estudiantes y un CRM para el equipo.',
    },
    technologies: ['Java', 'Spring Boot', 'JavaScript', 'MySQL', 'Docker'],
    categories: ['University', 'Web', 'Backend'],
    githubUrl: 'https://github.com/Wls-barr17/bullying-reporting-system',
    problem: {
      en: 'Students need a safe, confidential way to report bullying and campus safety concerns — and staff need a structured way to follow up.',
      es: 'Los estudiantes necesitan una forma segura y confidencial de reportar acoso y problemas de seguridad — y el equipo necesita una forma ordenada de hacer seguimiento.',
    },
    solution: {
      en: 'Confidential reports with private tracking codes, counseling appointments, a staff CRM to assign cases and export CSVs, and an admin-only role panel.',
      es: 'Reportes confidenciales con código privado de seguimiento, citas de orientación, un CRM para asignar casos y exportar CSV, y un panel de roles solo para administradores.',
    },
    architecture: {
      en: [
        'Student portal + staff CRM',
        'Spring Boot API (role checks)',
        'MySQL database',
        'Docker Compose',
      ],
      es: [
        'Portal estudiantil + CRM',
        'API Spring Boot (control de roles)',
        'Base de datos MySQL',
        'Docker Compose',
      ],
    },
    note: {
      en: 'Source is public and runs with Docker Compose (frontend, Spring Boot API and MySQL). Includes light and dark themes.',
      es: 'El código es público y corre con Docker Compose (frontend, API Spring Boot y MySQL). Incluye temas claro y oscuro.',
    },
  },
  {
    id: 'outfitly-ai-telegram',
    title: 'Outfitly AI Telegram',
    year: '2025',
    description: {
      en: 'A Telegram bot that suggests outfits from the weather and each user’s style preferences.',
      es: 'Bot de Telegram que sugiere outfits según el clima y las preferencias de estilo de cada usuario.',
    },
    technologies: ['Python', 'Telegram Bot API', 'Weather API'],
    categories: ['Backend', 'AI'],
    githubUrl: 'https://github.com/Wls-barr17/outfitly-ai-telegram',
    problem: {
      en: 'Helping people choose an outfit using the weather and their personal style preferences.',
      es: 'Ayudar a las personas a elegir qué ponerse según el clima y sus preferencias de estilo.',
    },
    solution: {
      en: 'Weather-aware suggestions, preference management and independent sessions per user, with bot logic, external queries and recommendations kept separate.',
      es: 'Sugerencias según el clima, gestión de preferencias y sesiones independientes por usuario, separando la lógica del bot, las consultas externas y las recomendaciones.',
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
      en: 'The public repository currently contains documentation; implementation details could not be verified from published source files.',
      es: 'El repositorio público contiene por ahora documentación; los detalles de implementación no pudieron verificarse con archivos fuente publicados.',
    },
  },
  {
    id: 'gym-scanner-model',
    title: 'Gym Scanner',
    description: {
      en: 'A mobile app that scans gym equipment and tells you which exercises you can do with it — and lets you build your own routines if your gym has no app.',
      es: 'App móvil que escanea los implementos del gimnasio y te indica qué ejercicios puedes hacer con ellos — y te deja crear tus rutinas si tu gym no tiene app propia.',
    },
    technologies: ['Mobile', 'Computer Vision'],
    categories: ['Mobile', 'AI'],
    // Add githubUrl: 'https://github.com/Wls-barr17/gym-scanner-model' once the repository is public.
    problem: {
      en: 'Many gyms have no app of their own, and beginners often don’t know what a machine is for or how to use it in a routine.',
      es: 'Muchos gimnasios no tienen app propia, y quien empieza a menudo no sabe para qué sirve una máquina ni cómo incluirla en una rutina.',
    },
    solution: {
      en: 'Point the camera at a piece of equipment, recognise it, get suggested exercises, and save them into custom routines.',
      es: 'Apuntas la cámara a un implemento, la app lo reconoce, te sugiere ejercicios y puedes guardarlos en rutinas personalizadas.',
    },
    architecture: {
      en: ['Camera scan', 'Equipment recognition model', 'Exercise suggestions', 'Custom routines'],
      es: [
        'Escaneo con cámara',
        'Modelo de reconocimiento de implementos',
        'Sugerencia de ejercicios',
        'Rutinas personalizadas',
      ],
    },
    note: {
      en: 'The repository is not public yet, so no GitHub link is shown.',
      es: 'El repositorio aún no es público, por eso no se muestra el enlace a GitHub.',
    },
  },
  {
    id: 'chrome-task-extension',
    title: 'Chrome Task Extension',
    description: {
      en: 'A free, open-source Chrome extension to organize bookmarks into categorized grids — add links by hand or import whole bookmark folders as titled cells.',
      es: 'Extensión de Chrome gratuita y open source para organizar marcadores en cuadrículas por categoría — agrega enlaces a mano o importa carpetas completas de marcadores como celdas con título.',
    },
    technologies: ['Chrome Extension', 'JavaScript'],
    categories: ['Extension', 'Web'],
    githubUrl: 'https://github.com/Wls-barr17/chrome-task-extension',
    problem: {
      en: 'Browser bookmarks quickly turn into long, hard-to-scan lists, and grid-style organizers make you rebuild everything by hand.',
      es: 'Los marcadores del navegador se vuelven listas largas y difíciles de recorrer, y los organizadores en cuadrícula te obligan a reconstruir todo a mano.',
    },
    solution: {
      en: 'A grid-style start page: add bookmarks manually, or import existing bookmark folders so each folder becomes a titled section with direct link cells.',
      es: 'Un tablero en cuadrícula tipo página de inicio: agrega marcadores manualmente o importa tus carpetas existentes para que cada carpeta sea una sección con título y celdas de acceso directo.',
    },
    architecture: {
      en: [
        'Chrome bookmarks API',
        'Folder → titled section import',
        'Grid of link cells',
        'Local storage',
      ],
      es: [
        'API de marcadores de Chrome',
        'Importación carpeta → sección',
        'Cuadrícula de enlaces',
        'Almacenamiento local',
      ],
    },
    note: {
      en: 'Open source. The repository is public but its source code has not been published yet.',
      es: 'Open source. El repositorio es público pero su código fuente aún no se ha publicado.',
    },
  },
];
