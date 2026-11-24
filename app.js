const t = (id, title, description, type, time, legacyIds = []) => ({ id, title, description, type, time, legacyIds });

// Fase 1: vacaciones (semanas 1-8). Fase 2: post-vacaciones (semanas 9-15).
// Los IDs son estables; legacyIds conserva el progreso de la versión anterior.
const weeks = [
  {
    phase: "urgent",
    title: "Complejidad, tablas hash y estructuras lineales",
    subtitle: "Algoritmos y estructuras de datos",
    tasks: [
      t("u1-theory", "Complejidad Big-O y estructuras lineales", "Complejidad Big-O, arreglos vs. listas enlazadas, factor de carga y colisiones.", "TEORÍA", "1.5 h", ["0-0", "0-1"]),
      t("u1-hash", "Tabla hash manual con pytest", "Implementar tabla hash con encadenamiento separado en Python + tests con pytest.", "PRÁCTICA", "2 h", ["0-2"]),
      t("u1-algos", "Arrays & Hashing + SQL + velocidad", "6–8 problemas de Arrays & Hashing / Two Pointers a mano + 15 min/día de SQL básico + 1 test de 10 min estilo CCAT/Wonderlic.", "ALGORITMOS · SQL", "3 h"),
    ],
  },
  {
    phase: "urgent",
    title: "Árboles, heaps y grafos",
    subtitle: "Algoritmos y estructuras de datos",
    tasks: [
      t("u2-theory", "BST, heaps y representación de grafos", "BST, balanceo, heaps/colas de prioridad y representación de grafos.", "TEORÍA", "1.5 h", ["1-0", "1-1"]),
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
      t("u3-algos", "Linked List, Trees y SQL avanzado", "6–8 problemas de Linked List y Trees + CTEs y Window Functions en PostgreSQL.", "ALGORITMOS · SQL", "3 h"),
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
      t("p15-k8s", "Contenedores y Kubernetes", "Empaquetar una API con Docker y comprender servicios, deployments, health checks y configuración.", "LABORATORIO", "3 h", ["17-0"]),
      t("p15-terraform", "Infraestructura como código", "Definir infraestructura reproducible con Terraform y aplicar configuración segura.", "PRÁCTICA", "2 h", ["17-1"]),
      t("p15-backups", "Backups y recuperación", "Diseñar RPO/RTO, backups probados, despliegues graduales y recuperación ante desastres.", "TEORÍA", "2 h", ["17-2"]),
    ],
  },
];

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
    <div class="tasks">${visibleTasks.map(task => `<label class="task ${isDone(task.id) ? "done" : ""}"><input type="checkbox" data-task="${task.id}" ${isDone(task.id) ? "checked" : ""}/><span class="task-body"><span class="task-title">${task.title}</span><span class="task-desc">${task.description}</span></span><span class="task-tag">${task.type} · ${task.time}</span></label>`).join("")}</div>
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
