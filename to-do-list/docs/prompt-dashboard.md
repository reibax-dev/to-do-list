# Prompt para rediseñar to-do-list

Actúa como especialista en React, CSS y accesibilidad. Trabaja en la aplicación de tareas de React y Vite que contiene `src/App.jsx`. Revisa primero sus componentes, estilos, JSDoc y claves de almacenamiento. Implementa el rediseño directamente en esa aplicación y conserva el comportamiento actual y los textos en inglés.

## Dirección visual

Inspírate en [Glassy Dashboard V2 — Modern & Minimal](https://www.instagram.com/reel/De6yRJZTglH/) para crear una composición original. Usa una fotografía local optimizada de un arrecife submarino con peces tropicales, dos tiburones, una tortuga y corales de colores. Deja visibles los animales alrededor del panel y adapta el encuadre a las pantallas verticales. Superpón una cabecera en forma de cápsula, una barra lateral estrecha de filtros y un gran panel de vidrio esmerilado con desenfoque, bordes finos, sombras suaves, tipografía de sistema y controles en carbón y marfil y acentos sutiles en verde salvia, miel y lavanda. Asegura un contraste suficiente en ambos temas y un fondo sólido de reserva cuando el navegador no admita `backdrop-filter`.

- En la cabecera, coloca la marca Taskflow, la fecha local y un único botón accesible con un sol para el modo claro y una media luna para el oscuro. Destaca el modo activo.
- En el panel principal, agrupa el formulario, los filtros All, Pending y Completed y las tareas. Distingue las completadas y muestra una ilustración y un mensaje específico cuando el filtro no tenga resultados.
- En la fila superior muestra cuatro tarjetas con el total, las pendientes, las completadas y las tareas creadas hoy según la fecha local. Debajo coloca la lista a la izquierda y el indicador circular del porcentaje completado a la derecha. Calcula el progreso sobre la lista completa y muestra 0 % si está vacía. Desactiva Delete completed cuando no haya tareas completadas.
- En MacBook usa dos columnas. En iPad adapta la distribución al espacio disponible en ambas orientaciones. En iPhone coloca las tarjetas en una cuadrícula de dos columnas, convierte la barra lateral en filtros horizontales con texto, apila los paneles y conserva controles táctiles de al menos 4.4rem, texto legible y descripciones largas sin desbordamientos.

## Implementación

Usa CSS Modules junto a cada componente. Reserva `src/index.css` para el reset, las variables y los estilos base. Utiliza rem para las longitudes y los puntos de ruptura, con grid y flex para las proporciones fluidas. Incluye estas reglas globales.

```css
html {
  box-sizing: border-box;
  font-size: 62.5%; /* 1 rem = 10px */
}

*, *:before, *:after {
  box-sizing: inherit;
}
```

Define las variables en `:root` y sobrescríbelas en `:root[data-theme='dark']`. Lee `todo-list-theme` antes de montar React para evitar el destello inicial. Mantén el estado con `useState` y sincronízalo con el elemento raíz y el almacenamiento mediante `useEffect`. Conserva `todo-list-tasks` y el formato de las tareas existentes.

Usa los estados nativos, `:checked`, `:disabled`, `:focus-visible` y `aria-pressed` para aplicar estilos. Si hay clases condicionales complejas, usa una utilidad como clsx. Evita estilos en línea, dependencias innecesarias y datos de demostración en producción. Mantén el JSDoc al día.

## Comprobación y entrega

Ejecuta lint y la compilación. Prueba los dos temas, el teclado, las listas vacías, las descripciones largas y la persistencia tras recargar en tamaños de iPhone, iPad y MacBook. Comprueba que se pueden crear, completar, desmarcar, filtrar y eliminar tareas, incluidas las completadas ocultas por el filtro Pending. Resume los archivos modificados, las pruebas realizadas y cualquier limitación.
