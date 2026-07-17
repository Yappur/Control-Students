Debe ubicarse encima de la tabla en cada página.
La búsqueda debe actualizar los resultados mientras el usuario escribe (sin necesidad de presionar Enter).
Debe filtrar por el nombre del alumno (y, si ya existe esa información, también por apellido).
Si no existen coincidencias, mostrar un estado vacío con un mensaje amigable.
Mantener el mismo diseño y estilo utilizado en el resto del dashboard.

Agregar este buscador en las siguientes páginas:

(dashboard)/page.tsx
(dashboard)/students/page.tsx
(dashboard)/tasks/[id]/page.tsx

Si varias páginas comparten la misma lógica, crea un componente reutilizable en lugar de duplicar código.

2. Mejorar los botones de la página de detalle de tarea

En (dashboard)/tasks/[id]/page.tsx, agrega los iconos correspondientes a todos los botones utilizando la misma librería de iconos que ya utiliza el proyecto (por ejemplo, lucide-react si ya está implementada).

Los iconos deben ser coherentes con la acción de cada botón y mantener el mismo tamaño, espaciado y estilo visual del resto de la aplicación.

3. Mejorar la interacción de TaskTable

En el componente TaskTable elimina el enlace o botón que dice "Abrir".

En su lugar:

Toda la fila de la tabla debe ser clickeable.
Al hacer clic en cualquier parte de la fila, debe navegar al detalle de la tarea correspondiente.
Mantener los efectos hover para que el usuario entienda que la fila es interactiva.
No romper la accesibilidad ni el comportamiento de los demás elementos interactivos que pueda contener la fila.
Consideraciones generales
Analiza la estructura actual antes de modificar el código.
Reutiliza componentes cuando sea posible.
Evita duplicar lógica.
Mantén TypeScript completamente tipado.
No rompas la funcionalidad existente.
Respeta la arquitectura, convenciones y estilo visual del proyecto.
Al finalizar, verifica que no existan errores de TypeScript, ESLint ni problemas de compilación.