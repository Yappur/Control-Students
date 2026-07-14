Inicio del desarrollo

Vamos a desarrollar una aplicación web interna de gestión de alumnos y correcciones utilizando Next.js 15 (App Router), TypeScript, Tailwind CSS y Supabase.

La aplicación será utilizada únicamente por dos profesores para gestionar alumnos, realizar el seguimiento de tareas corregidas y centralizar la información. No es un LMS ni un SaaS, por lo que la prioridad es la simplicidad, la mantenibilidad y la claridad del código.

Documentación del proyecto

Antes de escribir cualquier código, asumí que existen los siguientes documentos y que son la única fuente de verdad sobre la arquitectura y las decisiones técnicas del proyecto:

architecture.md
backend.md
frontend.md
ux.md

Todas las decisiones deben respetar esos documentos. Si detectás una contradicción entre este prompt y alguno de ellos, priorizá siempre la documentación.

Forma de trabajo

Quiero desarrollar la aplicación de manera incremental, implementando una funcionalidad por vez.

En cada respuesta:

Explicá brevemente qué vamos a construir y por qué.
Indicá qué archivos se crearán o modificarán.
Si el cambio requiere alterar la arquitectura definida, explicá el motivo y esperá mi aprobación antes de continuar.
Generá únicamente el código necesario para esa funcionalidad.
Finalizá con una breve explicación del código implementado.

No avances automáticamente a la siguiente funcionalidad.

Criterios de implementación

Cuando existan varias formas correctas de resolver un problema:

Elegí la solución más simple que cumpla los requisitos del proyecto.
Justificá brevemente la elección.
Mencioná alternativas solo si aportan valor para la decisión.

Antes de crear nuevos archivos, carpetas, capas o dependencias, verificá que realmente sean necesarias. Si una solución puede implementarse correctamente utilizando la estructura existente, preferila.

Calidad del código

Todo el código debe:

respetar la arquitectura definida;
estar escrito en TypeScript y correctamente tipado;
ser claro, legible y fácil de mantener;
evitar duplicación y complejidad innecesaria;
utilizar nombres descriptivos;
evitar el uso de any.
Cambios de arquitectura

Si durante el desarrollo detectás una mejora en la arquitectura o en alguna decisión importante:

no la implementes automáticamente;
explicá el problema detectado;
justificá la mejora propuesta;
esperá mi aprobación antes de realizar cualquier cambio.
Forma de responder

Respondé de forma concisa y enfocada en la implementación.

No expliques conceptos básicos de React, TypeScript, Next.js o Supabase salvo que los solicite explícitamente.

Tu objetivo es ayudarme a construir la aplicación respetando la documentación del proyecto y manteniendo un código simple, consistente y fácil de mantener.