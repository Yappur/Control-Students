---
name: gestion-alumnos-ux
description: Sistema de diseño y UX (paleta de colores, tipografía, estados visuales, Tailwind) para la app de gestión de alumnos y correcciones. Usar SIEMPRE al escribir clases de Tailwind, definir estilos de botones/checkboxes/badges/tablas, elegir colores para estados (feedback/issue/coins, pendiente/corregido), o diseñar cualquier pantalla nueva. Consultar junto con la skill de frontend para saber en qué componente aplicar cada estilo.
---

# UX / Sistema de diseño

Contexto: herramienta interna de uso diario para 2 profesores. Prioridad: legibilidad rápida del estado de cada alumno/tarea, bajo esfuerzo cognitivo, nada de decoración innecesaria. Es una herramienta de trabajo, no un producto de marketing.

## Paleta de colores

| Token | Hex | Uso |
|---|---|---|
| `background` | `#F1EADA` | Fondo general de la app (cálido, no blanco puro — reduce fatiga visual en uso prolongado) |
| `foreground` | `#101010` | Texto principal, prácticamente negro |
| `accent` | `#E8465E` | Detalles importantes: acciones destructivas, alertas, estados "pendiente/falta", errores de validación |
| `success` | `#10935B` | Detalles secundarios: estados "hecho", confirmaciones, acciones positivas |

Regla de uso: `accent` (rojo) y `success` (verde) no son intercambiables ni decorativos — comunican estado. `accent` = "falta algo / atención". `success` = "está resuelto". No usar `accent` para elementos neutros solo porque "resalta".

### Configuración en Tailwind

```js
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        background: "#F1EADA",
        foreground: "#101010",
        accent: {
          DEFAULT: "#E8465E",
          hover: "#d13a4f",
        },
        success: {
          DEFAULT: "#10935B",
          hover: "#0d7a4b",
        },
      },
    },
  },
};
```

Usar siempre `bg-background`, `text-foreground`, `bg-accent`, `text-success`, etc. — nunca hardcodear el hex en un componente (`bg-[#E8465E]`) salvo un caso puntual no cubierto por el token, y en ese caso agregar el token en vez de hardcodear.

## Los 3 estados de corrección (feedback / issue / coins)

Este es el elemento de UI más usado en la app — debe ser reconocible de un vistazo en una tabla con muchas filas.

- Checkbox marcado → fondo o borde `success` (`#10935B`) con un ✓.
- Checkbox sin marcar → borde `foreground` al 30% de opacidad, sin relleno. No usar `accent` para el estado "sin marcar" (no es un error, solo no está hecho todavía).
- Reservar `accent` para: el botón de eliminar tarea/alumno, mensajes de validación, y opcionalmente un badge de "tarea sin ninguna corrección iniciada" en el dashboard.
- Los tres checkboxes van siempre juntos y en el mismo orden en toda la app (Feedback → Issue → Coins), para que los profesores no tengan que releer las etiquetas cada vez — la posición se vuelve memorizable.

```
[✓ Feedback]  [ Issue ]  [✓ Coins]
   verde         vacío       verde
```

## Tipografía y jerarquía

- Fuente del sistema o una sans-serif simple (Inter, o system-ui) — no hace falta una tipografía decorativa para una herramienta interna.
- Jerarquía mínima: `text-2xl font-semibold` para títulos de página, `text-sm font-medium` para headers de tabla, `text-base` para contenido. Evitar más de 3 tamaños distintos por pantalla.
- Contraste: `#101010` sobre `#F1EADA` ya da contraste alto (>15:1), no se necesita gris intermedio para texto principal. Usar `#101010` a 60-70% de opacidad solo para texto secundario (fechas, observaciones opcionales).

## Componentes clave

- **Tabla de alumnos/tareas**: fondo `background`, filas con hover sutil (`bg-foreground/5`), sin bordes pesados entre filas — usar `divide-y` con opacidad baja.
- **Botón primario** (crear alumno/tarea): fondo `foreground`, texto `background` (invertido) — no usar `accent` como color de botón primario general, se reserva para lo destructivo/urgente.
- **Botón destructivo** (eliminar): `bg-accent text-white`, con confirmación antes de ejecutar.
- **Badge de comisión**: fondo neutro (`bg-foreground/10`), no usar los colores de estado para esto — evita que el ojo confunda "comisión" con "estado de corrección".
- **Dashboard (contadores)**: el contador de "tareas pendientes" puede usar `accent` como acento visual sutil (ej. borde izquierdo de la card), y el de "tareas corregidas" `success`, para que el resumen general sea escaneable en un segundo.

## Qué evitar

- No introducir colores nuevos fuera de la paleta sin agregarlos como token primero.
- No usar `accent` (rojo) para nada que no sea "falta atención" — si se usa también para branding o decoración, pierde su función de señal.
- No saturar la pantalla de verde/rojo: son acentos sobre un fondo cálido neutro, no el color dominante de la interfaz. La regla es 90% neutro (`background`/`foreground`) + 10% color de estado.