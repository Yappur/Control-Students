---
name: gestion-alumnos-frontend
description: Convenciones de frontend (Next.js 15 App Router, TypeScript, Tailwind, React) para la app de gestión de alumnos y correcciones. Usar SIEMPRE al crear páginas, componentes, formularios, tablas, listados, o los checkboxes de estado (feedback/issue/coins). También al decidir Server vs Client Component, manejo de formularios, loading/error states o data fetching. Consultar junto con la skill de UX para estilos y con la de arquitectura para ubicación de archivos.
---

# Frontend — Next.js App Router + TypeScript

Contexto: 2 profesores admin, sin login de alumnos. Prioridad: componentes simples, tipados, reutilizables, sin estado global innecesario (no usar Redux/Zustand; Context solo para auth).

## Data fetching

- Server Components leen datos directo con `await` llamando a funciones de `features/<dominio>/queries.ts` (que usan el cliente Supabase de servidor). No usar `useEffect` + `fetch` para cargar listados iniciales.
- Solo usar hooks de datos en cliente (`useState`/`useEffect` o mejor, pasar los datos ya cargados como props desde el Server Component padre) cuando hay interacción posterior (ej: togglear un checkbox y reflejar el cambio sin recargar toda la página).
- Patrón recomendado para las tablas: el Server Component trae la lista completa; cada fila con estados togglables es un pequeño Client Component que recibe el valor inicial por props y hace *optimistic update* al togglear, llamando a la Server Action correspondiente.

```tsx
// features/tasks/components/StatusCheckboxes.tsx
"use client";
import { useState, useTransition } from "react";
import { toggleTaskStatus } from "../actions";

type Props = {
  studentTaskId: string;
  initial: { feedback: boolean; issue: boolean; coins: boolean };
};

export function StatusCheckboxes({ studentTaskId, initial }: Props) {
  const [status, setStatus] = useState(initial);
  const [isPending, startTransition] = useTransition();

  function handleToggle(field: keyof typeof status) {
    const next = { ...status, [field]: !status[field] };
    setStatus(next); // optimistic
    startTransition(async () => {
      await toggleTaskStatus(studentTaskId, field, next[field]);
    });
  }

  // render de 3 checkboxes independientes, deshabilitados mientras isPending
}
```

## Formularios

- Formularios simples (crear alumno, crear tarea) usan Server Actions directo en el `<form action={...}>`, sin librerías extra (no hace falta react-hook-form para este tamaño de proyecto salvo que la validación se complique).
- Validar en el server con Zod dentro de la Server Action, no solo en el cliente. El cliente puede tener validación básica de UX (campos requeridos con `required`), pero la fuente de verdad es el server.
- Mostrar errores de validación devolviendo un estado tipado desde la Server Action (`{ error: string } | { success: true }`), no con `throw` sin manejar.

## Componentes reutilizables (`components/ui/`)

Antes de crear un componente nuevo, revisar si ya existe uno genérico:
- `Button` (variantes: primary, secondary, destructive — ver skill de UX para colores)
- `Checkbox` (usado por `StatusCheckboxes`)
- `Table` / `TableRow` / `TableCell` (base para alumnos y tareas)
- `Modal` (crear alumno/tarea sin cambiar de página)
- `Badge` (para mostrar comisión o estado de tarea: pendiente/corregida)
- `EmptyState` (cuando no hay alumnos o tareas todavía)

Un componente de `components/ui/` no debe importar nada de `features/`. Si necesita saber qué es un "alumno", no pertenece ahí.

## Listados

- `students/page.tsx` y `tasks/page.tsx` renderizan la tabla completa server-side. No paginar todavía salvo que el usuario lo pida — con 2 profesores y cursos acotados probablemente no hace falta, pero dejar la query en `queries.ts` preparada para aceptar `limit`/`offset` a futuro sin tocar el componente.
- Filtro por comisión: implementarlo como querystring (`?comision=X`) leído en el Server Component, no como estado de cliente, para que sea compartible por URL.

## Loading / error / empty states

- Usar `loading.tsx` de Next.js para los listados (skeleton simple, no un spinner genérico sin forma).
- Usar `error.tsx` por segmento de ruta para capturar errores de Supabase sin tirar abajo toda la app.
- Todo listado vacío muestra `EmptyState` con una acción clara ("Crear tu primer alumno"), no una tabla vacía sin contexto.

## Tipado

- Nunca `any`. Los tipos de tablas salen de `types/database.ts` (generado por Supabase CLI). Los tipos de dominio (ej. `StudentWithTasks`) se derivan de esos con `Pick`/`Omit`/composición, no se reescriben a mano.
- Props de componentes siempre con `type Props = {...}` explícito arriba del componente, no inline.

## Qué evitar

- No usar `"use client"` en un archivo completo de página solo porque un botón adentro necesita interactividad: extraer ese botón a su propio componente cliente.
- No manejar el estado de los 3 checkboxes como un único string (`"pending" | "in_progress" | "done"`); son 3 booleanos independientes, tal cual pide el proyecto — no comprimirlos en una máquina de estados única.
- No hacer fetch a Supabase desde un Client Component directamente para datos que podrían venir del servidor; usar Server Actions o pasar los datos por props.