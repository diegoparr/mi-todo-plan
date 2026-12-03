const t = (id, title, description, type, time, legacyIds = []) => ({ id, title, description, type, time, legacyIds });

// Fase 1: vacaciones (semanas 1-8). Fase 2: post-vacaciones (semanas 9-15).
// Los IDs son estables; legacyIds conserva el progreso de la versión anterior.
const weeks = [
  {
    phase: "urgent",
    title: "Complejidad, tablas hash y estructuras lineales",
    subtitle: "Algoritmos y estructuras de datos",
    tasks: [
      t("u1-theory", "Big-O, estructuras lineales y tabla hash", "Big-O; arreglos y listas enlazadas; tabla hash: función de hash, colisiones, encadenamiento, factor de carga y redimensionamiento; pilas y colas.", "TEORÍA", "1.5 h", ["0-0", "0-1"]),
      t("u1-hash", "Tabla hash manual con pytest", "Implementar tabla hash con encadenamiento separado en Python + tests con pytest.", "PRÁCTICA", "2 h", ["0-2"]),
      t("u1-algos", "Arrays & Hashing + SQL + velocidad", "6–8 problemas de Arrays & Hashing / Two Pointers a mano + 15 min/día de SQL básico + 1 test de 10 min estilo CCAT/Wonderlic.", "ALGORITMOS · SQL", "3 h"),
    ],
  },
  {
    phase: "urgent",
    title: "Árboles, heaps y grafos",
    subtitle: "Algoritmos y estructuras de datos",
    tasks: [
      t("u2-theory", "Estructuras jerárquicas, grafos y patrones", "Repaso de patrones de búsqueda y ventana; árboles, BST, heaps, tries, grafos y recorridos.", "TEORÍA", "2 h", ["1-0", "1-1"]),
      t("u2-practice", "BST, min-heap y recorridos BFS/DFS", "Implementar BST, min-heap y recorridos BFS/DFS sobre un grafo real.", "PRÁCTICA", "2.5 h", ["1-2"]),
      t("u2-algos", "Sliding Window, Stack y Binary Search", "6–8 problemas de Sliding Window, Stack y Binary Search + diseñar un acortador de URLs + check de problema fácil < 20 min.", "ALGORITMOS · SYSTEM DESIGN", "3 h", ["2-0", "2-1", "2-2"]),
    ],
  },
  {
    phase: "urgent",
    title: "Almacenamiento, índices y B+ Trees",
    subtitle: "Bases de datos por debajo",
    tasks: [
      t("u3-theory", "Páginas de disco, B+ Trees e índices", "Páginas de disco, I/O, B+ Trees y anatomía de índices.", "TEORÍA", "1.5 h", ["4-0", "4-1"]),
      t("u3-lab", "Laboratorio de EXPLAIN ANALYZE y pgvector", "Insertar 500.000 filas en Postgres, comparar Seq Scan vs. Index Scan con EXPLAIN ANALYZE y probar búsqueda vectorial con pgvector.", "LABORATORIO", "3 h", ["4-2"]),
      t("u3-algos", "Linked List, Trees y SQL avanzado", "6–8 problemas de Linked List y Trees (repaso de estructuras y recorridos ya estudiados) + CTEs y Window Functions en PostgreSQL.", "ALGORITMOS · SQL", "3 h"),
    ],
  },
  {
    phase: "urgent",
    title: "Transacciones, concurrencia y ACID",
    subtitle: "Bases de datos por debajo",
    tasks: [
      t("u4-theory", "WAL, aislamiento y anomalías", "WAL, niveles de aislamiento en PostgreSQL y anomalías de concurrencia.", "TEORÍA", "1.5 h", ["5-0", "5-1"]),
      t("u4-lab", "Laboratorio de concurrencia y deadlocks", "Reproducir lectura no repetible, write skew, error de serialización (40001) con reintento y deadlock entre dos terminales psql.", "LABORATORIO", "3 h", ["5-2"]),
      t("u4-algos", "Trees, Heaps y Tries + replicación", "6–8 problemas de Trees, Heaps y Tries + replicación/particionamiento + check de problema medio < 40 min.", "ALGORITMOS · SYSTEM DESIGN", "3 h"),
    ],
  },
  {
    phase: "urgent",
    title: "Diseño, SOLID y estrategia de pruebas",
    subtitle: "Arquitectura y calidad",
    tasks: [
      t("u5-theory", "SOLID, patrones y test doubles", "SOLID (LSP, ISP, DIP con inyección de dependencias), patrones (Strategy, Factory, Adapter) y test doubles.", "TEORÍA", "1.5 h", ["8-0", "8-1"]),
      t("u5-practice", "ADR, refactor y pruebas con stubs/mocks", "Escribir un ADR de 1 página, refactorizar a mano un módulo acoplado de uno de mis proyectos y cubrirlo con pruebas unitarias usando stubs/mocks.", "PRÁCTICA", "3 h", ["8-2", "15-2"]),
      t("u5-algos", "Graphs + load balancers, CDN y rate limiting", "6–8 problemas de Graphs (BFS/DFS) + load balancers, CDN y rate limiting.", "ALGORITMOS · SYSTEM DESIGN", "3 h"),
    ],
  },
  {
    phase: "urgent",
    title: "AI Engineering I: evals y observabilidad de LLMs",
    subtitle: "Sistemas inteligentes en producción",
    tasks: [
      t("u6-theory", "Evals deterministas y observabilidad de LLMs", "Diseño de evals deterministas, LLM-as-a-judge y análisis de errores en pipelines RAG/agentes.", "TEORÍA", "1.5 h"),
      t("u6-lab", "Harness de evals para el pipeline de auditoría", "Construir en Python un harness de 30–50 casos sintéticos para mi pipeline de auditoría (validación estricta de JSON, LLM-juez, registro de latencia/costo por token y ejecución en CI).", "LABORATORIO", "3.5 h", ["13-2", "15-1", "18-1"]),
      t("u6-algos", "Backtracking y Grafos + temporizador", "6 problemas de Backtracking y Grafos + 2 sesiones con temporizador.", "ALGORITMOS", "2.5 h", ["3-0", "3-1", "3-2"]),
    ],
  },
  {
    phase: "urgent",
    title: "AI Engineering II: agentes, MCP y seguridad",
    subtitle: "Tool calling y defensa",
    tasks: [
      t("u7-theory", "MCP, permisos mínimos y prompt injection", "Model Context Protocol (MCP), permisos mínimos y vectores de prompt injection indirecta.", "TEORÍA", "1.5 h"),
      t("u7-lab", "Servidor MCP en TypeScript + MCP Inspector", "Crear un servidor MCP en TypeScript con herramienta de solo lectura (ej. Supabase o mi mod de Minecraft), probarlo con MCP Inspector, medir selección de herramienta y probar defensa contra prompt injection indirecta.", "LABORATORIO", "3.5 h", ["13-0", "13-1"]),
      t("u7-algos", "1-D DP e Intervals + temporizador", "6 problemas de 1-D DP e Intervals + 2 sesiones con temporizador.", "ALGORITMOS", "2.5 h"),
    ],
  },
  {
    phase: "urgent",
    title: "Resiliencia y capstone de System Design con IA",
    subtitle: "Integración final",
    tasks: [
      t("u8-theory", "Resiliencia, idempotencia y CAP", "Backoff exponencial con jitter, idempotencia, rate limiting (token bucket), circuit breaker y teorema CAP.", "TEORÍA", "1.5 h", ["9-0", "9-1"]),
      t("u8-capstone", "Capstone: servicio NestJS con RAG", "Construir a mano un servicio en NestJS con endpoint RAG, caché, rate limiting, reintentos con jitter, clave de idempotencia en POST y circuit breaker, dockerizado y documentado con ADR + diagrama de arquitectura.", "CAPSTONE", "4 h", ["9-2", "15-0", "18-0", "18-2"]),
      t("u8-simulacros", "Simulacros completos en inglés", "Repaso cronometrado de algoritmos fallados + 3 simulacros completos en inglés (algoritmos, system design RAG y conductual STAR).", "SIMULACROS", "3 h"),
    ],
  },
  {
    phase: "post-vacation",
    title: "Sistemas operativos, concurrencia y runtime",
    subtitle: "Procesos, hilos, memoria y multihilo",
    tasks: [
      t("p9-theory", "Procesos, hilos y sincronización", "Memoria aislada vs. compartida, context switch, mutex, semáforos y canales.", "TEORÍA", "2 h", ["6-0"]),
      t("p9-memory", "Memoria virtual, GC y fugas", "Page faults, swap, heap, fragmentación, referencias retenidas y file descriptors.", "TEORÍA", "2 h", ["6-1"]),
      t("p9-lab", "Laboratorio de carga concurrente", "Provocar un deadlock, implementar un pool de workers y resolver carreras bajo contención.", "LABORATORIO", "3 h", ["6-2"]),
    ],
  },
  {
    phase: "post-vacation",
    title: "Redes y protocolos modernos",
    subtitle: "TCP/IP, HTTP/2, HTTP/3/QUIC, gRPC y WebSockets",
    tasks: [
      t("p10-tcpip", "Modelo TCP/IP y transporte", "IP, enrutamiento, TCP, UDP, handshake, congestión y backpressure.", "TEORÍA", "2 h", ["7-0"]),
      t("p10-http", "HTTP/2, HTTP/3, gRPC y WebSockets", "Multiplexación, QUIC, head-of-line blocking y comunicación en tiempo real.", "TEORÍA", "2 h", ["7-1"]),
      t("p10-lab", "Laboratorio de red degradada", "Inspeccionar TCP y DNS y emular latencia, pérdida y jitter con métricas.", "LABORATORIO", "3 h", ["7-2"]),
    ],
  },
  {
    phase: "post-vacation",
    title: "Rendimiento y operación de sistemas",
    subtitle: "Diagnóstico y confiabilidad en producción",
    tasks: [
      t("p11-heap", "Heap dumps y flame graphs", "Leer volcados de memoria, gráficos de llamadas y perfiles de CPU.", "TEORÍA", "2 h", ["10-0"]),
      t("p11-profiling", "Profiling y file descriptors", "Localizar fugas, bloqueos y agotamiento de recursos en Linux.", "PRÁCTICA", "2 h", ["10-1"]),
      t("p11-incident", "Incidente de rendimiento", "Reproducir una latencia de 3 segundos y confirmar la causa con trazas y perfiles.", "LABORATORIO", "3 h", ["10-2"]),
    ],
  },
  {
    phase: "post-vacation",
    title: "Observabilidad y diagnóstico",
    subtitle: "OpenTelemetry, Prometheus y runbooks",
    tasks: [
      t("p12-tracing", "Trazabilidad y telemetría", "Instrumentar una petición con OpenTelemetry, métricas Prometheus y logs estructurados correlacionados.", "PRÁCTICA", "2 h", ["11-0"]),
      t("p12-runbooks", "Runbooks y señales operativas", "Definir métricas de salud, alertas accionables y procedimientos de respuesta.", "TEORÍA", "2 h", ["11-1"]),
      t("p12-lab", "Laboratorio de diagnóstico", "Usar trazas y perfiles para aislar una regresión de rendimiento.", "LABORATORIO", "3 h", ["11-2"]),
    ],
  },
  {
    phase: "post-vacation",
    title: "Fundamentos de ML y Matemáticas discretas",
    subtitle: "Gradiente, métricas, lógica, inducción y demostraciones",
    tasks: [
      t("p13-ml-regression", "Regresión, clasificación y descenso de gradiente", "Estudiar los fundamentos de regresión, clasificación y optimización por descenso de gradiente.", "TEORÍA", "2 h", ["12-0"]),
      t("p13-ml-rag", "Espacios vectoriales y RAG", "Practicar similitud coseno y chunking para recuperar contexto en sistemas RAG.", "PRÁCTICA", "2 h", ["12-1"]),
      t("p13-ml-eval", "Laboratorio de evaluación: Precision/Recall/F1", "Calcular Precision, Recall, F1 y matriz de confusión sobre un dataset real.", "LABORATORIO", "3 h", ["12-2"]),
      t("p13-math-logic", "Lógica, conjuntos y relaciones", "Repasar proposiciones, cuantificadores, funciones y relaciones de equivalencia.", "TEORÍA", "2 h", ["14-0"]),
      t("p13-math-induction", "Inducción, combinatoria y probabilidad", "Resolver recurrencias, conteos, invariantes y probabilidades útiles para analizar algoritmos.", "PRÁCTICA", "2 h", ["14-1"]),
      t("p13-math-proofs", "Demostraciones de algoritmos", "Justificar corrección y complejidad de tres algoritmos usando invariantes y casos límite.", "LABORATORIO", "2.5 h", ["14-2"]),
    ],
  },
  {
    phase: "post-vacation",
    title: "Seguridad aplicada e identidad",
    subtitle: "Criptografía, OAuth2/OIDC y threat modeling",
    tasks: [
      t("p14-crypto", "Criptografía para desarrolladores", "Comprender hash, cifrado, firmas, TLS y errores comunes de implementación.", "TEORÍA", "2 h", ["16-0"]),
      t("p14-oauth", "OAuth2, OIDC y secretos", "Implementar autenticación, autorización, scopes, rotación de tokens y gestión segura de secretos.", "LABORATORIO", "3 h", ["16-1"]),
      t("p14-threat", "Threat modeling y respuesta", "Construir un modelo STRIDE, priorizar riesgos y definir controles, alertas y recuperación.", "PRÁCTICA", "2 h", ["16-2"]),
    ],
  },
  {
    phase: "post-vacation",
    title: "Cloud, DevOps y operación avanzada",
    subtitle: "Kubernetes, Terraform IaC y recuperación",
    tasks: [
      t("p15-backups", "Contenedores, IaC y recuperación", "Preparar la base conceptual para empaquetar y operar servicios: imágenes, orquestación, infraestructura declarativa, backups y objetivos de recuperación.", "TEORÍA", "2 h", ["17-2"]),
      t("p15-k8s", "Contenedores y Kubernetes", "Empaquetar una API con Docker y comprender servicios, deployments, health checks y configuración.", "LABORATORIO", "3 h", ["17-0"]),
      t("p15-terraform", "Infraestructura como código", "Definir infraestructura reproducible con Terraform y aplicar configuración segura.", "PRÁCTICA", "2 h", ["17-1"]),
    ],
  },
];

const theorySyllabi = {
  "u1-theory": [
    { title: "1. Coste y crecimiento (Big-O)", description: "Distingue tiempo de espacio; cuenta operaciones y compara O(1), O(n), O(log n) y O(n²).", appliesTo: ["u1-algos"] },
    { title: "2. Arreglos y listas enlazadas", description: "Compara acceso, búsqueda e inserción; repasa referencias, recorrido y casos límite.", appliesTo: ["u1-algos"] },
    { title: "3. Tabla hash: función y colisiones", description: "Relaciona claves con buckets y estudia colisiones por encadenamiento y direccionamiento abierto.", appliesTo: ["u1-hash", "u1-algos"] },
    { title: "4. Factor de carga y redimensionamiento", description: "Calcula ocupación, entiende cuándo se redimensiona y por qué las operaciones son O(1) promedio, no garantizado.", appliesTo: ["u1-hash"] },
    { title: "5. Patrones de acceso y estructuras auxiliares", description: "Reconoce cuándo usar set/dict, dos punteros, pila o cola y estima el coste de cada elección.", appliesTo: ["u1-algos"] },
  ],
  "u2-theory": [
    { title: "1. Patrones: pila, ventana deslizante y búsqueda binaria", description: "Repasa frontera LIFO, ventana móvil e invariantes de búsqueda; úsalos para explicar el primer bloque de problemas.", appliesTo: ["u2-algos"] },
    { title: "2. Árboles y recorridos", description: "Define raíz, hojas y altura; contrasta recorridos DFS y BFS.", appliesTo: ["u2-practice", "u4-algos", "u5-algos"] },
    { title: "3. Árbol binario de búsqueda", description: "Aplica la propiedad de orden, inserta/busca y analiza qué ocurre si el árbol se desbalancea.", appliesTo: ["u2-practice", "u4-algos"] },
    { title: "4. Heaps, colas de prioridad y tries", description: "Compara sus invariantes y operaciones; distingue heap de BST y organiza prefijos con tries.", appliesTo: ["u2-practice", "u4-algos"] },
    { title: "5. Grafos: listas y matrices", description: "Modela vértices y aristas; elige representación según densidad y operaciones requeridas.", appliesTo: ["u2-practice", "u5-algos"] },
    { title: "6. BFS, DFS y caminos mínimos", description: "Traza visitados y frontera; entiende cuándo BFS basta y qué requisito adicional tiene Dijkstra.", appliesTo: ["u2-practice", "u5-algos", "u6-algos"] },
  ],
  "u3-theory": [
    { title: "1. Filas, páginas e I/O", description: "Entiende por qué la base de datos lee bloques de páginas y cómo el acceso aleatorio cuesta más que el secuencial.", appliesTo: ["u3-lab"] },
    { title: "2. B+ Tree e índices", description: "Sigue una búsqueda desde la raíz hasta la hoja y relaciona altura, ordenamiento y lecturas de páginas.", appliesTo: ["u3-lab"] },
    { title: "3. Anatomía y selectividad del índice", description: "Conecta columnas, filtros e índices compuestos/parciales; identifica cuándo un índice no ayuda.", appliesTo: ["u3-lab", "u3-algos"] },
    { title: "4. Planes de consulta", description: "Interpreta Seq Scan, Index Scan e Index-Only Scan y contrasta estimaciones con mediciones.", appliesTo: ["u3-lab"] },
    { title: "5. Índices vectoriales: propósito y límites", description: "Distingue búsqueda exacta de aproximada y prepara la comparación de latencia y calidad.", appliesTo: ["u3-lab"] },
    { title: "6. SQL avanzado: CTEs y funciones de ventana", description: "Usa consultas por etapas y cálculos sobre particiones; conecta la estructura de la consulta con su plan de ejecución.", appliesTo: ["u3-algos"] },
  ],
  "u4-theory": [
    { title: "1. Transacciones y ACID", description: "Repasa atomicidad, consistencia, aislamiento y durabilidad como garantías observables.", appliesTo: ["u4-lab"] },
    { title: "2. WAL y recuperación", description: "Entiende cómo el log permite recuperar cambios confirmados tras una caída.", appliesTo: ["u4-lab"] },
    { title: "3. MVCC e instantáneas", description: "Relaciona versiones de filas y snapshots con lo que observan dos transacciones concurrentes.", appliesTo: ["u4-lab"] },
    { title: "4. Aislamiento y anomalías", description: "Compara lecturas no repetibles, write skew y serialización en los niveles de PostgreSQL.", appliesTo: ["u4-lab"] },
    { title: "5. Conflictos y deadlocks", description: "Identifica esperas circulares y errores de serialización; decide qué operación se puede reintentar.", appliesTo: ["u4-lab"] },
  ],
  "u5-theory": [
    { title: "1. Límites y dependencias entre módulos", description: "Dibuja quién depende de quién y evita que las reglas centrales conozcan detalles externos.", appliesTo: ["u5-practice"] },
    { title: "2. SOLID aplicado", description: "Usa LSP, ISP y DIP para detectar sustituciones inválidas e interfaces/dependencias demasiado acopladas.", appliesTo: ["u5-practice"] },
    { title: "3. Strategy, Factory y Adapter", description: "Reconoce el problema que resuelve cada patrón y evita aplicarlo sin una necesidad concreta.", appliesTo: ["u5-practice"] },
    { title: "4. Pruebas y test doubles", description: "Distingue dummy, stub, fake y mock; elige la menor sustitución necesaria para aislar una unidad.", appliesTo: ["u5-practice"] },
    { title: "5. Decisión y verificación", description: "Formula alternativas en un ADR y comprueba el refactor con pruebas unitarias y casos límite.", appliesTo: ["u5-practice"] },
  ],
  "u6-theory": [
    { title: "1. Definir calidad y casos de evaluación", description: "Convierte requisitos del pipeline en criterios medibles y un conjunto representativo de casos.", appliesTo: ["u6-lab"] },
    { title: "2. Evaluaciones deterministas", description: "Valida esquema, campos obligatorios y reglas exactas con aserciones de código antes de usar un juez.", appliesTo: ["u6-lab"] },
    { title: "3. Análisis de errores", description: "Agrupa fallos por causa y usa los resultados para mejorar datos, instrucciones o recuperación.", appliesTo: ["u6-lab"] },
    { title: "4. LLM como juez", description: "Diseña una rúbrica, compara el juez con etiquetas humanas y revisa desacuerdos.", appliesTo: ["u6-lab"] },
    { title: "5. Trazas, latencia, costo y CI", description: "Registra métricas por ejecución y ejecuta el conjunto como una barrera de regresión.", appliesTo: ["u6-lab"] },
  ],
  "u7-theory": [
    { title: "1. Agentes, herramientas y límites de confianza", description: "Distingue instrucciones del agente de datos devueltos por herramientas y define qué acciones puede tomar.", appliesTo: ["u7-lab"] },
    { title: "2. MCP: cliente, servidor y capacidades", description: "Ubica tools, resources y prompts; entiende el intercambio de capacidades antes de implementar.", appliesTo: ["u7-lab"] },
    { title: "3. Permisos mínimos y herramienta de solo lectura", description: "Reduce alcance, credenciales y efectos secundarios; delimita entradas y salidas de la herramienta.", appliesTo: ["u7-lab"] },
    { title: "4. Prompt injection indirecta", description: "Trata contenido externo como datos no confiables y define una prueba para instrucciones maliciosas incrustadas.", appliesTo: ["u7-lab"] },
    { title: "5. Evaluar selección y uso seguro", description: "Mide si el agente elige la herramienta correcta y si respeta los límites ante contenido adversario.", appliesTo: ["u7-lab"] },
  ],
  "u8-theory": [
    { title: "1. Fallos, timeout y reintentos", description: "Separa timeout de error definitivo; aplica backoff exponencial con jitter y evita reintentar sin límite.", appliesTo: ["u8-capstone"] },
    { title: "2. Idempotencia", description: "Usa una clave para que un POST repetido no duplique efectos cuando hay reintentos o respuestas perdidas.", appliesTo: ["u8-capstone"] },
    { title: "3. Rate limiting y token bucket", description: "Modela capacidad y recarga para controlar tráfico y proteger dependencias.", appliesTo: ["u8-capstone"] },
    { title: "4. Circuit breaker y degradación", description: "Comprende estados, umbrales y recuperación; define qué respuesta ofrecer cuando falla el proveedor.", appliesTo: ["u8-capstone"] },
    { title: "5. CAP y decisiones distribuidas", description: "Relaciona particiones de red con disponibilidad/consistencia y explicita el trade-off del diseño.", appliesTo: ["u8-capstone"] },
  ],
  "p9-theory": [
    { title: "1. Procesos, hilos y espacio de memoria", description: "Contrasta aislamiento de procesos con memoria compartida y ubica el coste del cambio de contexto.", appliesTo: ["p9-lab"] },
    { title: "2. Secciones críticas y condiciones de carrera", description: "Identifica interleavings que producen resultados incorrectos al compartir estado.", appliesTo: ["p9-lab"] },
    { title: "3. Mutex, semáforos y canales", description: "Compara exclusión mutua, conteo de recursos y comunicación por mensajes.", appliesTo: ["p9-lab"] },
    { title: "4. Deadlock y contención", description: "Reconoce espera circular y contention; relaciona orden de locks con prevención.", appliesTo: ["p9-lab"] },
  ],
  "p9-memory": [
    { title: "1. Memoria virtual y page faults", description: "Relaciona direcciones virtuales, páginas, fallos y swap con presión de memoria.", appliesTo: ["p9-lab"] },
    { title: "2. Stack, heap y recolección", description: "Ubica asignaciones, referencias retenidas, fragmentación y el trabajo del garbage collector.", appliesTo: ["p9-lab"] },
    { title: "3. Recursos del proceso", description: "Identifica fugas de file descriptors y recursos que no son memoria administrada.", appliesTo: ["p9-lab"] },
    { title: "4. Pool de workers y límites", description: "Conecta recursos disponibles, tamaño de pool y contención con la carga concurrente.", appliesTo: ["p9-lab"] },
  ],
  "p10-tcpip": [
    { title: "1. Encapsulación y direccionamiento", description: "Sigue una petición por capas TCP/IP, IP y enrutamiento hasta el host destino.", appliesTo: ["p10-lab"] },
    { title: "2. DNS, TCP y UDP", description: "Compara resolución de nombres, handshake y garantías de transporte.", appliesTo: ["p10-lab"] },
    { title: "3. Congestión y backpressure", description: "Entiende cómo pérdida, capacidad y presión aguas arriba afectan throughput y latencia.", appliesTo: ["p10-lab"] },
    { title: "4. Latencia, pérdida y jitter", description: "Distingue estas señales y predice cómo cambian una conexión bajo red degradada.", appliesTo: ["p10-lab"] },
  ],
  "p10-http": [
    { title: "1. HTTP sobre TCP", description: "Repasa petición/respuesta, conexiones y límites de HTTP/1.1 como punto de partida.", appliesTo: ["p10-lab"] },
    { title: "2. HTTP/2 y multiplexación", description: "Entiende streams, frames y el bloqueo que puede aparecer a nivel de transporte.", appliesTo: ["p10-lab"] },
    { title: "3. HTTP/3 y QUIC", description: "Relaciona QUIC/UDP con establecimiento de conexión y menor bloqueo entre streams.", appliesTo: ["p10-lab"] },
    { title: "4. gRPC y WebSockets", description: "Compara RPC tipado, streaming y comunicación bidireccional persistente con HTTP tradicional.", appliesTo: ["p10-lab"] },
  ],
  "p11-heap": [
    { title: "1. Síntomas y método de diagnóstico", description: "Parte de una señal observable y plantea hipótesis antes de perfilar.", appliesTo: ["p11-profiling", "p11-incident"] },
    { title: "2. Heap dumps y retención", description: "Busca objetos retenidos, crecimiento y rutas de referencias que expliquen una fuga.", appliesTo: ["p11-profiling", "p11-incident"] },
    { title: "3. CPU, flame graphs y llamadas", description: "Lee amplitud y profundidad del perfil para localizar funciones costosas.", appliesTo: ["p11-profiling", "p11-incident"] },
    { title: "4. File descriptors y límites del sistema", description: "Relaciona agotamiento de recursos, bloqueos y límites de Linux con fallos del servicio.", appliesTo: ["p11-profiling", "p11-incident"] },
  ],
  "p12-runbooks": [
    { title: "1. Señales, métricas y logs", description: "Distingue métricas de salud, eventos y contexto necesario para responder a una alerta.", appliesTo: ["p12-tracing", "p12-lab"] },
    { title: "2. SLIs, umbrales y alertas accionables", description: "Define qué degradación importa, cuándo alertar y cómo evitar ruido.", appliesTo: ["p12-tracing", "p12-lab"] },
    { title: "3. Correlación de trazas y perfiles", description: "Conecta una petición con spans y métricas para seguir una regresión de extremo a extremo.", appliesTo: ["p12-tracing", "p12-lab"] },
    { title: "4. Runbook y verificación", description: "Escribe pasos reproducibles, mitigación y comprobación de recuperación.", appliesTo: ["p12-lab"] },
  ],
  "p13-ml-regression": [
    { title: "1. Datos, características y objetivo", description: "Separa variables de entrada y etiqueta; distingue predicción numérica de categórica.", appliesTo: ["p13-ml-eval"] },
    { title: "2. Regresión y clasificación", description: "Compara salidas y pérdidas para los dos tipos de problema.", appliesTo: ["p13-ml-eval"] },
    { title: "3. Descenso de gradiente", description: "Interpreta gradiente, tasa de aprendizaje y convergencia como proceso de optimización.", appliesTo: ["p13-ml-eval"] },
    { title: "4. Evaluación y generalización", description: "Distingue entrenamiento y evaluación; identifica sobreajuste y prepara métricas adecuadas.", appliesTo: ["p13-ml-eval"] },
  ],
  "p13-math-logic": [
    { title: "1. Proposiciones y conectores", description: "Traduce condiciones a lógica proposicional y evalúa equivalencias.", appliesTo: ["p13-math-induction", "p13-math-proofs"] },
    { title: "2. Cuantificadores y conjuntos", description: "Interpreta para todo/existe, pertenencia, inclusión y operaciones entre conjuntos.", appliesTo: ["p13-math-induction", "p13-math-proofs"] },
    { title: "3. Funciones y relaciones", description: "Distingue inyección/sobreyectividad y propiedades de equivalencia y orden.", appliesTo: ["p13-math-proofs"] },
    { title: "4. Notación para argumentos", description: "Practica hipótesis, conclusión y contraejemplo como preparación para justificar algoritmos.", appliesTo: ["p13-math-induction", "p13-math-proofs"] },
  ],
  "p14-crypto": [
    { title: "1. Hashes criptográficos", description: "Distingue hash de cifrado y reconoce integridad, preimagen y colisiones como propiedades diferentes.", appliesTo: ["p14-oauth", "p14-threat"] },
    { title: "2. Cifrado simétrico y asimétrico", description: "Identifica qué protege cada mecanismo y cómo se usan claves públicas/privadas.", appliesTo: ["p14-oauth"] },
    { title: "3. Firmas, certificados y TLS", description: "Relaciona identidad del servidor, certificados, negociación y canal cifrado.", appliesTo: ["p14-oauth", "p14-threat"] },
    { title: "4. Errores comunes y secretos", description: "Evita algoritmos caseros, exposición de claves y almacenamiento inseguro de tokens.", appliesTo: ["p14-oauth", "p14-threat"] },
  ],
  "p15-backups": [
    { title: "1. Imágenes, contenedores y configuración", description: "Distingue imagen y contenedor; identifica configuración y secretos que deben inyectarse al ejecutar.", appliesTo: ["p15-k8s"] },
    { title: "2. Orquestación y salud", description: "Comprende deployments, servicios, réplicas y health checks antes de empaquetar la API.", appliesTo: ["p15-k8s"] },
    { title: "3. Infraestructura declarativa", description: "Relaciona estado deseado, state, cambios y drift en una práctica de IaC.", appliesTo: ["p15-terraform"] },
    { title: "4. Backups, RPO y RTO", description: "Define cuánto dato se puede perder y cuánto puede tardar la recuperación; un backup cuenta solo si se restaura.", appliesTo: ["p15-terraform"] },
    { title: "5. Despliegue y recuperación", description: "Conecta cambios graduales, rollback y restauración probada con continuidad del servicio.", appliesTo: ["p15-k8s", "p15-terraform"] },
  ],
};

const phaseInfo = {
  all: {
    short: "Ruta completa",
    eyebrow: "EL PLAN COMPLETO",
    title: "Dos fases, una ruta con prioridad.",
    context: "15 semanas · Fase 1 primero, luego profundización",
    contextLong: "15 semanas en total · 8 urgentes + 7 de semestre",
  },
  urgent: {
    short: "Fase 1",
    eyebrow: "FASE 1 · VACACIONES (8 SEMANAS)",
    title: "Ocho semanas de empleabilidad y CS core.",
    context: "Fase 1 · Vacaciones · prioridad empleabilidad & CS core",
    contextLong: "8 semanas · prioridad empleabilidad & CS core",
  },
  "post-vacation": {
    short: "Fase 2",
    eyebrow: "FASE 2 · POST-VACACIONES (8.º SEMESTRE)",
    title: "Profundización CS e infraestructura.",
    context: "Fase 2 · Post-Vacaciones · profundización CS & infraestructura",
    contextLong: "7 semanas · profundización CS & infraestructura",
  },
};

const storageKey = "ruta-cs-progress";
const activityKey = "ruta-cs-activity";
let state = JSON.parse(localStorage.getItem(storageKey) || "{}");
let phase = "urgent";
let filter = "all";
let openWeeks = new Set();
let activityHistory = JSON.parse(localStorage.getItem(activityKey) || "[]");

const allTasks = weeks.flatMap((week, wi) => week.tasks.map((task, ti) => ({ ...task, week, wi, ti })));
const taskById = new Map(allTasks.map(task => [task.id, task]));
const isDone = id => Boolean(state[id]);
const save = () => localStorage.setItem(storageKey, JSON.stringify(state));
const saveActivity = () => localStorage.setItem(activityKey, JSON.stringify([...new Set(activityHistory)].sort()));
const dateKey = date => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
const recordActivity = () => {
  activityHistory.push(dateKey(new Date()));
  saveActivity();
};
const getStreakCount = () => {
  const dates = new Set(activityHistory);
  const today = new Date();
  const todayKey = dateKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const start = dates.has(todayKey) ? today : dates.has(dateKey(yesterday)) ? yesterday : null;
  if (!start) return 0;
  let streak = 0;
  const cursor = new Date(start);
  while (dates.has(dateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

// Migración: copia el progreso de los IDs anteriores y limpia esas claves
// para que desmarcar una tarea no se revierta en la siguiente carga.
let migrationChanged = false;
allTasks.forEach(task => {
  task.legacyIds.forEach(legacyId => {
    if (state[legacyId] && !state[task.id]) {
      state[task.id] = true;
      migrationChanged = true;
    }
    if (legacyId !== task.id && Object.prototype.hasOwnProperty.call(state, legacyId)) {
      delete state[legacyId];
      migrationChanged = true;
    }
  });
});
if (migrationChanged) save();

const tasksForPhase = phaseKey => phaseKey === "all" ? allTasks : allTasks.filter(task => task.week.phase === phaseKey);
const phaseStats = phaseKey => {
  const tasks = tasksForPhase(phaseKey);
  const done = tasks.filter(task => isDone(task.id)).length;
  return { done, total: tasks.length, percent: tasks.length ? Math.round(done / tasks.length * 100) : 0 };
};
const nextTaskForPhase = phaseKey => tasksForPhase(phaseKey).find(task => !isDone(task.id));

function renderPhaseTabs() {
  document.querySelectorAll(".phase-tab").forEach(tab => {
    const active = tab.dataset.phase === phase;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  ["all", "urgent", "post-vacation"].forEach(key => {
    const stats = phaseStats(key);
    const meta = document.querySelector(`#${key === "post-vacation" ? "post" : key}PhaseMeta`);
    if (meta) meta.textContent = `${stats.done}/${stats.total} · ${stats.percent}%`;
  });
}

function renderWeekCard(week, wi, currentWeek) {
  const done = week.tasks.filter(task => isDone(task.id)).length;
  const visibleTasks = week.tasks.filter(task => filter === "all" || (filter === "done" ? isDone(task.id) : !isDone(task.id)));
  if (filter !== "all" && visibleTasks.length === 0) return "";
  const isOpen = openWeeks.has(wi);
  const isCurrent = wi === currentWeek;
  return `<article class="week-card ${isOpen ? "open" : ""} ${isCurrent ? "current" : ""}" data-week="${wi}">
    <div class="week-summary" role="button" tabindex="0" aria-expanded="${isOpen}">
      <span class="week-number">${String(wi + 1).padStart(2, "0")}</span>
      <div class="week-info"><strong>Semana ${wi + 1} · ${week.title}</strong><span>${week.subtitle}</span></div>
      <div><div class="week-track"><i style="width:${done / week.tasks.length * 100}%"></i></div><div class="week-percent">${done}/${week.tasks.length} HECHAS</div></div>
      <span class="chevron">⌄</span>
    </div>
    <div class="tasks">${visibleTasks.map(task => {
      const syllabus = theorySyllabi[task.id];
      const outline = syllabus ? `<details class="topic-details"><summary>Ver temario en orden <span>${syllabus.length} temas</span></summary><ol>${syllabus.map(lesson => {
        const relatedTasks = lesson.appliesTo.map(id => taskById.get(id)).filter(Boolean);
        return `<li><strong>${lesson.title}</strong><p>${lesson.description}</p><small>Se aplica en: ${relatedTasks.map(related => `Semana ${related.wi + 1} · ${related.title}`).join(" · ")}</small></li>`;
      }).join("")}</ol></details>` : "";
      return `<div class="task ${isDone(task.id) ? "done" : ""}"><input type="checkbox" aria-label="Marcar ${task.title} como completada" data-task="${task.id}" ${isDone(task.id) ? "checked" : ""}/><span class="task-body"><span class="task-title">${task.title}</span><span class="task-desc">${task.description}</span>${outline}</span><span class="task-tag">${task.type} · ${task.time}</span></div>`;
    }).join("")}</div>
  </article>`;
}

function renderWeeks() {
  const list = document.querySelector("#weeksList");
  const next = nextTaskForPhase(phase);
  if (next) openWeeks.add(next.wi);
  const currentWeek = next ? next.wi : -1;
  const phaseKeys = phase === "all" ? ["urgent", "post-vacation"] : [phase];

  const groups = phaseKeys.map(key => {
    const info = phaseInfo[key];
    const phaseWeeks = weeks.map((week, wi) => ({ week, wi })).filter(({ week }) => week.phase === key);
    const visibleWeeks = phaseWeeks.filter(({ week }) => filter === "all" || week.tasks.some(task => filter === "done" ? isDone(task.id) : !isDone(task.id)));
    if (visibleWeeks.length === 0) return "";
    const header = phase === "all"
      ? `<div class="phase-divider"><strong>${key === "urgent" ? "Fase 1 · Vacaciones" : "Fase 2 · Post-Vacaciones"}</strong><span class="phase-divider-line"></span><span>${info.contextLong}</span></div>`
      : "";
    return `<div class="phase-group">${header}${visibleWeeks.map(({ week, wi }) => renderWeekCard(week, wi, currentWeek)).join("")}</div>`;
  }).join("");

  list.innerHTML = groups || `<div class="empty-state">No hay tareas en esta vista.</div>`;
  list.querySelectorAll(".week-summary").forEach(summary => {
    const toggle = () => {
      const weekIndex = Number(summary.parentElement.dataset.week);
      if (summary.parentElement.classList.toggle("open")) openWeeks.add(weekIndex);
      else openWeeks.delete(weekIndex);
    };
    summary.addEventListener("click", toggle);
    summary.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
  list.querySelectorAll("input").forEach(input => input.addEventListener("change", () => {
    state[input.dataset.task] = input.checked;
    if (input.checked) recordActivity();
    save();
    render();
  }));
}

function render() {
  const info = phaseInfo[phase];
  const stats = phaseStats(phase);
  const pending = stats.total - stats.done;
  const next = nextTaskForPhase(phase);

  document.querySelector("#completedCount").textContent = stats.done;
  document.querySelector("#remainingCount").textContent = pending;
  document.querySelector("#inProgressCount").textContent = pending > 0 ? 1 : 0;
  document.querySelector("#heroCompleted").textContent = `${stats.done} de ${stats.total} tareas · ${info.short}`;
  document.querySelector("#heroProgressLabel").textContent = `PROGRESO · ${info.short.toUpperCase()}`;
  document.querySelector("#ringValue").textContent = `${stats.percent}%`;
  document.querySelector("#progressRing").style.background = `conic-gradient(var(--green) ${stats.percent * 3.6}deg, #dfe6de 0deg)`;
  document.querySelector("#completedMeta").textContent = `de ${stats.total} tareas ${phase === "all" ? "en total" : `en ${info.short}`}`;
  document.querySelector("#remainingMeta").textContent = pending === 0 ? "fase completada" : phase === "all" ? "pendientes en total" : `pendientes en ${info.short}`;
  document.querySelector("#nextTitle").textContent = next ? next.title : "¡Fase completada!";
  document.querySelector("#nextDescription").textContent = next ? next.description : "No quedan tareas pendientes en esta vista.";
  document.querySelector("#nextMeta").innerHTML = next
    ? `<span>SEMANA ${next.wi + 1}</span><span>◷ ${next.time}</span><span>▤ ${next.type}</span>`
    : `<span>${info.short.toUpperCase()}</span>`;
  document.querySelector("#nextEyebrow").textContent = `SIGUIENTE · ${info.short.toUpperCase()}`;
  document.querySelector("#completeNext").disabled = !next;
  document.querySelector("#completeNext").onclick = () => {
    if (next) {
      state[next.id] = true;
      recordActivity();
      save();
      render();
    }
  };
  document.querySelector("#heroStatus").textContent = next ? `Siguiente: Semana ${next.wi + 1}` : "Excelente trabajo";
  document.querySelector("#currentWeekLabel").textContent = next ? `Semana ${next.wi + 1} · ${phase === "all" ? "en progreso" : info.short}` : `${info.short} completada`;
  document.querySelector("#phaseContext").textContent = `${info.context} · ${stats.done}/${stats.total} completadas (${stats.percent}%)`;
  document.querySelector("#planEyebrow").textContent = info.eyebrow;
  document.querySelector("#planTitle").textContent = info.title;
  const streak = getStreakCount();
  document.querySelector("#streakCount").textContent = `${streak} ${streak === 1 ? "día" : "días"}`;
  renderPhaseTabs();
  renderWeeks();
}

document.querySelectorAll(".phase-tab").forEach(button => button.addEventListener("click", () => {
  phase = button.dataset.phase;
  openWeeks = new Set();
  render();
}));
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  filter = button.dataset.filter;
  renderWeeks();
}));
document.querySelector("#resetProgress").addEventListener("click", () => {
  if (confirm("¿Quieres borrar todo tu progreso?")) {
    state = {};
    activityHistory = [];
    save();
    saveActivity();
    render();
  }
});
render();
