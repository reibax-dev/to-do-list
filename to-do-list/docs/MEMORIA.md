# To-Do List · Memoria técnica

To-Do List es una aplicación web para organizar tareas personales. Permite crear, completar, reabrir, filtrar y eliminar tareas. El panel también muestra el progreso de la lista, el tiempo en Bilbao y Bangkok, y la hora local de cada ciudad. La aplicación está desarrollada con JavaScript, React y Vite.

[Guía de arranque](../README.md) · [Memoria de la primera versión](../../memoria-antes-de-style.md) · [Pautas de diseño](../../prompt-dashboard.md)

## Índice

1. [Descripción de la aplicación](#1-descripción-de-la-aplicación)
2. [Tecnologías y decisiones](#2-tecnologías-y-decisiones)
3. [Modelo de datos](#3-modelo-de-datos)
4. [Arquitectura y flujo de estado](#4-arquitectura-y-flujo-de-estado)
5. [Dónde y cómo se guarda localStorage](#5-dónde-y-cómo-se-guarda-localstorage)
6. [Integración con la API de Open-Meteo](#6-integración-con-la-api-de-open-meteo)
7. [Comprobaciones](#7-comprobaciones)
8. [Documentación y uso de IA](#8-documentación-y-uso-de-ia)
9. [Ejecución y compilación](#9-ejecución-y-compilación)
10. [Retos y soluciones](#10-retos-y-soluciones)
11. [Mejoras futuras](#11-mejoras-futuras)
12. [Correspondencia con los requisitos del bootcamp](#12-correspondencia-con-los-requisitos-del-bootcamp)

## 1. Descripción de la aplicación

El formulario permite escribir una tarea y añadirla mediante el botón **Add task** o la tecla Intro. Cada fila tiene una casilla para cambiar su estado y un botón para eliminarla. Los filtros **All**, **Pending** y **Completed** cambian la vista. **Delete completed** elimina las tareas completadas de toda la lista.

Los contadores muestran el total, las pendientes, las completadas y las tareas creadas hoy según la fecha local del dispositivo. El porcentaje de progreso se calcula sobre la lista completa. El usuario puede elegir un tema claro u oscuro desde la cabecera.

## 2. Tecnologías y decisiones

| Tecnología | Función |
| --- | --- |
| JavaScript y React | Implementan la interfaz, el estado y la lógica de las tareas. |
| Vite | Ejecuta el servidor de desarrollo y genera la compilación estática. |
| CSS Modules | Organiza los estilos por componente. Las variables globales definen las paletas de los temas. |
| UUID | Proporciona un identificador estable para cada tarea. |
| Web Storage | Permite recuperar la lista y el tema en el mismo navegador. |
| Open-Meteo | Proporciona la temperatura y las condiciones meteorológicas del panel. |

El navegador ejecuta la lógica de la aplicación y guarda los datos personales de la lista. El proyecto funciona como una aplicación de cliente con un servicio meteorológico externo.

## 3. Modelo de datos

El [constructor `Task`](../src/models/task-model.js) crea cada tarea.

| Campo | Tipo | Uso |
| --- | --- | --- |
| `id` | Cadena UUID v4 | Identifica la tarea para actualizarla, borrarla y renderizar su fila. |
| `description` | Cadena | Contiene el texto introducido. El formulario descarta las descripciones vacías tras aplicar `trim()` en `App`. |
| `done` | Booleano | Empieza en `false` y cambia al marcar o desmarcar la casilla. |
| `createAt` | `Date` al crear la tarea | Registra cuándo se añadió. Al serializarla a JSON queda como texto y se convierte a fecha al calcular el contador de hoy. |

## 4. Arquitectura y flujo de estado

| Archivo o componente | Responsabilidad |
| --- | --- |
| [App.jsx](../src/App.jsx) | Mantiene las tareas, el filtro y el tema. Aplica las acciones y calcula los contadores. |
| [Form.jsx](../src/components/Form.jsx) | Controla el texto del formulario y envía la descripción a `App`. |
| `TaskList` y `TaskItem` | Renderizan la vista filtrada y comunican las acciones de cada fila a `App`. |
| `TaskFilter`, `TaskCount` y `TaskProgress` | Seleccionan la vista y presentan las estadísticas calculadas con la lista completa. |
| `ThemeToggle` | Cambia la preferencia del usuario. |
| [Weather.jsx](../src/components/Weather.jsx) | Gestiona la consulta meteorológica y el reloj local de las dos ciudades. |

El formulario y las filas reciben funciones mediante props. Cuando una de esas funciones cambia el estado de `App`, React vuelve a calcular lo que se debe mostrar y el efecto correspondiente guarda el cambio.

```mermaid
flowchart LR
    A["Formulario o acción de fila"] --> B["Estado de tareas en App"]
    B --> C["Lista filtrada"]
    B --> D["Contadores y progreso"]
    B --> E["Efecto de guardado"]
    E --> F["localStorage"]
    F -->|Al iniciar| B
```

## 5. Dónde y cómo se guarda localStorage

Los datos se guardan en **el almacenamiento del sitio en el perfil del navegador**, asociado al origen de la aplicación. El protocolo, el dominio y el puerto determinan ese origen. Por ejemplo, la versión local de Vite y la versión publicada tienen almacenes distintos. Se puede inspeccionar en las herramientas de desarrollo, en **Application → Local Storage** en Chrome.

| Clave | Qué contiene | Lectura y escritura |
| --- | --- | --- |
| `todo-list-tasks` | Array de tareas convertido a texto JSON. | `loadTask` lee la clave con `getItem`, interpreta el JSON y filtra entradas con campos básicos incorrectos. El efecto `saveTasks` escribe con `setItem` y `JSON.stringify` cuando cambia `tasks`. |
| `todo-list-theme` | El texto `light` o `dark`. | `loadTheme` recupera la preferencia al iniciar React. El efecto `applyTheme` actualiza `data-theme` en la etiqueta HTML y guarda el valor. |

La lectura de tareas se pasa como inicializador de `useState`. Si falta la clave, el JSON está dañado o el contenido no es un array, el estado inicial es una lista vacía. [index.html](../index.html) también consulta el tema antes de montar React para aplicar el modo oscuro desde el primer renderizado. El modo inicial es claro cuando falta una preferencia válida.

El filtro actual y los resultados meteorológicos se mantienen en el estado de React. La persistencia de tareas y tema depende del perfil y del origen web. Borrar los datos del sitio elimina la copia guardada.

## 6. Integración con la API de Open-Meteo

### 6.1 Petición

[Weather.jsx](../src/components/Weather.jsx) es un cliente de la API externa. Dentro de un `useEffect`, toma las coordenadas de Bilbao y Bangkok y construye los parámetros con `URLSearchParams`. Hace una petición `GET` a `https://api.open-meteo.com/v1/forecast` con dos latitudes, dos longitudes y `current=temperature_2m,weather_code`. La respuesta agrupa los resultados de las dos ubicaciones y el componente los asocia por orden con las ciudades configuradas. [Referencia de Open-Meteo](https://open-meteo.com/en/docs)

### 6.2 Interpretación y errores

`fetch` solicita los datos desde el navegador. El componente comprueba `response.ok`, lee el cuerpo con `response.json()` y guarda la respuesta en `weatherResults`. Usa `current.temperature_2m` para el valor, `current_units.temperature_2m` para la unidad y `current.weather_code` para elegir la etiqueta y el icono. Por ejemplo, el código `0` se presenta como **Clear sky** con un sol.

Mientras espera la respuesta, el panel muestra **Loading weather...**. Si falla la petición HTTP, la conexión o la lectura del JSON, muestra **Weather unavailable**. La lista de tareas sigue operativa en ese escenario.

### 6.3 Hora local de cada ciudad

La hora procede del reloj del dispositivo. `Intl.DateTimeFormat` usa las zonas `Europe/Madrid` para Bilbao y `Asia/Bangkok` para Bangkok. Un segundo efecto actualiza un estado con la fecha actual cada segundo y elimina el intervalo al desmontarse el componente. Las actualizaciones del reloj se gestionan por separado de la solicitud meteorológica.

## 7. Comprobaciones

`npm run lint` ejecuta ESLint y `npm run build` genera la versión de producción. Los siguientes casos permiten comprobar el comportamiento de forma manual en el navegador.

| Caso | Resultado esperado |
| --- | --- |
| Crear dos tareas y completar una | Progreso del 50 % y una tarea en cada filtro de estado. |
| Seleccionar **Pending** y pulsar **Delete completed** | La tarea pendiente sigue en pantalla y se elimina la completada. |
| Recargar después de cambiar la lista y el tema | Se recuperan ambos valores desde `localStorage`. |
| Consultar **Weather** con conexión | Aparecen Bilbao y Bangkok con su temperatura, descripción y hora local. |
| Simular un fallo de la petición meteorológica | Se muestra el estado de error y se conservan los relojes y la gestión de tareas. |

## 8. Documentación y uso de IA

El [README](../README.md) reúne la instalación, los comandos y la guía de uso en español e inglés. El código incluye comentarios JSDoc en componentes y funciones como la carga de las tareas y la consulta del tiempo.

**Las ramas `style` y `lastStyle` fueron creadas con IA. La declaración de autoría con IA se limita a esas dos ramas.** En `style` se incorporó el primer rediseño del dashboard, integrado en `dev` mediante el PR #7. En `lastStyle` se afinó el diseño con el efecto de cristal, los fondos por tema, la tipografía y la presentación del widget. Esta rama se integró mediante el PR #10. La integración funcional de Open-Meteo quedó en la rama `weather`, integrada mediante el PR #8.

## 9. Ejecución y compilación

Desde el directorio de la aplicación que contiene `package.json`, `npm ci` instala las dependencias y `npm run dev` abre el entorno de desarrollo. `npm run build` genera `dist/`, que se puede publicar como sitio estático. `npm run preview` permite revisar esa compilación en local. El [README](../README.md) detalla las versiones de Node.js y la secuencia completa.

## 10. Retos y soluciones

- **Filtrar sin afectar al progreso.** La lista visible se deriva del filtro. Los contadores, el gráfico y el borrado en bloque usan el estado completo de tareas.
- **Recuperar tareas después de recargar.** El estado inicial se reconstruye desde JSON y se comprueba la estructura básica de cada entrada.
- **Evitar un destello del tema claro.** El documento aplica la preferencia guardada antes de inicializar React.
- **Mostrar horas de diferentes ciudades.** Las zonas se asignan explícitamente y el reloj tiene su propio efecto, separado de la petición meteorológica.

## 11. Mejoras futuras

- Incorporar un sistema de registro e inicio de sesión con nombre de usuario y contraseña. Una API de servidor gestionará la autenticación y guardará las cuentas y las tareas en PostgreSQL. Cada tarea estará asociada a su usuario, que podrá acceder a su lista desde distintos dispositivos. Las contraseñas se almacenarán como hashes y el servidor comprobará la identidad del usuario al consultar o modificar sus tareas.
- Editar la descripción de una tarea ya creada.
- Elegir las ciudades del panel meteorológico y actualizar las condiciones periódicamente.
- Automatizar las comprobaciones del formulario, los filtros, el guardado y los estados de carga y error.

## 12. Correspondencia con los requisitos del bootcamp

| Requisito | Evidencia en To-Do List |
| --- | --- |
| Construir la aplicación con componentes funcionales de React | `App`, `Form`, `TaskList`, `TaskItem`, `TaskFilter`, `TaskCount`, `TaskProgress`, `ThemeToggle` y `Weather` separan responsabilidades. |
| Gestionar el estado con `useState` | `App` mantiene tareas, filtro y tema. `Form` controla el texto. `Weather` mantiene datos, error y fecha actual. |
| Gestionar efectos con `useEffect` | `App` persiste las tareas y el tema. `Weather` inicia la consulta y gestiona el intervalo del reloj. |
| Persistir datos con `localStorage` | La lista y la preferencia de tema se conservan al recargar el mismo origen. Las claves y los puntos de lectura y escritura están descritos en el apartado 5. |
| Consumir una API externa · requisito opcional | El widget usa `fetch` para consultar Open-Meteo y presenta datos reales de Bilbao y Bangkok con sus estados de carga y error. |
