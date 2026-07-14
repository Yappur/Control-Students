---
name: gestion-alumnos-architecture
description: Reglas de arquitectura simple para la app interna de gestión de alumnos y correcciones (Next.js 15 App Router + TypeScript + Supabase, 2 profesores admin, sin necesidad de escalar). Usar SIEMPRE que se cree, mueva o refactorice un archivo del proyecto, se defina una tabla nueva, se agregue una feature (alumnos, tareas, student_tasks, dashboard), o se decida entre Server/Client Component. Consultar esta skill ANTES de escribir código nuevo.
---

# Arquitectura — Gestión de alumnos y correcciones

Contexto: herramienta interna, 2 usuarios admin, sin alumnos como usuarios del sistema, sin expectativa de crecer mucho. Prioridad: pocos archivos, fáciles de encontrar, sin capas que no aportan nada a este tamaño de proyecto. Evitar sobre-ingeniería: no crear una capa nueva "por si el proyecto crece" si hoy no la necesita.

## Principio rector

Dividir un archivo cuando empiece a contener más de una responsabilidad o resulte difícil de leer. La cantidad de líneas es solo una referencia, no una regla.

## Estructura de carpetas

```
├── app/
│   ├── login/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Guard de sesión, una sola vez
│   │   ├── page.tsx             # Dashboard con contadores
│   │   ├── students/page.tsx    # Listado + alta de alumnos
│   │   └── tasks/
│   │       ├── page.tsx          # Listado de tareas
│   │       └── [id]/page.tsx     # Detalle: alumnos asignados + 3 estados
│   └── layout.tsx                # Envuelve la app con <AuthProvider>
│
├── components/
│   ├── ui/                     # Button, Checkbox, Table, Modal — genéricos
│   ├── students/                # StudentTable, StudentForm
│   └── tasks/                   # TaskForm, StatusCheckboxes, AssignedList
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Cliente para Client Components
│   │   └── server.ts             # Cliente para Server Components/Actions
│   ├── students.ts               # Queries + Server Actions de alumnos, todo junto
│   ├── tasks.ts                  # Queries + Server Actions de tareas, todo junto
│   └── dashboard.ts              # getCounts()
│
├── context/
│   └── auth-context.tsx          # Ver skill de backend
│
└── types/
    └── database.ts                # Tipos generados desde Supabase
```

**Regla clave:** `lib/students.ts` y `lib/tasks.ts` mezclan lecturas (queries) y mutaciones (Server Actions) en el mismo archivo. No hace falta separarlos en este proyecto — son pocas funciones y verlas juntas es más simple que saltar entre archivos.

## Server vs Client Components

- Por defecto, todo es Server Component. Solo `"use client"` donde hay interacción real: los checkboxes de estado (`StatusCheckboxes`) y los formularios.
- Las tablas (alumnos, tareas) se leen server-side, directo con `await` llamando a `lib/students.ts` / `lib/tasks.ts`.
- Mutaciones por Server Actions, no por API routes.

## Base de datos: entidades y relación

Tablas: `profiles`, `students`, `tasks`, `student_tasks` (puente many-to-many).

`student_tasks` guarda `feedback_done`, `issue_done`, `coins_done` y `assigned_at`. Esto es correcto tal cual: son propiedades de la asignación alumno-tarea, no del alumno ni de la tarea, así que van en la tabla puente. Ver skill de backend para el DDL.

## Convenciones de nombres

- Componentes: `PascalCase.tsx`.
- Funciones en `lib/*.ts`: verbo + entidad (`getStudents`, `createStudent`, `toggleFeedback`).
- Sin capa de "tipos de dominio" separada salvo que un tipo se reutilice en 3+ lugares — en ese caso, definirlo junto a la función que lo usa o en `types/database.ts` si viene directo de Supabase.

## Qué evitar

- No crear `queries.ts`, `actions.ts` y `types.ts` por separado para cada dominio — un archivo por dominio alcanza a este tamaño.
- No poner llamadas a Supabase directo dentro de un `page.tsx`; siempre pasar por `lib/*.ts`, así si cambia el esquema se toca un solo lugar.
- No duplicar el chequeo de sesión en cada página: el guard vive una sola vez en `app/(dashboard)/layout.tsx`.
- No armar capas "para cuando el proyecto crezca" — si en el futuro hace falta más estructura, se refactoriza en ese momento con el contexto real de qué la necesita.

## Al generar código

Antes de escribir un archivo, indicá su ruta dentro de esta estructura. Si algo no encaja en `students`, `tasks` o `dashboard`, decilo antes de crear un archivo o carpeta nueva — con 2 personas usando la app, es mejor preguntar que anticipar una estructura que quizás nunca haga falta.