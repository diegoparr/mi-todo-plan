# Plan de estudio · 8 semanas · CS + AI Engineering

Diego Parrado · Noviembre 2026 · ~4 h al día, de lunes a viernes

Los enlaces los reuní el 23 de noviembre de 2026. Antes de depender de uno, ábrelo y confirma que sigue vigente (sobre todo precios, créditos gratis y versiones de SDKs).

## Cómo usar este plan

Rutina diaria (4 h; puedes estirar a 4,5):

- 1,5 h: algoritmos (resueltos en Python)
- 1,5 h: teoría y laboratorio de la semana
- 1 h: aplicaciones, inglés oral y simulacros

Sábado: repaso ligero o un simulacro. Domingo libre (gym y descanso).

Meta realista de algoritmos: 80 a 90 problemas con repaso, no los 150. Si en 25 a 30 minutos no sale, mira la solución, anota el patrón y vuelve a resolverlo dos días después sin ayuda. Eso rinde más que sumar problemas nuevos.

### Formato de los laboratorios (semanas 3 a 8)

Cada laboratorio cierra con un ADR (registro de decisión de arquitectura) de una página, dentro del tiempo del laboratorio (20 a 30 minutos): contexto, decisión, alternativas que descartaste y riesgos que aceptas. En los laboratorios que lo permitan, sobre todo de la semana 5 en adelante, sigue este orden:

1. Escribes el diseño en el ADR.
2. Un agente genera la implementación.
3. Revisas el código contra el ADR y anotas qué corregiste y por qué.

Esa revisión documentada es la evidencia de criterio para el portafolio y las entrevistas. Los ejercicios de algoritmos no los hagas con agente: se entrenan resolviéndolos tú.

## Recursos base (sirven todas las semanas)

### Algoritmos

- Lista NeetCode 150 y roadmap: https://neetcode.io/roadmap. El sitio tiene un plan de pago, pero la lista y los videos son gratis (canal de YouTube: https://www.youtube.com/@NeetCode). La versión gratuita no incluye editor de código, así que resuelve en LeetCode (capa gratuita): https://leetcode.com/problemset/
- Alternativa más corta si te falta tiempo: Grind 75.
- Lenguaje: Python en todos los problemas (es más conciso y el más recomendado para entrevistas). Aprende los modismos de entrevista: heapq, deque, defaultdict, Counter, bisect y ordenar con key. TypeScript queda para tus proyectos.

### System design

- System Design Primer: https://github.com/donnemartin/system-design-primer
- System Design 101 (ByteByteGo): https://github.com/ByteByteGoHq/system-design-101
- Curso de ByteByteGo (capítulos en texto): https://bytebytego.com/courses/system-design-interview
- PDF gratuito de 158 páginas de ByteByteGo: https://newsletter.bytebytego.com/subscribe-stop-freezing

### Libros de la carpeta compartida

Úsalos como apoyo selectivo, no como una lista adicional que haya que terminar. Dedica a estas lecturas parte de las 1,5 h diarias de teoría y laboratorio; prioriza los pasajes indicados en cada semana y deja el resto para después del plan.

- **Diseño de sistemas y datos:** *Designing Data-Intensive Applications* (DDIA), *Building Microservices* y el PDF cuyo nombre empieza por `System_Design_on_AWS_Bu...`.
- **Diseño de software:** *Clean Architecture* (usa la edición en español o la inglesa, no hace falta leer ambas), *Head First Design Patterns*, *Learning Domain-Driven Design* y *The Pragmatic Programmer*.
- **IA:** *AI Engineering: Building Applications with Foundation Models*.
- **Para más adelante:** `CSAPP_2016`, `AlgebraLineal` y `CienciaDeDatos_1` a `CienciaDeDatos_5` no son necesarios para este sprint de ingeniería de software y aplicaciones con LLMs. Resérvalos para el bloque de sistemas y fundamentos de ML; los nombres de los archivos de ciencia de datos no muestran sus títulos o contenidos exactos. El *PMBOK Guide* en español es opcional si luego necesitas profundizar en gestión de proyectos, no un requisito técnico de estas ocho semanas.

### Simulacros

- Pramp (hoy opera dentro de Exponent Practice): https://www.pramp.com. Varias reseñas hablan de 5 créditos gratis al mes; confírmalo al registrarte.
- interviewing.io: de pago (reseñas hablan de ~150 a 225 USD por sesión). Déjalo para una sola sesión de calibración al final, si acaso.

## Práctica de SQL (15 a 20 minutos al día)

SQL se evalúa aparte de los algoritmos: Sezzle, por ejemplo, incluye una prueba de 30 minutos de SQL y Python en su proceso de pasantía de IA. Practícalo a diario, además del laboratorio de bases de datos de la semana 3.

- Semanas 1 y 2: SELECT, WHERE, JOIN, GROUP BY y HAVING.
- Semanas 3 y 4: subconsultas, CTEs y funciones de ventana (ROW_NUMBER, RANK, LAG, SUM OVER).
- Semanas 5 a 8: repaso con temporizador, en PostgreSQL.

Dónde practicar:

- LeetCode SQL 50 (50 problemas: 32 fáciles, 17 medios y 1 difícil; admite PostgreSQL): https://leetcode.com/studyplan/top-sql-50/
- PostgreSQL Exercises (más de 70 ejercicios, sin cuenta): https://pgexercises.com
- DataLemur (preguntas tipo entrevista; el nivel gratuito tiene ejercicios bloqueados y su enfoque es más de analista de datos): https://datalemur.com
- SQLBolt, si necesitas repasar lo básico antes: https://sqlbolt.com

Según una reseña de sitios de práctica, para roles de backend las preguntas de SQL suelen incluir diseño de esquemas además de consultas. Combínalo con la semana 3.

## Rutina de aplicaciones (1 h diaria, se reparte con inglés)

- Semana 1: corrige el CV (en Education quedó el texto "[Insert Eligible Internship Start Date]"), actualiza LinkedIn y portafolio, y arma una hoja con unas 40 empresas objetivo. Filtra por las que aceptan contratar en Colombia o Latinoamérica.
- Desde la semana 2: 8 a 10 aplicaciones a la medida por semana. Registra empresa, fecha, estado y qué prueba pidieron.
- Cada prueba o rechazo te dice qué practicar: ajusta el plan con eso.

### Inglés oral (15 minutos al día)

- Resuelve un problema ya hecho explicándolo en voz alta y grábate.
- Prepara 2 o 3 historias con formato STAR a partir de tu experiencia (pipeline de auditoría médica con RAG, QA móvil, portafolio 3D).
- Para la parte de comportamiento puedes practicar con Google Interview Warmup.

## Empresas objetivo y lo que piden (revisado en noviembre de 2026)

| Empresa | Stack visto | Qué piden a pasantes | Notas |
| --- | --- | --- | --- |
| Sezzle | Golang, TypeScript y Python; frontend en TypeScript con React y React Native; backend en Golang; MySQL, Postgres, AWS y Kubernetes | Experiencia con Go, Python u otro lenguaje de backend; familiaridad con JS/TS y React | Tiene pasantía de AI Engineering en Colombia, con prueba de SQL y Python de 30 minutos. Varias ofertas mencionan 700 USD mensuales brutos |
| Globant | Depende del cliente: Java, Python, .NET, QA y automatización, ingeniería de datos, DevOps, Flutter, Ruby | Inglés conversacional intermedio o avanzado | Las vacantes de Bogotá que vi eran senior (Python con GCP e IA, Python con React, Java con Spring). Revisa pasantías vigentes |
| IBM Colombia | Sin lenguaje fijo en las ofertas vistas; entrenamiento en DevOps, IA generativa, arquitectura y nube | Estudiante activo de ingeniería de sistemas o afín, tiempo completo, inglés intermedio | No puedes graduarte durante la práctica: compara con tu fecha de grado antes de aplicar |

- Algunas ofertas pueden estar vencidas o cambiar: verifica cada una antes de aplicar.
- Si hace tiempo que no usas Java, baja esa línea del CV a "nivel académico" o "familiar con", y corrige el texto sin reemplazar de Education.

## Semana 1: Complejidad, tablas hash y estructuras lineales

- Algoritmos (NeetCode): Arrays & Hashing y Two Pointers (~12 problemas).
- Teoría: Big-O, arreglos vs listas enlazadas, tablas hash (colisiones, factor de carga), pilas y colas. Libro de apoyo: Grokking Algorithms.
- Laboratorio: implementa una tabla hash con encadenamiento separado en Python, con pruebas (pytest). Mide cómo se degrada con muchas colisiones.
- System design (1 sesión): lee el marco para responder (requisitos, estimaciones, API, modelo de datos, diseño general, profundizar) en el PDF de ByteByteGo.

## Semana 2: Árboles, heaps y grafos

- Algoritmos: Sliding Window, Stack y Binary Search (~12 problemas).
- Teoría: BST y balanceo, heaps y colas de prioridad, grafos (lista vs matriz de adyacencia), BFS, DFS, Dijkstra.
- Laboratorio: implementa un BST, un min-heap y recorridos BFS/DFS sobre un grafo real (por ejemplo, dependencias de un proyecto tuyo).
- System design: diseña un acortador de URLs y compáralo con la solución del System Design Primer.
- Punto de control: un problema fácil en menos de 20 minutos.

## Semana 3: Bases de datos, índices y B+ Trees

- Algoritmos: Linked List y Trees (~12 problemas).
- Teoría: Use The Index, Luke (https://use-the-index-luke.com/), capítulos sobre anatomía de un índice y la cláusula WHERE.
- Lectura complementaria: *Designing Data-Intensive Applications*, capítulo sobre almacenamiento y recuperación (índices). Lee solo las secciones que ayuden a explicar tus mediciones de PostgreSQL.
- Laboratorio A: sigue el tutorial https://www.freecodecamp.org/news/how-database-indexes-work-a-practical-guide-with-postgresql-examples/ con 500.000 filas. Compara Seq Scan, Index Scan e Index-Only Scan con EXPLAIN ANALYZE, y prueba índices compuestos y parciales. Apoyo: https://neon.com/postgresql/postgresql-tutorial/postgresql-explain
- Laboratorio B: crea una tabla de embeddings (pueden ser sintéticos), busca con y sin índice usando pgvector (https://github.com/pgvector/pgvector) y mide latencia y calidad de resultados.
- System design: estrategias de caché (cache-aside, write-through, LRU) en el Primer.

## Semana 4: Transacciones, aislamiento y concurrencia

- Algoritmos: Trees (continuación), Heap/Priority Queue y Tries (~12 problemas).
- Teoría: documentación de PostgreSQL sobre aislamiento de transacciones: https://www.postgresql.org/docs/current/transaction-iso.html. Fíjate en que Postgres no sigue al pie de la letra la tabla ANSI.
- Lectura complementaria: *Designing Data-Intensive Applications*, capítulo sobre transacciones. Relaciona sus ejemplos con las anomalías que reproduzcas en PostgreSQL.
- Laboratorio (dos sesiones de psql abiertas a la vez):
  - Read Committed: reproduce una lectura no repetible.
  - Repeatable Read: observa qué anomalías evita Postgres y reproduce un write skew.
  - Serializable: provoca el error de serialización (40001) y escribe el reintento.
  - Deadlock: haz dos UPDATE en orden inverso y lee el log.
- System design: replicación, particionamiento y sharding (Primer, sección de bases de datos).
- Punto de control: un problema medio en menos de 40 minutos en patrones ya vistos.

## Semana 5: Diseño y calidad (SOLID, patrones y pruebas)

- Algoritmos: Graphs (BFS/DFS) (~10 problemas).
- Teoría: SOLID (Liskov, segregación de interfaces e inversión de dependencias con inyección); patrones de diseño más usados (Strategy, Factory, Observer, Adapter, Decorator) en https://refactoring.guru; tipos de test doubles (dummy, stub, mock y fake) y el artículo de Martin Fowler Mocks Aren't Stubs.
- Lecturas complementarias: usa *Clean Architecture* (español o inglés, una sola edición) para los límites entre módulos y la regla de dependencias; consulta *Head First Design Patterns* para los patrones que apliques. De *Learning Domain-Driven Design*, toma solo el material sobre modelado del dominio y límites de contexto si tu módulo tiene reglas de negocio. *The Pragmatic Programmer* queda como lectura opcional, no como tarea diaria.
- Laboratorio: refactoriza un módulo acoplado de uno de tus proyectos para que dependa de interfaces con inyección de dependencias, y escribe pruebas con stubs y mocks. Primero escribe un ADR con el diseño objetivo, deja que un agente haga el refactor y revísalo contra tu ADR anotando qué corregiste.
- System design: balanceadores de carga, CDN y rate limiting.
- SO y redes quedaron en el estudio a largo plazo (Bloque III), donde conservas su contenido completo.

## Semana 6: IA I, evals y observabilidad de LLMs

- Algoritmos: Backtracking y Advanced Graphs (~8 problemas) más 2 sesiones con temporizador.
- Lecturas:
  - *AI Engineering: Building Applications with Foundation Models*: secciones sobre evaluación y medición de sistemas con modelos fundacionales; úsalas junto con las lecturas web, sin intentar leer el libro completo esta semana.
  - Anthropic, criterios de éxito y evals: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
  - Hamel Husain, Your AI Product Needs Evals: https://hamel.dev/blog/posts/evals/ y su FAQ: https://hamel.dev/blog/posts/evals-faq/
  - Eugene Yan, Product Evals in Three Simple Steps: https://eugeneyan.com/writing/product-evals/
- Laboratorio: monta en Python el harness y un conjunto de 30 a 50 casos para tu pipeline de auditoría (con datos sintéticos o anonimizados, nunca registros médicos reales).
  1. Análisis de errores: revisa las salidas y clasifica cómo fallan.
  2. Evals con aserciones de código (esquema JSON, campos obligatorios).
  3. Un LLM-juez, validado contra tus propias etiquetas.
  4. Registro de costo y latencia por llamada, y ejecución del conjunto en CI.
- System design: dibuja la arquitectura de tu pipeline y dónde medirías calidad.

## Semana 7: IA II, agentes, MCP y seguridad

- Algoritmos: 1-D DP e Intervals (~8 problemas) más 2 sesiones con temporizador.
- Lecturas:
  - *AI Engineering: Building Applications with Foundation Models*: secciones sobre agentes, como complemento a la documentación de MCP.
  - Sitio de MCP: https://modelcontextprotocol.io/
  - SDK de TypeScript: https://github.com/modelcontextprotocol/typescript-sdk
  - Quickstart de servidor (V2): https://ts.sdk.modelcontextprotocol.io/v2/documents/Documents.Server_Quickstart.html
  - Anthropic Engineering, Demystifying evals for AI agents: https://anthropic.com/engineering/demystifying-evals-for-ai-agents
- Aviso de versión: existen el paquete @modelcontextprotocol/sdk (V1) y el quickstart V2 con @modelcontextprotocol/server. Revisa cuál recomienda el repositorio oficial el día que empieces y quédate con una sola.
- Laboratorio:
  1. Crea un servidor MCP en TypeScript con una herramienta de solo lectura (por ejemplo, consultar datos en Supabase) con permisos mínimos.
  2. Pruébalo con MCP Inspector (npx @modelcontextprotocol/inspector).
  3. Agrega un eval que mida si el agente elige bien la herramienta.
  4. Prueba de seguridad: inserta una instrucción maliciosa dentro de un documento que devuelve la herramienta y observa cómo reacciona el agente (prompt injection indirecta).
- También puedes reutilizar tu proyecto del NPC de Minecraft como banco de pruebas del agente.

## Semana 8: Resiliencia y capstone de system design con IA

- Algoritmos: repaso con temporizador de lo que más fallaste. Nada nuevo.
- Teoría: backoff exponencial con jitter, idempotencia, rate limiting (token bucket), circuit breaker, CAP (Primer y System Design 101).
- Lecturas complementarias: de DDIA, revisa las secciones de replicación y particionamiento para el diseño distribuido. Usa el PDF `System_Design_on_AWS_Bu...` al decidir cómo desplegar en AWS; el nombre visible está truncado, así que confirma el título antes de buscar capítulos. De *Building Microservices*, consulta solo lo necesario para justificar si el capstone debe seguir como un servicio único o dividirse; no añadas microservicios por cumplir una lectura. *AI Engineering* puede servir de referencia para RAG y puesta en producción.
- Capstone: un servicio NestJS con un endpoint de preguntas sobre RAG que incluya caché, rate limiting, reintentos con backoff y jitter hacia el proveedor del LLM, clave de idempotencia en los POST y un circuit breaker. Empaquétalo en Docker, despliégalo en AWS con la opción que ya manejes y automatiza el despliegue con CI/CD. Para más ideas de laboratorios de backend (acortador de URLs, load balancer, clon de Redis) revisa los Coding Challenges de John Crickett.
- Entregable: diagrama de arquitectura más un documento de una página que justifique cada decisión. Va directo al portafolio.
- Simulacros: tres completos esta semana (uno de algoritmos, uno de system design diseñando un servicio de RAG, uno de comportamiento).

## Puntos de control

- Fin de semana 2: un problema fácil en menos de 20 minutos.
- Fin de semana 4: un problema medio en menos de 40 minutos en patrones ya vistos.
- Fin de semana 8: tres simulacros completos hechos y 60 a 80 aplicaciones enviadas.

## Se queda fuera (para el semestre)

Sistemas operativos y redes (procesos, memoria virtual, TCP, TLS y Wireshark), observabilidad con OpenTelemetry y flame graphs, seguridad avanzada, y programación dinámica 2-D y avanzada. `CSAPP_2016` encaja mejor como lectura de ese bloque. Deja también para una etapa posterior *AlgebraLineal* y los cinco PDF `CienciaDeDatos_1` a `CienciaDeDatos_5`, si vas a profundizar en fundamentos de ML; primero confirma sus títulos y temarios. El *PMBOK Guide* queda como opcional de gestión, fuera del itinerario técnico.

