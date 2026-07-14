# Prompt — Dashboard de gestión de alumnos (sidebar + estados de corrección)

Copiá y pegá este prompt tal cual en Claude Code (con las 4 skills del proyecto instaladas: `gestion-alumnos-architecture`, `gestion-alumnos-backend`, `gestion-alumnos-frontend`, `gestion-alumnos-ux`).

---

## Prompt

Quiero implementar el dashboard principal de la app de gestión de alumnos. Seguí las skills del proyecto (`gestion-alumnos-architecture`, `gestion-alumnos-backend`, `gestion-alumnos-frontend`, `gestion-alumnos-ux`) para estructura de archivos, esquema de base de datos, convenciones de React/Next.js y paleta de colores.

Antes de escribir código, mostrame la lista de archivos que vas a crear o modificar y su ruta.

### 1. Layout con sidebar

Ya realizado

### 2. Alta de alumnos

En la sección **Alumnos**:

- Formulario para agregar un alumno nuevo (modal o sección arriba de la tabla, decidí vos cuál se ve mejor con el resto de la UI) con los campos: nombre, apellido, email (opcional), comisión, observaciones (opcional).
- Validación server-side con Zod en la Server Action: nombre, apellido y comisión son obligatorios; email si se completa debe tener formato válido.
- Debajo, la tabla con todos los alumnos existentes (nombre, apellido, comisión, email si tiene).
- Mostrar un `EmptyState` si todavía no hay alumnos cargados.

### 3. Asignación de tareas y los 3 estados por alumno

En la sección **Tareas**, al entrar al detalle de una tarea (`/tasks/[id]`):

- Ver la lista de alumnos asignados a esa tarea.
- Para cada alumno asignado, mostrar los 3 checkboxes independientes ya definidos: **Feedback realizado**, **Issue cargada**, **Coins entregadas**. Togglean individualmente, con optimistic update, tal como está en la skill de frontend.
- Un selector o botón para asignar alumnos nuevos a la tarea (multi-select sobre la lista de `students`).

### 4. Sección de "tarea completada" (independiente de los 3 checkboxes)

Necesito una sección separada — visualmente distinta de los 3 checkboxes de arriba — donde pueda marcar si **la asignación de esa tarea a ese alumno está completada o no** en general, más allá de si ya se hicieron los 3 pasos individuales. Es un cuarto estado, independiente, no calculado automáticamente a partir de los otros tres (puede haber feedback+issue+coins hechos y aun así no estar "completada" si falta algo manual, o viceversa).

- Agregá una columna `completed boolean not null default false` a `student_tasks` (migración SQL nueva, seguí el estilo de la skill de backend).
- En la UI, esto se muestra como un toggle o badge aparte (por ejemplo a la derecha de la fila, separado visualmente de los 3 checkboxes), con su propia Server Action (`toggleTaskCompleted`).
- Actualizá `lib/tasks.ts` con la función correspondiente, sin mezclarla con `toggleFeedback` / `toggleIssue` / `toggleCoins`.

> Si en algún momento preferís que "completada" salga automáticamente de los 3 checkboxes (feedback + issue + coins = completada), avisame antes de implementarlo así — tal como lo pediste, hoy es un estado manual e independiente.

### 5. Dashboard (página principal)

En `/` (dentro del layout con sidebar), 4 cards con contadores:

- Total de alumnos.
- Total de tareas.
- Tareas pendientes (asignaciones con `completed = false`).
- Tareas corregidas (asignaciones con `completed = true`).

Usá `accent` como acento visual en la card de pendientes y `success` en la de corregidas, según la skill de UX.

### Qué necesito ver al final

1. Migración SQL para la columna `completed` en `student_tasks`.
2. Los archivos nuevos/modificados, listados por ruta antes de escribir el código.
3. El sidebar funcionando en todas las rutas del grupo `(dashboard)`.
4. La sección de alta de alumnos funcionando de punta a punta (crear → aparece en la tabla sin recargar).
5. Los 3 checkboxes + el toggle de "completada" funcionando de forma independiente entre sí.
