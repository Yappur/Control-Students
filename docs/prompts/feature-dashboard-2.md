Quiero que analices completamente el proyecto antes de realizar cualquier cambio. No implementes una solución rápida: primero entiende la arquitectura existente, reutiliza los componentes actuales y mantén la consistencia con el estilo de código del proyecto.

## Objetivo

Necesito mejorar el Dashboard principal ubicado en:

`app/(dashboard)/page.tsx`

### 1. Tabla de progreso de alumnos

Agrega una nueva tabla dentro del Dashboard que muestre el progreso de todos los alumnos.

Cada fila debe representar un alumno e incluir, como mínimo:

- Nombre del alumno.
- Cantidad de tareas completadas.
- Cantidad total de tareas asignadas.
- Porcentaje de progreso (ejemplo: 80%).
- Un indicador visual (Progress Bar o Badge) que permita identificar rápidamente el avance.

El porcentaje debe calcularse automáticamente utilizando los datos reales almacenados en la base de datos, evitando valores hardcodeados o mockeados.

La tabla debe:

- Mantener el mismo diseño visual del resto del Dashboard.
- Ser responsive.
- Permitir ordenar fácilmente por porcentaje de progreso si ya existe un componente reutilizable para ello.
- Reutilizar componentes existentes siempre que sea posible.

---

### 2. Reemplazar Cards por gráficos

Actualmente existen Cards que muestran estadísticas como:

- Tareas pendientes.
- Tareas corregidas.

Quiero reemplazar esas Cards por gráficos circulares (Pie Chart / Donut Chart).

Los gráficos deben:

- Mostrar visualmente la proporción de tareas.
- Incluir porcentaje y cantidad.
- Tener leyenda.
- Ser completamente responsive.
- Mantener la estética del proyecto.
- Utilizar la librería de gráficos que ya exista en el proyecto. Si no hay ninguna instalada, utilizar Recharts.

---

### 3. Calidad de implementación

Antes de modificar código:

- Analiza la arquitectura del proyecto.
- Identifica dónde obtener los datos correctamente.
- Evita duplicar lógica.
- Reutiliza hooks, componentes y servicios existentes.
- Mantén el tipado estricto con TypeScript.
- Respeta las reglas de ESLint.
- No rompas funcionalidades existentes.

Si detectas que falta algún endpoint, consulta, hook o función para obtener los datos necesarios, créalo siguiendo la arquitectura actual del proyecto.

El resultado debe sentirse como una evolución natural del Dashboard y no como una funcionalidad agregada de forma aislada.