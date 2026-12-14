# Memoria de desarrollo de to-do-list

## 1. Objetivo y alcance

El proyecto consiste en una aplicación web para organizar tareas personales. La primera versión permite escribir una tarea, marcarla como completada, devolverla a pendientes, filtrar la lista, consultar sus contadores y eliminar tareas. También conserva las tareas y la preferencia de tema al actualizar la página.

Esta memoria documenta la versión funcional anterior al trabajo visual de la rama `style`. La referencia es el commit `fdde48b`, que integra la rama `theme` en `dev` mediante el pull request #6. Esa versión ya tenía un CSS básico y un selector de tema. El rediseño visual posterior queda fuera del alcance de esta memoria.

## 2. Creación del repositorio y preparación del entorno

El proyecto partió de un repositorio nuevo. Los commits iniciales establecieron el repositorio y añadieron la plantilla de Vite con React. Vite permite ejecutar un servidor local, actualizar la interfaz durante el desarrollo y generar una compilación. React se utiliza para dividir la interfaz en componentes y actualizarla cuando cambia el estado.

Se organizó el código dentro de `src`. Los componentes de interfaz se situaron en `src/components` y el modelo de datos en `src/models`. El directorio `public` quedó reservado para archivos estáticos. Las dependencias y los comandos del proyecto se declararon en `package.json`, y el archivo de bloqueo registra las versiones resueltas.

El punto de entrada de la página es `index.html`. Desde él se carga `src/main.jsx`, que monta el componente `App` en el elemento raíz. `App.jsx` coordina los datos y las acciones. Desde la carpeta que contiene `package.json`, `npm install` instala las dependencias, `npm run dev` inicia el entorno local, `npm run lint` ejecuta ESLint y `npm run build` genera la compilación.

El trabajo quedó repartido entre commits pequeños, ramas temáticas y pull requests hacia `dev`. En el historial se ven las integraciones de `component`, `persistence`, `messaga`, `deletecompleted` y `theme`. La rama `main` conserva la base inicial de Vite en el historial consultado.

## 3. Modelo de datos y reutilización del proyecto anterior

Se aprovechó la idea del modelo de tareas del proyecto de JavaScript y se añadió la clase `Task` en `src/models/task-model.js`. Esta clase concentra los valores necesarios al crear una tarea.

| Campo | Qué representa |
| --- | --- |
| `id` | Identificador generado mediante UUID v4. Es una cadena que permite identificar una tarea aunque otra tenga la misma descripción. |
| `description` | Texto escrito en el formulario. |
| `done` | Estado booleano. Una tarea nueva empieza con `false`. |
| `createAt` | Fecha de creación que el constructor obtiene con `new Date()`. |

La gestión de la colección se trasladó al estado de React en `App`. Las operaciones que en una aplicación de JavaScript pueden vivir en un almacén independiente se expresan mediante funciones que actualizan el estado. Esto permite que lista, filtros y contadores se actualicen a partir de los mismos datos.

## 4. Creación de tareas y formulario controlado

Primero se programó la función `addTask` en `App.jsx`. Recibe la descripción, elimina los espacios del principio y del final con `trim()`, y termina si el resultado está vacío. Si hay texto, crea una instancia de `Task` y utiliza `setTasks` para incorporar la tarea a un array nuevo, conservando las anteriores.

A continuación se añadió `Form.jsx`. El campo de texto es controlado porque su valor procede de un estado local de React y cada pulsación actualiza ese estado mediante `onChange`. Al enviar el formulario, el manejador llama a `preventDefault()` para evitar la recarga, entrega la descripción a `App` mediante `onAdd` y vacía el campo.

La separación tiene un propósito práctico. `Form` gestiona lo que se está escribiendo en ese momento y `App` gestiona las tareas ya añadidas. Para el formulario es suficiente saber que existe una función a la que entregar el texto.

## 5. Representación de la lista

`TaskList.jsx` recibe un array y utiliza `map` para convertir cada entrada en un componente `TaskItem`. Cada fila utiliza el ID como `key`. La clave le permite a React reconocer la misma tarea aunque cambie su posición o la vista muestre solo una parte de la colección.

`TaskItem.jsx` recibe una tarea individual y presenta su descripción y sus controles. Cuando se añadieron las acciones de completar y borrar, `TaskList` pasó a reenviar a cada fila las funciones recibidas de `App`.

El flujo sigue una sola dirección para los datos. `App` entrega la colección y las acciones mediante props. Ante una interacción, el componente hijo llama a la función que recibió. `App` cambia el estado y React vuelve a representar las partes que dependen de él.

## 6. Completar, desmarcar y borrar una tarea

La función `toggleTask` recibe un ID y aplica `map` a la colección actual. Para la tarea que coincide, devuelve un objeto nuevo con `done` invertido. Para las demás devuelve el objeto original. La casilla de la fila lee `task.done` mediante `checked`. Al cambiarla, `onChange` llama a `onToggle(task.id)`. La misma operación permite completar y desmarcar.

`deleteTask` también recibe un ID. Aplica `filter` para conservar las tareas cuyo identificador es diferente. Esto permite borrar una fila concreta incluso si dos tareas comparten descripción. El botón tiene un nombre accesible que explica la acción del icono.

Estas funciones usan la forma funcional de `setTasks`. React entrega el estado previo al actualizador, que devuelve el array resultante. Así cada operación calcula el cambio a partir de la lista que le corresponde.

## 7. Filtros y contadores

Se añadió un estado `filter` en `App`, con `all` como valor inicial. Los botones de `TaskFilter.jsx` seleccionan `all`, `pending` o `completed`. El atributo `aria-pressed` identifica el botón activo y sirve como selector para el CSS básico de esa versión.

`App` obtiene `visibleTasks` a partir de la colección completa. Con `all` utiliza la lista entera. Con `pending` conserva las filas con `done` en falso. Con `completed` conserva las filas con `done` en verdadero. Esta selección cambia lo que se presenta en pantalla y deja disponible la colección completa para las demás operaciones.

Se añadió `TaskCount.jsx` para mostrar el total, las pendientes y las completadas. Los tres valores se calculan sobre la lista completa en cada renderizado. Si hay tres tareas, con dos pendientes y una completada, la vista Completed muestra solo una fila y los contadores siguen indicando tres, dos y una. Dichos valores se derivan de las tareas, por lo que su actualización ocurre al mismo tiempo que cambia la colección.

## 8. Persistencia de las tareas

La colección se guarda en el navegador con la clave `todo-list-tasks`. `loadTask` se pasa como función de inicialización a `useState`. Al iniciar el estado, lee la clave y analiza el texto mediante `JSON.parse`. Si la clave falta, el contenido es ilegible o el valor recuperado no es un array, devuelve una lista vacía. Tras leer un array, conserva las entradas que tienen un ID y una descripción de tipo cadena y un estado `done` booleano.

Un efecto de React depende de `tasks`. Cada vez que cambia la colección, el efecto convierte el array en texto con `JSON.stringify` y lo guarda mediante `localStorage.setItem`. Las operaciones de añadir, completar y eliminar llegan así al mismo mecanismo de guardado. Un fallo de escritura se captura y se comunica como aviso en la consola.

La persistencia corresponde al navegador y al origen web desde el que se abre la aplicación. Abrir la misma dirección desde otro navegador o dispositivo utiliza el almacenamiento de ese otro entorno. La fecha creada con `new Date()` se serializa como texto al guardar en JSON. Las funciones de esta versión usan propiedades simples de las tareas recuperadas.

## 9. Mensajes según el filtro activo

Se incorporó un mensaje para las vistas sin resultados. `TaskList` recibe el filtro activo además de las tareas visibles. Si el array visible está vacío, devuelve un mensaje para el filtro en lugar de construir una lista vacía.

Esta distinción es importante para interpretar la pantalla. Si hay tareas pendientes y se selecciona Completed, la vista puede informar de que no hay completadas aunque el contador total siga siendo mayor que cero. El mensaje se basa en lo que la vista puede mostrar.

## 10. Borrado conjunto de las completadas

La función `deleteCompleted` filtra la colección completa y conserva las tareas con `done` en falso. El botón se añadió a `TaskCount` y recibe la acción mediante `onDeleteCompleted`. Se desactiva cuando el número de completadas es cero.

Al actuar sobre toda la colección, el botón también elimina completadas desde la vista Pending, donde esas filas están ocultas. Tras la operación, la lista visible y los contadores se recalculan y el efecto persiste el nuevo estado. El historial recoge una corrección de la conexión del botón y de la documentación de su callback antes de integrar la rama.

## 11. Tema claro y oscuro

El componente `ThemeToggle.jsx` recibe el tema activo y la función que permite cambiarlo. Con un solo botón se selecciona el tema contrario. `App` guarda la preferencia en un estado inicializado con `loadTheme`. Esa función consulta `todo-list-theme` y elige claro por defecto cuando no encuentra el valor oscuro.

Un efecto aplica el tema al atributo `data-theme` del elemento raíz y guarda la preferencia con la misma clave. El CSS puede leer ese atributo para modificar la presentación. Las tareas y el tema tienen claves independientes en el almacenamiento. El selector funcional y su persistencia forman parte de esta versión previa al rediseño.

## 12. Documentación del código

Se añadieron comentarios JSDoc en el modelo, las funciones de `App` y los componentes. Los parámetros de las funciones de tarea documentan cuándo se espera una descripción o un identificador. Los componentes describen sus props y las firmas de los callbacks. Por ejemplo, `onDeleteCompleted` es una función sin argumentos, mientras que `onToggle` recibe el ID de una tarea. Los comentarios de retorno en las funciones de carga explican qué valor se obtiene si la recuperación falla.

## 13. Cronología en Git

| Etapa | Referencia representativa |
| --- | --- |
| Crear el repositorio e instalar la plantilla de Vite | `ad81d3e`, `e1690dc` |
| Organizar carpetas y crear el modelo con UUID | `df6a913`, `63d81ff` |
| Crear tareas, incorporar el formulario y separar lista y filas | `2bc5926`, `21278da`, `13ce3d4`, `98229b1` |
| Completar tareas, añadir la casilla y el borrado | `1553bcc`, `ccf543f`, `e2e2a3c` |
| Incorporar filtros y contadores | `7f888b3`, `398da74`, PR #1 |
| Inicializar y persistir las tareas | `e6256aa`, `5b2ddff`, PR #2 |
| Documentar y añadir mensajes de lista vacía | `3a2e553`, `9aae8f4`, PR #3 |
| Añadir y corregir el borrado de completadas | `1b2f845`, `c71a028`, `bc1fd0a`, PR #4 |
| Añadir el selector de tema y persistirlo | `93a2f5e`, `4f2df8a`, `1c78727`, PR #5 y #6 |

## 14. Requisitos de clase y comprobación manual

La versión cumple los requisitos básicos que se plantearon para el proyecto. Utiliza `useState` para gestionar estado y `useEffect` para sincronizarlo con el navegador. Usa `localStorage` para las tareas y el tema. Tiene seis componentes funcionales contando `App`, `Form`, `TaskList`, `TaskItem`, `TaskFilter` y `TaskCount`, más `ThemeToggle` en la versión de corte. El consumo de una API era opcional. Esta entrega funciona como aplicación de cliente con almacenamiento local.

| Caso | Resultado esperado |
| --- | --- |
| Enviar una descripción formada solo por espacios | La lista conserva el mismo número de tareas. |
| Añadir dos tareas con la misma descripción | Aparecen dos filas y borrar una permite conservar la otra. |
| Completar una tarea y desmarcarla | Cambian su casilla, los contadores y su presencia en cada filtro. |
| Abrir Completed cuando todas están pendientes | Se muestra el mensaje de lista vacía para esa vista. |
| Borrar completadas con Pending seleccionado | Las pendientes siguen visibles y el contador de completadas queda en cero. |
| Recargar después de añadir o completar una tarea | Se recuperan la lista y los estados guardados. |
| Elegir el tema oscuro y recargar | Se recupera la preferencia oscura. |

La evolución del repositorio muestra cómo se construyó la aplicación por capas. Primero se definieron los datos y las acciones, después se compuso la interfaz y finalmente se incorporaron persistencia, estados vacíos y preferencias. La versión de corte deja una base funcional sobre la que se desarrolló la rama de estilos.
