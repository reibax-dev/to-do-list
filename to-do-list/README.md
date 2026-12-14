# To-Do List

Aplicación web para gestionar tareas personales desde un panel que reúne la lista, los contadores, el progreso y el tiempo en Bilbao y Bangkok. Está desarrollada con React y Vite. El navegador conserva las tareas y el tema seleccionado.

La [memoria técnica](docs/MEMORIA.md) explica la arquitectura, el uso de localStorage, la integración con Open-Meteo, el cumplimiento de los requisitos del bootcamp y las mejoras futuras.

## Proyecto en JavaScript

La aplicación usa JavaScript con módulos ESM, componentes funcionales de React y CSS Modules. Vite ejecuta el servidor de desarrollo y genera la versión estática para publicar. La interfaz se ejecuta en el navegador y consulta Open-Meteo para obtener los datos meteorológicos.

## Por dónde empezar

1. Ejecuta el arranque rápido para abrir el dashboard.
2. Crea una tarea, márcala como completada y activa el filtro **Completed**.
3. Cambia el tema y recarga la página para comprobar que se recuperan la lista y la preferencia.
4. Consulta la [memoria técnica](docs/MEMORIA.md) para entender cómo funciona la aplicación.

## Requisitos

- Node.js 20.19 o posterior dentro de la rama 20, o Node.js 22.12 o posterior.
- npm para instalar las dependencias y ejecutar los comandos.
- Un navegador moderno. El widget del tiempo requiere conexión a Internet para consultar Open-Meteo.

## Arranque rápido

Desde la raíz del repositorio Git, entra en la carpeta de la aplicación, donde se encuentra `package.json`.

```bash
cd to-do-list
npm ci
npm run dev
```

Abre la dirección que indica Vite en el terminal. Normalmente es `http://localhost:5173`. Si ya tienes abierto el terminal en la carpeta que contiene `package.json`, empieza con `npm ci`.

## Cómo se usa el dashboard

| Acción | Cómo hacerla |
| --- | --- |
| Añadir una tarea | Escribe una descripción y pulsa **Add task** o **Enter**. **New task** lleva el foco al campo de texto. |
| Completar o reabrir una tarea | Marca o desmarca la casilla de la fila. |
| Filtrar la lista | Usa **All**, **Pending** o **Completed** para elegir qué tareas ver. |
| Borrar una tarea | Pulsa la papelera de su fila. |
| Borrar todas las completadas | Pulsa **Delete completed**. El botón actúa sobre toda la lista, incluso si hay un filtro activo. |
| Cambiar el tema | Usa el selector de sol y luna de la cabecera. |

Las tarjetas muestran el total, las pendientes, las completadas y las tareas creadas hoy según la fecha local del dispositivo. El porcentaje de **Progress** se calcula sobre la lista completa, independientemente del filtro activo. Con la lista vacía, el progreso es del 0 %.

El diseño adapta la distribución al ancho de la pantalla. Los modos claro y oscuro tienen sus propios fondos **Liquid Glass**. Fraunces se usa en los encabezados y Manrope en el texto general.

## Widget del tiempo

[Weather.jsx](src/components/Weather.jsx) consulta las condiciones actuales de **Bilbao** y **Bangkok** en una sola petición a la [API de Open-Meteo](https://open-meteo.com/en/docs). Envía las coordenadas de las dos ciudades y solicita la temperatura a dos metros y el código meteorológico. El componente usa esos campos para mostrar la temperatura, su unidad y una descripción con icono.

La hora de cada ciudad se calcula en el navegador a partir del reloj del dispositivo y su zona horaria. Bilbao usa `Europe/Madrid` y Bangkok usa `Asia/Bangkok`. Las horas siguen disponibles si falla la petición meteorológica. En ese caso, el widget muestra **Weather unavailable**. La consulta se realiza al montar el componente y los relojes se actualizan de forma independiente.

## Estado y persistencia

[App.jsx](src/App.jsx) mantiene la lista de tareas, el filtro y el tema en el estado de React. El formulario envía la descripción a `App`, que elimina los espacios del principio y del final e impide añadir tareas vacías. Cada tarea tiene un identificador UUID, una descripción, un indicador de finalización y una fecha de creación. El constructor está en [task-model.js](src/models/task-model.js).

Al cargar la página, React recupera las tareas y el tema desde `localStorage`. Los efectos de React guardan los cambios con estas claves.

| Clave | Contenido |
| --- | --- |
| `todo-list-tasks` | Lista de tareas serializada como JSON. |
| `todo-list-theme` | Tema seleccionado, `light` o `dark`. |

En la primera visita, la lista está vacía y el tema es claro. Cada navegador, perfil y origen web usa su propio almacenamiento, por lo que las tareas se pueden recuperar al recargar la misma página. Si se borran los datos del sitio, se pierde la lista guardada.

## Comandos y comprobación

| Comando | Uso |
| --- | --- |
| `npm ci` | Instala las dependencias a partir del archivo de bloqueo. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run build` | Genera la aplicación estática en `dist/`. |
| `npm run preview` | Permite revisar localmente la compilación después de ejecutar `npm run build`. |

Para una comprobación manual, crea dos tareas y completa una. El indicador debe mostrar **50 %**. Selecciona **Pending** y verifica que solo se vea una fila y que el progreso siga en **50 %**. Recarga para comprobar la persistencia y revisa que **Weather** muestre las dos ciudades.

## Estructura de la aplicación

```text
to-do-list/
├── README.md
├── docs/
│   └── MEMORIA.md
├── public/                 Recursos estáticos
├── src/
│   ├── main.jsx            Punto de entrada de React
│   ├── App.jsx             Estado, acciones y composición del panel
│   ├── App.module.css      Diseño del dashboard
│   ├── index.css           Estilos globales, tipografías y temas
│   ├── assets/             Fondos del modo claro y oscuro
│   ├── components/         Formulario, lista, filtros, progreso y tiempo
│   └── models/
│       └── task-model.js   Constructor de tareas
├── index.html
├── vite.config.js
├── package-lock.json
└── package.json
```

---

## English

**To-Do List** is a web app for managing personal tasks. Its dashboard brings together the task list, counters, progress, and current weather in Bilbao and Bangkok. It is built with React and Vite. The browser saves your tasks and theme preference.

The [technical report](docs/MEMORIA.md) explains the architecture, localStorage persistence, the Open-Meteo integration, the bootcamp requirements, and future improvements. It is written in Spanish.

### JavaScript project

The app uses JavaScript with ES modules, React function components, and CSS Modules. Vite runs the development server and produces the static build for deployment. The app runs in the browser and gets its weather data from Open-Meteo.

### Where to start

1. Follow the quick-start instructions to open the dashboard.
2. Add a task, mark it as complete, and select the **Completed** filter.
3. Switch themes and reload the page to check that your tasks and theme preference are restored.
4. Read the [technical report](docs/MEMORIA.md) to understand how the application works.

### Requirements

- Node.js 20.19 or later within the 20.x release line, or Node.js 22.12 or later.
- npm to install dependencies and run the project commands.
- A modern browser. The weather widget needs an internet connection to reach Open-Meteo.

### Quick start

From the Git repository root, enter the application folder that contains `package.json`.

```bash
cd to-do-list
npm ci
npm run dev
```

Open the address Vite shows in the terminal, usually `http://localhost:5173`. If your terminal is already in the folder containing `package.json`, start with `npm ci`.

### Using the dashboard

| Action | How to do it |
| --- | --- |
| Add a task | Enter a description and select **Add task** or press **Enter**. **New task** moves focus to the input field. |
| Complete or reopen a task | Select or clear the checkbox in its row. |
| Filter the list | Choose **All**, **Pending**, or **Completed**. |
| Delete one task | Select the trash icon in its row. |
| Delete all completed tasks | Select **Delete completed**. This applies to the entire list, even when a filter is active. |
| Switch themes | Use the sun and moon toggle in the header. |

The summary cards show the total number of tasks, the number pending and completed, and how many were added today according to the device's local date. **Progress** measures completion across the full list and shows 0% when the list is empty.

The dashboard adapts to the screen width. The light and dark themes each have their own **Liquid Glass** background. Headings use Fraunces, and the rest of the interface uses Manrope.

### Weather widget

[Weather.jsx](src/components/Weather.jsx) retrieves current conditions for **Bilbao** and **Bangkok** in a single request to the [Open-Meteo API](https://open-meteo.com/en/docs). It sends both cities' coordinates and requests the air temperature at two meters and the weather code. The widget displays the temperature, its unit, and a description with an icon.

The browser calculates each city's local time using the device clock and the city's time zone. Bilbao uses `Europe/Madrid`, and Bangkok uses `Asia/Bangkok`. If the weather request fails, the widget displays **Weather unavailable** and keeps both clocks visible. The weather request runs when the component mounts, and the clocks update independently.

### State and persistence

[App.jsx](src/App.jsx) keeps the tasks, active filter, and theme in React state. The form passes the description to `App`, which trims whitespace and rejects empty descriptions. Each task has a UUID, a description, a completion flag, and a creation date. The constructor is defined in [task-model.js](src/models/task-model.js).

On page load, React restores the tasks and theme from `localStorage`. React effects save changes under these keys.

| Key | Contents |
| --- | --- |
| `todo-list-tasks` | Task list serialized as JSON. |
| `todo-list-theme` | Selected theme, `light` or `dark`. |

On the first visit, the list is empty and the light theme is active. Storage is specific to the browser profile and site origin. Reloading the same page restores the saved tasks. Clearing the site's data removes the saved list.

### Commands and manual checks

| Command | Purpose |
| --- | --- |
| `npm ci` | Installs dependencies from the lockfile. |
| `npm run dev` | Starts the development server. |
| `npm run lint` | Checks the code with ESLint. |
| `npm run build` | Generates the static app in `dist/`. |
| `npm run preview` | Serves the production build locally after running `npm run build`. |

To check the dashboard manually, create two tasks and complete one. Progress should show **50%**. Select **Pending** and check that one row is visible and progress stays at **50%**. Reload to check persistence, then check that **Weather** shows both cities.

### Application structure

```text
to-do-list/
├── README.md
├── docs/
│   └── MEMORIA.md
├── public/                 Static assets
├── src/
│   ├── main.jsx            React entry point
│   ├── App.jsx             State, actions, and dashboard layout
│   ├── App.module.css      Dashboard styles
│   ├── index.css           Global styles, typography, and themes
│   ├── assets/             Light and dark theme backgrounds
│   ├── components/         Form, list, filters, progress, and weather
│   └── models/
│       └── task-model.js   Task constructor
├── index.html
├── vite.config.js
├── package-lock.json
└── package.json
```
