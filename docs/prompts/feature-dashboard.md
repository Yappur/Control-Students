# Implementación de mejoras - Sistema de Gestión de Alumnos

Analiza completamente el proyecto antes de realizar cualquier cambio. Respeta la arquitectura existente, reutiliza componentes y funciones cuando sea posible y evita duplicar lógica. No rompas funcionalidades ya implementadas.

## 1. Simplificar la creación de tareas

Actualmente existe una lógica para seleccionar manualmente qué alumnos pertenecen a una tarea. Esa lógica debe eliminarse completamente.

Nuevo comportamiento:

* Al crear una nueva tarea, debe asociarse automáticamente a **todos los alumnos existentes** en la tabla `students`.
* El usuario ya no debe poder seleccionar alumnos durante la creación de la tarea.
* El formulario de creación debe simplificarse eliminando cualquier selector, checkbox o componente relacionado con la selección de alumnos.
* Toda la lógica del backend y frontend relacionada con la asignación manual de alumnos debe eliminarse si deja de utilizarse.

---

## 2. Asignación automática de alumnos

Cuando se cree una tarea:

1. Se crea el registro de la tarea.
2. Se obtienen todos los alumnos de la tabla `students`.
3. Se generan automáticamente los registros correspondientes en `student_tasks` para cada alumno.
4. Todos comienzan con el estado inicial definido actualmente (por ejemplo: pendiente).

No debe existir ninguna opción para excluir alumnos manualmente.

---

## 3. CRUD completo de alumnos

La tabla de alumnos actualmente está mockeada y algunas acciones no funcionan.

Implementar completamente:

* Editar alumno.
* Eliminar alumno.
* Actualizar automáticamente la interfaz después de cada operación.
* Mostrar mensajes de éxito o error.
* Mantener la consistencia de los datos.

Si un alumno posee registros relacionados (por ejemplo en `student_tasks`), manejar correctamente la eliminación para evitar errores de integridad referencial.

---

## 4. Simplificar la creación de alumnos

Actualmente el formulario permite seleccionar una comisión.

Esto ya no debe existir.

Cambios:

* Eliminar completamente el selector de comisión del formulario.
* La comisión debe asignarse automáticamente con el valor:

```text
Web24
```

Ese valor debe enviarse directamente al crear el alumno.

El usuario nunca debe poder modificarlo desde la interfaz.

---

## 5. Eliminar tareas

Implementar la funcionalidad para eliminar una tarea.

Debe incluir:

* Botón de eliminar.
* Confirmación antes de borrar.
* Eliminación de la tarea en la base de datos.
* Eliminación de todos los registros relacionados (`student_tasks`) si corresponde.
* Actualización inmediata de la interfaz.
* Manejo correcto de errores.

---

## 6. Limpieza de código

Una vez implementados los cambios:

* Eliminar componentes que ya no se utilicen.
* Eliminar estados innecesarios.
* Eliminar props sin uso.
* Eliminar imports sin utilizar.
* Eliminar funciones obsoletas.
* Mantener el código limpio y consistente con la arquitectura del proyecto.

---

## Resultado esperado

El flujo final debe ser el siguiente:

* Creo un alumno → automáticamente pertenece a la comisión **Web24**.
* Creo una tarea → automáticamente se asigna a **todos los alumnos** registrados.
* Desde la tabla de alumnos puedo crear, editar y eliminar alumnos.
* Desde la tabla de tareas puedo crear y eliminar tareas.
* La aplicación mantiene una lógica simple, limpia y sin selección manual de alumnos para las tareas.
