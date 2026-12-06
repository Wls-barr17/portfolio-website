import type { Project } from '../types/project';

/**
 * Case studies are written from each repository's README and source.
 * Projects without public source (status 'private' / 'progress') describe intent and design,
 * and say so in `note`.
 */
export const projects: Project[] = [
  {
    id: 'domiflow-transaction-system',
    title: 'DomiFlow',
    description: {
      en: 'Delivery marketplace with customer, merchant, courier and admin roles on a transactional Spring Boot + PostgreSQL core.',
      es: 'Marketplace de domicilios con roles de cliente, comercio, repartidor y administrador sobre un núcleo transaccional Spring Boot + PostgreSQL.',
    },
    technologies: ['Java 17', 'Spring Boot 3', 'PostgreSQL', 'Supabase', 'JWT', 'React', 'Wompi'],
    categories: ['Backend', 'Database', 'Web'],
    status: 'public',
    githubUrl: 'https://github.com/Wls-barr17/domiflow-transaction-system',
    featured: true,
    context: {
      en: 'A delivery marketplace is a concurrency problem disguised as a shopping app. Several customers can buy the last unit of a product at the same time, merchants edit inventory while orders arrive, couriers pick up deliveries, and payments confirm asynchronously. Every one of those actors writes to the same orders, stock and payments — and none of them can be allowed to leave the system in an inconsistent state.',
      es: 'Un marketplace de domicilios es un problema de concurrencia disfrazado de app de compras. Varios clientes pueden comprar la última unidad de un producto al mismo tiempo, los comercios editan inventario mientras entran pedidos, los repartidores toman entregas y los pagos se confirman de forma asíncrona. Todos esos actores escriben sobre los mismos pedidos, stock y pagos — y ninguno puede dejar el sistema en un estado inconsistente.',
    },
    approach: {
      en: 'I designed the data model first: a normalized PostgreSQL schema covering identity, addresses, merchants, schedules, catalog, inventory, promotions, coupons, orders, payments, deliveries, notifications and ratings — enforced with foreign keys, CHECK constraints, triggers and views. On top of it, a Spring Boot REST API owns all business rules inside transactional services, secured with stateless JWT. A single React app serves four role-specific workspaces (customer, merchant, courier and admin CRM) with route-level permissions.',
      es: 'Diseñé primero el modelo de datos: un esquema PostgreSQL normalizado que cubre identidad, direcciones, comercios, horarios, catálogo, inventario, promociones, cupones, pedidos, pagos, entregas, notificaciones y calificaciones — protegido con claves foráneas, restricciones CHECK, triggers y vistas. Encima, una API REST en Spring Boot concentra las reglas de negocio en servicios transaccionales, con seguridad JWT sin estado. Una sola app React sirve cuatro espacios por rol (cliente, comercio, repartidor y CRM) con permisos por ruta.',
    },
    architecture: {
      en: [
        'React 18 + Vite · role-based routes',
        'Spring Boot REST API · JWT filter',
        'Transactional services · JdbcTemplate',
        'PostgreSQL (Supabase) · triggers & views',
        'Wompi sandbox · signed checkout + webhooks',
      ],
      es: [
        'React 18 + Vite · rutas por rol',
        'API REST Spring Boot · filtro JWT',
        'Servicios transaccionales · JdbcTemplate',
        'PostgreSQL (Supabase) · triggers y vistas',
        'Wompi sandbox · checkout firmado + webhooks',
      ],
    },
    decisions: {
      en: [
        {
          title: 'Pessimistic locking at checkout',
          body: 'Order creation reads each product and its inventory row with SELECT … FOR UPDATE inside one transaction. Two buyers racing for the last unit are serialized by the database instead of by hope; the loser gets a 409 Conflict listing exactly which items ran out and how many are left.',
        },
        {
          title: 'Stock as a ledger, not just a number',
          body: 'Every sale and every restock writes a row to stock_movements with its order, actor and delta. The inventory count is auditable, and a cancellation re-credits stock with ON CONFLICT DO NOTHING, so retrying the same cancellation can never restock twice.',
        },
        {
          title: 'Database-enforced invariants',
          body: 'Rules that must never break live in the schema: constraints, triggers that create role profiles and initialize inventory, and updated_at maintenance on every table. The API can be wrong; the data still can’t be.',
        },
        {
          title: 'Payments verified server-side',
          body: 'The Wompi checkout is signed with a SHA-256 integrity hash computed on the server, and incoming webhook events are accepted only after their checksum is recomputed and matched. The browser never decides whether something was paid.',
        },
      ],
      es: [
        {
          title: 'Bloqueo pesimista en el checkout',
          body: 'La creación del pedido lee cada producto y su fila de inventario con SELECT … FOR UPDATE dentro de una sola transacción. Dos compradores que compiten por la última unidad quedan serializados por la base de datos, no por suerte; el que pierde recibe un 409 Conflict con el detalle exacto de qué se agotó y cuánto queda.',
        },
        {
          title: 'El stock como libro contable',
          body: 'Cada venta y cada reintegro escribe una fila en stock_movements con su pedido, actor y delta. El inventario es auditable, y una cancelación reintegra el stock con ON CONFLICT DO NOTHING, así que repetir la misma cancelación nunca devuelve el stock dos veces.',
        },
        {
          title: 'Invariantes en la base de datos',
          body: 'Las reglas que nunca deben romperse viven en el esquema: restricciones, triggers que crean perfiles por rol e inicializan inventario, y updated_at en cada tabla. La API puede equivocarse; los datos no.',
        },
        {
          title: 'Pagos verificados en el servidor',
          body: 'El checkout de Wompi se firma con un hash de integridad SHA-256 calculado en el servidor, y los eventos del webhook solo se aceptan si su checksum se recalcula y coincide. El navegador nunca decide si algo fue pagado.',
        },
      ],
    },
    highlights: {
      en: [
        'Four role workspaces: storefront, merchant ops, courier deliveries and admin CRM',
        'Oversell-safe checkout with per-item out-of-stock feedback',
        'Auditable inventory ledger with idempotent restocks on cancellation',
        'Signed sandbox payments with webhook checksum verification',
        'UML class/DAO and component diagrams kept in the repo',
        'Offline demo mode with fictional merchants, no backend required',
      ],
      es: [
        'Cuatro espacios por rol: tienda, operación del comercio, entregas y CRM',
        'Checkout sin sobreventa con detalle de productos agotados',
        'Inventario auditable con reintegros idempotentes al cancelar',
        'Pagos sandbox firmados con verificación de checksum en webhooks',
        'Diagramas UML de clases/DAO y componentes en el repositorio',
        'Modo demo sin backend con comercios ficticios',
      ],
    },
    nextSteps: {
      en: [
        'Extract the DAO layer shown in the UML diagram — services currently query through JdbcTemplate directly',
        'Integration tests that race concurrent checkouts against a real PostgreSQL instance',
        'Move from sandbox to production payment keys behind proper secret management',
      ],
      es: [
        'Extraer la capa DAO del diagrama UML — hoy los servicios consultan directo con JdbcTemplate',
        'Pruebas de integración que pongan a competir checkouts concurrentes contra un PostgreSQL real',
        'Pasar de llaves sandbox a producción con una gestión de secretos adecuada',
      ],
    },
    note: {
      en: 'Source is public. Demo merchants and accounts are fictional.',
      es: 'El código es público. Los comercios y cuentas de demo son ficticios.',
    },
  },
  {
    id: 'agroguardian-cattle-detection-model',
    title: 'AgroGuardian',
    year: '2026',
    description: {
      en: 'Computer-vision pipeline that detects, tracks and counts cattle in drone video with YOLOv8 and DeepSORT.',
      es: 'Pipeline de visión por computador que detecta, rastrea y cuenta ganado en video de dron con YOLOv8 y DeepSORT.',
    },
    technologies: ['Python', 'YOLOv8', 'DeepSORT', 'OpenCV', 'CUDA'],
    categories: ['AI'],
    status: 'public',
    githubUrl: 'https://github.com/Wls-barr17/agroguardian-cattle-detection-model',
    featured: true,
    context: {
      en: 'Counting cattle by hand from a field — or from hours of drone footage — is slow and error-prone. Automating it is harder than running a detector: animals move, overlap, leave and re-enter the frame. A detector alone sees boxes per frame; it has no idea whether the cow in frame 300 is the same one from frame 40, so naive counting double-counts.',
      es: 'Contar ganado a mano en el campo — o revisando horas de video de dron — es lento y propenso a errores. Automatizarlo es más difícil que correr un detector: los animales se mueven, se superponen, salen y vuelven a entrar al encuadre. Un detector solo ve cajas por frame; no sabe si la vaca del frame 300 es la misma del frame 40, así que el conteo ingenuo cuenta doble.',
    },
    approach: {
      en: 'A modular pipeline with one responsibility per module: detection (YOLOv8, fine-tuned on a custom single-class cattle dataset), tracking (DeepSORT assigns a stable ID per animal), counting, visualization and a single configuration file. A CLI runs inference on any video, and a separate training script handles dataset splits, augmentation and evaluation on precision, recall and mAP50 — with CUDA acceleration when a GPU is available.',
      es: 'Un pipeline modular con una responsabilidad por módulo: detección (YOLOv8 ajustado con un dataset propio de una sola clase), seguimiento (DeepSORT asigna un ID estable por animal), conteo, visualización y un único archivo de configuración. Un CLI procesa cualquier video, y un script de entrenamiento aparte maneja la división del dataset, el aumento de datos y la evaluación con precision, recall y mAP50 — con aceleración CUDA si hay GPU.',
    },
    architecture: {
      en: [
        'Video frames (OpenCV)',
        'YOLOv8 detector · custom weights',
        'DeepSORT tracker · stable IDs',
        'Stationary-based counter',
        'Annotated video + HUD',
      ],
      es: [
        'Frames de video (OpenCV)',
        'Detector YOLOv8 · pesos propios',
        'Tracker DeepSORT · IDs estables',
        'Contador por estacionariedad',
        'Video anotado + HUD',
      ],
    },
    decisions: {
      en: [
        {
          title: 'Count when still, not when seen',
          body: 'An ID is counted only after its box center stays within a pixel threshold for N consecutive frames, and each ID is counted once. This trades a little latency for far fewer duplicates caused by fast movement or brief tracker mix-ups.',
        },
        {
          title: 'Detection and tracking as separate concerns',
          body: 'YOLOv8 answers “what is in this frame”; DeepSORT answers “who is this across frames”. Keeping them behind separate modules lets either be swapped or retuned without touching the counting logic.',
        },
        {
          title: 'One config file for every knob',
          body: 'Confidence and IoU thresholds, image size, tracker age, movement threshold and frame skipping live in config.py. Tuning for a new field, altitude or camera is a configuration change, not a code change.',
        },
        {
          title: 'Fine-tune instead of relying on COCO',
          body: 'The generic COCO “cow” class works from the ground but struggles from a drone. A single-class model trained on aerial footage, with train/val/test splits, gives evaluation numbers that actually reflect the use case.',
        },
      ],
      es: [
        {
          title: 'Contar cuando está quieta, no cuando aparece',
          body: 'Un ID se cuenta solo cuando el centro de su caja se mantiene dentro de un umbral de píxeles durante N frames seguidos, y cada ID se cuenta una vez. Se cambia un poco de latencia por muchos menos duplicados causados por movimientos rápidos o confusiones breves del tracker.',
        },
        {
          title: 'Detección y seguimiento separados',
          body: 'YOLOv8 responde “qué hay en este frame”; DeepSORT responde “quién es este a lo largo de los frames”. Tenerlos en módulos separados permite cambiar o reajustar cualquiera sin tocar la lógica de conteo.',
        },
        {
          title: 'Un archivo de configuración para todo',
          body: 'Umbrales de confianza e IoU, tamaño de imagen, edad del tracker, umbral de movimiento y salto de frames viven en config.py. Ajustarlo para otro campo, altura o cámara es un cambio de configuración, no de código.',
        },
        {
          title: 'Entrenar en lugar de depender de COCO',
          body: 'La clase genérica “cow” de COCO funciona desde el suelo pero falla desde un dron. Un modelo de una clase entrenado con tomas aéreas, con división train/val/test, da métricas que sí reflejan el caso de uso.',
        },
      ],
    },
    highlights: {
      en: [
        'Custom-trained YOLOv8 weights shipped in the repository',
        'CLI for inference and for training, plus a system self-check script',
        'GPU-ready (CUDA) with a CPU fallback',
        'Annotated output video with IDs, running count and HUD',
        'Documented bug review: fixed a mis-indented branch that silently disabled a class counter',
      ],
      es: [
        'Pesos YOLOv8 entrenados incluidos en el repositorio',
        'CLI para inferencia y entrenamiento, más un script de autodiagnóstico',
        'Listo para GPU (CUDA) con respaldo en CPU',
        'Video de salida anotado con IDs, conteo acumulado y HUD',
        'Revisión de bugs documentada: se corrigió una rama mal indentada que desactivaba en silencio un contador',
      ],
    },
    nextSteps: {
      en: [
        'Publish a reproducible benchmark (dataset card + fixed evaluation split)',
        'Counting by zones or line-crossing for herds that are always moving',
        'Run on the edge — on the drone or a field device — instead of post-processing',
      ],
      es: [
        'Publicar un benchmark reproducible (ficha del dataset + split de evaluación fijo)',
        'Conteo por zonas o por cruce de línea para rebaños siempre en movimiento',
        'Correr en el borde — en el dron o en un dispositivo de campo — en vez de post-procesar',
      ],
    },
    note: {
      en: 'Source and trained weights are public. Accuracy figures are not quoted here until there is a reproducible benchmark.',
      es: 'El código y los pesos entrenados son públicos. No cito métricas de precisión hasta tener un benchmark reproducible.',
    },
  },
  {
    id: 'homeos',
    title: 'HomeOS',
    year: '2025',
    description: {
      en: 'Mobile app to run a household: maintenance, finances, laundry, budgets, lists and monthly dashboards.',
      es: 'App móvil para gestionar el hogar: mantenimiento, finanzas, lavandería, presupuestos, listas y dashboards mensuales.',
    },
    technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'Retrofit', 'Spring Boot', 'Supabase'],
    categories: ['Mobile', 'Backend'],
    status: 'progress',
    githubUrl: 'https://github.com/Wls-barr17/HomeOS',
    featured: true,
    context: {
      en: 'Running a home produces a surprising amount of state: bills and budgets, repairs and maintenance, laundry cycles, groceries, to-dos and recurring reminders. It usually lives in five places — a notes app, a spreadsheet, a group chat, a calendar and memory — so nothing is comparable month to month.',
      es: 'Llevar un hogar genera muchísimo estado: cuentas y presupuestos, reparaciones y mantenimiento, ciclos de lavandería, mercado, pendientes y recordatorios recurrentes. Normalmente vive en cinco lugares — notas, una hoja de cálculo, un chat, un calendario y la memoria — y nada se puede comparar de un mes a otro.',
    },
    approach: {
      en: 'An offline-first Android app that centralizes every household module, backed by a Spring Boot API on Supabase PostgreSQL. Each module (finances, maintenance and repairs, laundry, lists and tracking, budget comparison, calendar and reminders) writes to the same data model, which is what makes monthly dashboards and budget-vs-actual comparisons possible.',
      es: 'Una app Android offline-first que centraliza todos los módulos del hogar, respaldada por una API en Spring Boot sobre Supabase PostgreSQL. Cada módulo (finanzas, mantenimiento y reparaciones, lavandería, listas y seguimiento, comparación de presupuesto, calendario y recordatorios) escribe en el mismo modelo de datos, y eso es lo que hace posibles los dashboards mensuales y la comparación presupuesto vs. real.',
    },
    architecture: {
      en: [
        'Jetpack Compose UI',
        'ViewModels (MVVM) · state per module',
        'Room · local source of truth',
        'Retrofit → Spring Boot API',
        'Supabase PostgreSQL · Gmail API reports',
      ],
      es: [
        'UI con Jetpack Compose',
        'ViewModels (MVVM) · estado por módulo',
        'Room · fuente de verdad local',
        'Retrofit → API Spring Boot',
        'Supabase PostgreSQL · reportes con Gmail API',
      ],
    },
    decisions: {
      en: [
        {
          title: 'Offline-first with Room',
          body: 'The device database is the source of truth for the UI, and syncing happens in the background. Adding an expense in a basement with no signal still works; the app reconciles when it reconnects.',
        },
        {
          title: 'One data model, many modules',
          body: 'Finances, maintenance and laundry are separate screens but share entities and categories. That shared model is what turns isolated logs into monthly dashboards and budget comparisons.',
        },
        {
          title: 'MVVM with unidirectional state',
          body: 'Compose screens render ViewModel state and send events up. Business logic stays testable and out of the UI layer, which matters when a dozen modules share patterns.',
        },
        {
          title: 'Reports delivered by email',
          body: 'Monthly summaries are generated server-side and sent through the Gmail API, so the household gets the report even if nobody opens the app.',
        },
      ],
      es: [
        {
          title: 'Offline-first con Room',
          body: 'La base de datos del dispositivo es la fuente de verdad de la UI y la sincronización ocurre en segundo plano. Registrar un gasto sin señal sigue funcionando; la app reconcilia al reconectar.',
        },
        {
          title: 'Un modelo de datos, muchos módulos',
          body: 'Finanzas, mantenimiento y lavandería son pantallas distintas pero comparten entidades y categorías. Ese modelo compartido es lo que convierte registros sueltos en dashboards mensuales y comparación de presupuestos.',
        },
        {
          title: 'MVVM con estado unidireccional',
          body: 'Las pantallas en Compose pintan el estado del ViewModel y envían eventos hacia arriba. La lógica de negocio queda testeable y fuera de la UI, algo clave cuando una docena de módulos comparten patrones.',
        },
        {
          title: 'Reportes por correo',
          body: 'Los resúmenes mensuales se generan en el servidor y se envían por la Gmail API, así el hogar recibe el reporte aunque nadie abra la app.',
        },
      ],
    },
    highlights: {
      en: [
        'Finances with monthly budget vs. actual comparison',
        'Maintenance and repair tracking',
        'Laundry cycles, shopping lists and to-do tracking',
        'Calendar, reminders and notifications',
        'Monthly dashboards and emailed reports',
      ],
      es: [
        'Finanzas con comparación mensual presupuesto vs. real',
        'Seguimiento de mantenimiento y reparaciones',
        'Lavandería, listas de mercado y pendientes',
        'Calendario, recordatorios y notificaciones',
        'Dashboards mensuales y reportes por correo',
      ],
    },
    nextSteps: {
      en: [
        'Publish the Android and backend source to the repository',
        'Shared households: multiple members with roles and permissions',
        'Conflict resolution rules for edits made offline on two devices',
      ],
      es: [
        'Publicar el código Android y del backend en el repositorio',
        'Hogares compartidos: varios miembros con roles y permisos',
        'Reglas de resolución de conflictos para ediciones offline en dos dispositivos',
      ],
    },
    note: {
      en: 'The repository is public but the source has not been published yet; this case study describes the app’s design.',
      es: 'El repositorio es público pero el código aún no se ha publicado; este caso describe el diseño de la app.',
    },
  },
  {
    id: 'bullying-reporting-system',
    title: 'BullyBlock UMB',
    description: {
      en: 'Confidential bullying-report platform for a university, with a private student portal and a staff case-management CRM.',
      es: 'Plataforma confidencial de reportes de acoso para una universidad, con portal privado para estudiantes y un CRM de gestión de casos.',
    },
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'MySQL',
      'Flyway',
      'React',
      'Docker',
    ],
    categories: ['University', 'Backend', 'Web'],
    status: 'public',
    githubUrl: 'https://github.com/Wls-barr17/bullying-reporting-system',
    context: {
      en: 'Students who experience bullying often don’t report it because they fear being identified. A reporting tool for that context has two users with opposite needs: the reporter needs anonymity and a way to follow up; the institution’s psychosocial team needs a structured, accountable workflow. Get privacy wrong and nobody reports; get access control wrong and sensitive cases leak.',
      es: 'Los estudiantes que sufren acoso muchas veces no lo reportan por miedo a ser identificados. Una herramienta para ese contexto tiene dos usuarios con necesidades opuestas: quien reporta necesita anonimato y una forma de hacer seguimiento; el equipo psicosocial necesita un flujo ordenado y trazable. Si la privacidad falla nadie reporta; si el control de acceso falla, casos sensibles se filtran.',
    },
    approach: {
      en: 'Two portals on one Spring Boot API. The student portal accepts confidential reports, appointment requests and profile management; the institutional CRM lets support staff triage cases, post reporter-visible updates, assign counselors and export case lists. Roles (STUDENT, SUPPORT, ADMIN) are checked against the database on every staff request, and the whole stack — React/nginx, API and MySQL — starts with one Docker Compose command.',
      es: 'Dos portales sobre una misma API en Spring Boot. El portal estudiantil recibe reportes confidenciales, solicitudes de cita y gestión de perfil; el CRM institucional permite al equipo clasificar casos, publicar actualizaciones visibles para quien reporta, asignar profesionales y exportar listados. Los roles (STUDENT, SUPPORT, ADMIN) se verifican contra la base de datos en cada petición del equipo, y todo el stack — React/nginx, API y MySQL — arranca con un solo comando de Docker Compose.',
    },
    architecture: {
      en: [
        'Landing · student portal · staff CRM (React)',
        'nginx → Spring Boot API',
        'Spring Security · sessions, CSRF, roles',
        'Cases · appointments · accounts modules',
        'MySQL + Flyway migrations (H2 in dev)',
      ],
      es: [
        'Landing · portal estudiantil · CRM (React)',
        'nginx → API Spring Boot',
        'Spring Security · sesiones, CSRF, roles',
        'Módulos de casos · citas · cuentas',
        'MySQL + migraciones Flyway (H2 en desarrollo)',
      ],
    },
    decisions: {
      en: [
        {
          title: 'Anonymity by design',
          body: 'Confidential reports are stored with no link to the reporter’s account. Follow-up works through a private tracking code with 192 bits of randomness — unguessable, and the only key to that report.',
        },
        {
          title: 'Sessions + CSRF over tokens in the browser',
          body: 'For a browser-only app, HTTP-only session cookies with CSRF protection avoid exposing bearer tokens to JavaScript. Passwords are hashed with BCrypt.',
        },
        {
          title: 'Least privilege, verified every time',
          body: 'Public sign-up can only create STUDENT accounts. Staff access is granted by an admin, and the role is re-read from the database on each staff request, so a revoked role takes effect immediately.',
        },
        {
          title: 'Accountable administration',
          body: 'Every role change is written to an audit table (who, from what, to what, when), and the system refuses to remove the last administrator — no accidental lock-out of the institution.',
        },
      ],
      es: [
        {
          title: 'Anonimato desde el diseño',
          body: 'Los reportes confidenciales se guardan sin vínculo con la cuenta de quien reporta. El seguimiento funciona con un código privado de 192 bits de aleatoriedad — imposible de adivinar y la única llave a ese reporte.',
        },
        {
          title: 'Sesiones + CSRF en lugar de tokens en el navegador',
          body: 'Para una app solo de navegador, las cookies de sesión HTTP-only con protección CSRF evitan exponer tokens a JavaScript. Las contraseñas se guardan con BCrypt.',
        },
        {
          title: 'Mínimo privilegio, verificado siempre',
          body: 'El registro público solo crea cuentas STUDENT. El acceso del equipo lo otorga un administrador, y el rol se relee de la base de datos en cada petición, así que revocarlo tiene efecto inmediato.',
        },
        {
          title: 'Administración trazable',
          body: 'Cada cambio de rol queda en una tabla de auditoría (quién, de qué, a qué, cuándo), y el sistema impide eliminar al último administrador — la institución nunca queda bloqueada por accidente.',
        },
      ],
    },
    highlights: {
      en: [
        'Confidential reports with private tracking codes',
        'Counseling appointments with staff assignment',
        'Case workflow: status changes and reporter-visible updates',
        'CSV export of case lists for institutional reporting',
        'Versioned schema with Flyway; one-command Docker Compose setup',
        'Light and dark themes',
      ],
      es: [
        'Reportes confidenciales con código privado de seguimiento',
        'Citas de orientación con asignación de profesional',
        'Flujo de casos: cambios de estado y actualizaciones visibles para quien reporta',
        'Exportación CSV de casos para reportes institucionales',
        'Esquema versionado con Flyway; arranque con un comando de Docker Compose',
        'Temas claro y oscuro',
      ],
    },
    nextSteps: {
      en: [
        'Institutional SSO instead of local accounts',
        'Data-retention policies and encrypted backups approved by the university',
        'HTTPS and secure cookies for a real deployment',
      ],
      es: [
        'SSO institucional en lugar de cuentas locales',
        'Políticas de retención de datos y backups cifrados aprobados por la universidad',
        'HTTPS y cookies seguras para un despliegue real',
      ],
    },
    note: {
      en: 'Source is public and runs locally with Docker Compose.',
      es: 'El código es público y corre localmente con Docker Compose.',
    },
  },
  {
    id: 'outfitly-ai-telegram',
    title: 'Outfitly.AI',
    year: '2025',
    description: {
      en: 'Telegram personal stylist: classifies your clothes with Gemini and builds outfits from your wardrobe and the weather.',
      es: 'Estilista personal en Telegram: clasifica tu ropa con Gemini y arma outfits con tu armario y el clima.',
    },
    technologies: ['Python 3.12', 'FastAPI', 'python-telegram-bot', 'Gemini', 'Supabase', 'Docker'],
    categories: ['AI', 'Backend'],
    status: 'public',
    githubUrl: 'https://github.com/Wls-barr17/outfitly-ai-telegram',
    context: {
      en: 'Generic outfit apps recommend clothes you don’t own. A useful stylist has to start from your actual wardrobe, the weather in your city right now, and what you wore recently — and it has to live where you already are, which for many people is a chat app.',
      es: 'Las apps genéricas recomiendan ropa que no tienes. Un estilista útil tiene que partir de tu armario real, del clima de tu ciudad en este momento y de lo que usaste hace poco — y tiene que estar donde ya estás, que para mucha gente es una app de chat.',
    },
    approach: {
      en: 'A Telegram bot and a FastAPI REST API share one service layer. Users photograph a garment; Gemini returns a structured JSON classification that the user confirms before anything is saved to private Supabase Storage. Recommendations come from a deterministic scoring engine over the user’s wardrobe and Open-Meteo forecasts, and APScheduler delivers a daily outfit in each user’s timezone.',
      es: 'Un bot de Telegram y una API REST en FastAPI comparten la misma capa de servicios. El usuario fotografía una prenda; Gemini devuelve una clasificación JSON estructurada que el usuario confirma antes de guardar nada en Supabase Storage privado. Las recomendaciones salen de un motor de puntuación determinista sobre el armario y el pronóstico de Open-Meteo, y APScheduler envía un outfit diario en la zona horaria de cada usuario.',
    },
    architecture: {
      en: [
        'Telegram bot (polling) · FastAPI REST',
        'Services · wardrobe, weather, outfit',
        'Recommendation engine · weighted scoring',
        'Gemini · Open-Meteo · Supabase clients',
        'Supabase PostgreSQL + private Storage',
      ],
      es: [
        'Bot de Telegram (polling) · REST con FastAPI',
        'Servicios · armario, clima, outfit',
        'Motor de recomendación · puntuación ponderada',
        'Clientes de Gemini · Open-Meteo · Supabase',
        'Supabase PostgreSQL + Storage privado',
      ],
    },
    decisions: {
      en: [
        {
          title: 'LLM to perceive, rules to decide',
          body: 'Gemini only turns a photo into validated data (category, color, type). The recommendation itself is a deterministic engine — weather 30%, color harmony 20%, style 15%, completeness, preference and novelty 10% each, availability 5% — so results are explainable, testable and cost nothing per request.',
        },
        {
          title: 'Human in the loop on writes',
          body: 'The AI analysis is shown as a preview (HTTP 202) and nothing is persisted until the user confirms. A misclassified jacket never silently pollutes the wardrobe.',
        },
        {
          title: 'Feedback that changes behavior',
          body: 'Outfit history penalizes repetition, and thumbs-up/down feedback adjusts per-category preference weights, so recommendations drift toward what each user actually wears.',
        },
        {
          title: 'Interfaces separated from use cases',
          body: 'Bot handlers and API routes are thin; both call the same services. The API and the bot run as separate processes in Docker Compose, with private routes behind a bearer token.',
        },
      ],
      es: [
        {
          title: 'El LLM percibe, las reglas deciden',
          body: 'Gemini solo convierte una foto en datos validados (categoría, color, tipo). La recomendación es un motor determinista — clima 30%, armonía de color 20%, estilo 15%, completitud, preferencia y novedad 10% cada uno, disponibilidad 5% — así los resultados son explicables, testeables y no cuestan nada por petición.',
        },
        {
          title: 'Humano en el ciclo para escribir',
          body: 'El análisis de IA se muestra como vista previa (HTTP 202) y nada se guarda hasta que el usuario confirma. Una chaqueta mal clasificada nunca ensucia el armario en silencio.',
        },
        {
          title: 'Feedback que cambia el comportamiento',
          body: 'El historial penaliza la repetición, y el feedback positivo/negativo ajusta los pesos de preferencia por categoría, así las recomendaciones se acercan a lo que cada usuario realmente usa.',
        },
        {
          title: 'Interfaces separadas de los casos de uso',
          body: 'Los handlers del bot y las rutas de la API son delgados; ambos llaman a los mismos servicios. La API y el bot corren como procesos separados en Docker Compose, con rutas privadas protegidas por token.',
        },
      ],
    },
    highlights: {
      en: [
        'Photo → structured garment data with Gemini, validated with Pydantic',
        'Weather-aware outfits with an explanation for each choice',
        'Daily scheduled delivery in each user’s timezone',
        'Outfit history, stats and feedback loop',
        'REST API with OpenAPI docs; pytest + ruff in the toolchain',
      ],
      es: [
        'Foto → datos estructurados de la prenda con Gemini, validados con Pydantic',
        'Outfits según el clima con una explicación de cada elección',
        'Envío diario programado en la zona horaria de cada usuario',
        'Historial, estadísticas y ciclo de feedback',
        'API REST con documentación OpenAPI; pytest + ruff en el flujo',
      ],
    },
    nextSteps: {
      en: [
        'Telegram WebApp authentication for a per-user client instead of a shared server token',
        'Wire the planned SQLAlchemy/Alembic adapter for direct PostgreSQL access',
        'Webhooks and a single scheduler leader to scale beyond one bot replica',
      ],
      es: [
        'Autenticación con Telegram WebApp por usuario en lugar de un token compartido',
        'Conectar el adaptador SQLAlchemy/Alembic planeado para acceso directo a PostgreSQL',
        'Webhooks y un único líder del scheduler para escalar más allá de una réplica del bot',
      ],
    },
    note: {
      en: 'Source is public; running it end to end requires Telegram, Gemini and Supabase credentials.',
      es: 'El código es público; correrlo de punta a punta requiere credenciales de Telegram, Gemini y Supabase.',
    },
  },
  {
    id: 'gym-scanner-model',
    title: 'Gym Scanner',
    description: {
      en: 'Mobile app that recognizes gym equipment from the camera, suggests exercises for it and builds your own routines.',
      es: 'App móvil que reconoce los implementos del gimnasio con la cámara, sugiere ejercicios y te deja armar tus rutinas.',
    },
    technologies: ['Mobile', 'Computer Vision', 'Image Classification'],
    categories: ['Mobile', 'AI'],
    status: 'private',
    githubUrl: 'https://github.com/Wls-barr17/gym-scanner-model',
    context: {
      en: 'Most neighborhood gyms don’t have an app, and machines rarely come with instructions. Beginners end up guessing what a machine is for, or skipping it altogether; regulars keep their routines in notes. The gap is between “I’m looking at this equipment” and “here is what to do with it”.',
      es: 'La mayoría de gimnasios de barrio no tienen app y las máquinas casi nunca traen instrucciones. Quien empieza termina adivinando para qué sirve una máquina, o no la usa; quien ya entrena guarda sus rutinas en notas. El vacío está entre “estoy viendo este implemento” y “esto es lo que puedes hacer con él”.',
    },
    approach: {
      en: 'Point the phone at a piece of equipment: an image model identifies it, and the app maps that equipment to exercises, target muscles and execution tips. From there, the user adds exercises to custom routines — a personal gym app for gyms that don’t have one.',
      es: 'Apuntas el celular a un implemento: un modelo de imágenes lo identifica y la app relaciona ese implemento con ejercicios, músculos trabajados y consejos de ejecución. Desde ahí, el usuario agrega ejercicios a rutinas propias — una app de gimnasio personal para gimnasios que no tienen una.',
    },
    architecture: {
      en: [
        'Camera capture',
        'Equipment recognition model',
        'Equipment → exercise catalog',
        'Exercise detail · muscles · tips',
        'Custom routines',
      ],
      es: [
        'Captura con cámara',
        'Modelo de reconocimiento de implementos',
        'Implemento → catálogo de ejercicios',
        'Detalle · músculos · consejos',
        'Rutinas personalizadas',
      ],
    },
    decisions: {
      en: [
        {
          title: 'Recognize equipment, not exercises',
          body: 'Classifying a static machine from one photo is a far more tractable vision problem than recognizing motion. The exercise knowledge lives in a curated catalog keyed by equipment.',
        },
        {
          title: 'Catalog separate from the model',
          body: 'Retraining the model and editing exercises are independent: new tips or exercises don’t require a new model, and a better model doesn’t require new content.',
        },
        {
          title: 'Useful without the scan',
          body: 'Routines can be built manually too, so the app stays valuable when lighting, angle or an unknown machine defeats the camera.',
        },
      ],
      es: [
        {
          title: 'Reconocer implementos, no ejercicios',
          body: 'Clasificar una máquina estática desde una foto es un problema de visión mucho más manejable que reconocer movimiento. El conocimiento de ejercicios vive en un catálogo curado por implemento.',
        },
        {
          title: 'Catálogo separado del modelo',
          body: 'Reentrenar el modelo y editar ejercicios son independientes: nuevos consejos o ejercicios no requieren otro modelo, y un mejor modelo no requiere nuevo contenido.',
        },
        {
          title: 'Útil aunque no escanees',
          body: 'Las rutinas también se arman a mano, así la app sigue siendo útil cuando la luz, el ángulo o una máquina desconocida vencen a la cámara.',
        },
      ],
    },
    highlights: {
      en: [
        'Scan-to-identify flow for gym equipment',
        'Suggested exercises with target muscles and tips',
        'Custom routines for gyms without their own app',
      ],
      es: [
        'Flujo de escanear e identificar implementos',
        'Ejercicios sugeridos con músculos trabajados y consejos',
        'Rutinas personalizadas para gimnasios sin app propia',
      ],
    },
    nextSteps: {
      en: [
        'On-device inference so scanning works without a connection',
        'Confidence threshold with a manual fallback when the model is unsure',
        'Progress tracking: sets, reps and weight per routine',
      ],
      es: [
        'Inferencia en el dispositivo para escanear sin conexión',
        'Umbral de confianza con opción manual cuando el modelo duda',
        'Seguimiento de progreso: series, repeticiones y peso por rutina',
      ],
    },
    note: {
      en: 'The repository is private for now, so this case study describes the product and its design.',
      es: 'Por ahora el repositorio es privado, así que este caso describe el producto y su diseño.',
    },
  },
  {
    id: 'chrome-task-extension',
    title: 'Chrome Task Extension',
    description: {
      en: 'Free, open-source Chrome extension that turns bookmarks into a categorized grid — add links manually or import whole folders.',
      es: 'Extensión de Chrome gratuita y open source que convierte tus marcadores en una cuadrícula por categorías — agrega enlaces o importa carpetas completas.',
    },
    technologies: ['Chrome Extension', 'JavaScript'],
    categories: ['Extension', 'Web'],
    status: 'progress',
    githubUrl: 'https://github.com/Wls-barr17/chrome-task-extension',
    context: {
      en: 'Browser bookmarks grow into long nested lists that are slow to scan. Grid-style start pages fix the visual problem, but they make you rebuild your collection by hand — years of folders you already organized don’t come with you.',
      es: 'Los marcadores del navegador crecen hasta volverse listas anidadas lentas de recorrer. Las páginas de inicio en cuadrícula resuelven lo visual, pero te obligan a reconstruir todo a mano — los años de carpetas que ya organizaste no vienen contigo.',
    },
    approach: {
      en: 'A dashboard where each category is a titled section of link cells. Links can be added manually, or an existing bookmark folder can be imported in one step: the folder name becomes the section title and its bookmarks become cells.',
      es: 'Un tablero donde cada categoría es una sección con título y celdas de enlaces. Se pueden agregar enlaces a mano, o importar una carpeta de marcadores existente en un paso: el nombre de la carpeta se vuelve el título de la sección y sus marcadores, las celdas.',
    },
    architecture: {
      en: [
        'Chrome bookmarks tree',
        'Folder → section import',
        'Grid UI · titled sections',
        'chrome.storage persistence',
      ],
      es: [
        'Árbol de marcadores de Chrome',
        'Importación carpeta → sección',
        'UI en cuadrícula · secciones con título',
        'Persistencia con chrome.storage',
      ],
    },
    decisions: {
      en: [
        {
          title: 'Import instead of re-entry',
          body: 'Reading the existing bookmarks tree respects the organization people already did. One click converts a folder into a section instead of re-typing dozens of links.',
        },
        {
          title: 'Local, private, free',
          body: 'Data stays in the browser’s extension storage — no account, no server, nothing to pay for. Being open source lets anyone audit what an extension with bookmark access does.',
        },
        {
          title: 'Snapshot, not live mirror',
          body: 'Imported folders become independent sections, so rearranging the grid never reorders the user’s native bookmarks.',
        },
      ],
      es: [
        {
          title: 'Importar en lugar de volver a escribir',
          body: 'Leer el árbol de marcadores respeta la organización que la persona ya hizo. Un clic convierte una carpeta en sección en lugar de copiar decenas de enlaces.',
        },
        {
          title: 'Local, privado y gratis',
          body: 'Los datos quedan en el almacenamiento de la extensión — sin cuenta, sin servidor, sin pagos. Ser open source permite que cualquiera audite lo que hace una extensión con acceso a marcadores.',
        },
        {
          title: 'Copia, no espejo en vivo',
          body: 'Las carpetas importadas se vuelven secciones independientes, así reorganizar la cuadrícula nunca desordena los marcadores nativos del usuario.',
        },
      ],
    },
    highlights: {
      en: [
        'Categorized grid of links with titled sections',
        'Manual add plus one-step folder import',
        'Open source and free',
      ],
      es: [
        'Cuadrícula de enlaces por categorías con títulos',
        'Agregar a mano o importar una carpeta en un paso',
        'Open source y gratuita',
      ],
    },
    nextSteps: {
      en: [
        'Publish the source and a first release',
        'Drag-and-drop reordering between sections',
        'Optional sync across devices with chrome.storage.sync',
      ],
      es: [
        'Publicar el código y una primera versión',
        'Reordenar arrastrando entre secciones',
        'Sincronización opcional entre dispositivos con chrome.storage.sync',
      ],
    },
    note: {
      en: 'The repository is public; the source is being prepared for its first release.',
      es: 'El repositorio es público; el código se está preparando para su primera versión.',
    },
  },
];
