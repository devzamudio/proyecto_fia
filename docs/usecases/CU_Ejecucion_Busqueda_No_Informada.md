# Caso de Uso: CU_Ejecucion_Busqueda_No_Informada

## 1. Información General
* **Nombre del Caso de Uso:** Ejecución de Algoritmos de Búsqueda No Informada (BFS y DFS)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda No Informada

## 2. Descripción Breve
Este caso de uso documenta el proceso mediante el cual el usuario ejecuta y visualiza los algoritmos de Búsqueda No Informada (**Búsqueda en Anchura - BFS** y **Búsqueda en Profundidad - DFS**) sobre un laberinto tipo *Frozen Lake*. El sistema anima la expansión de nodos, mostrando claramente la diferencia de comportamiento entre las estructuras de datos subyacentes de cada algoritmo (Cola LIFO para DFS vs. Cola FIFO para BFS) en su intento por encontrar el cofre del tesoro.

## 3. Precondiciones
* El sistema se encuentra en la vista de "Búsqueda No Informada".
* Existe un laberinto válido generado y renderizado, con exactamente un punto de inicio (Personaje) y un punto final (Cofre).

## 4. Postcondiciones
* El algoritmo seleccionado finaliza su ejecución, ya sea hallando un camino hacia el cofre o confirmando que es inalcanzable.
* Si se encontró la meta, el sistema dibuja visualmente la ruta completa desde el inicio hasta el fin.
* Se despliegan en pantalla las estadísticas de la ejecución (nodos expandidos, profundidad alcanzada, longitud de la ruta).

## 5. Flujo Principal (Ejecución Exitosa)
1. **Selección del algoritmo:** El usuario elige BFS o DFS desde el selector de algoritmos en el panel de control.
2. **Inicio de ejecución:** El usuario presiona el botón "Iniciar".
3. **Simulación de Expansión:** El sistema bloquea temporalmente la edición del laberinto e inicia la simulación paso a paso.
4. **Codificación visual de estados:** Mientras el algoritmo avanza, las casillas cambian dinámicamente de color:
   * **Frontera:** Las celdas recién descubiertas (añadidas a la pila/cola) se colorean de forma distintiva (ej. borde amarillo o fondo claro).
   * **Exploradas:** Las celdas ya procesadas y cerradas toman un color oscuro o sólido.
5. **Panel Didáctico:** Paralelamente, un panel lateral explica el funcionamiento del algoritmo seleccionado y muestra visualmente el estado actual de la estructura de datos que rige la expansión (Cola FIFO o Pila LIFO).
6. **Llegada a la meta:** El algoritmo procesa la celda donde se encuentra el cofre.
7. **Resolución y Retroceso (Backtracking):** El sistema detiene la búsqueda y reconstruye el camino desde la meta hasta el inicio, resaltando la ruta ganadora con un color vibrante (ej. una línea verde brillante que atraviesa las celdas).
8. **Resumen:** Se muestra el tiempo empleado, el total de celdas visitadas y se habilita la opción de limpiar o reiniciar la ejecución.

## 6. Flujos Alternativos

### 6.1. Controles de Reproducción y Visualización
* **Durante el paso 3 o 4 del flujo principal:** El usuario puede intervenir en la simulación utilizando los controles de reproducción ("Pausar", "Reanudar", "Avanzar", "Retroceder").
* **6.1.1:** Al retroceder, el sistema elimina las casillas de la frontera actual y las devuelve a su estado no visitado, restaurando el estado de la Pila/Cola a su paso anterior.
* **6.1.2:** El usuario puede ajustar la velocidad de propagación mediante un *slider* para hacer la animación más rápida o más lenta.

### 6.2. Meta inalcanzable (Laberinto sin solución)
* **Paso 6 del flujo principal:** Debido a la colocación de obstáculos (charcos) que forman un muro cerrado, el algoritmo no puede alcanzar físicamente el cofre.
* **6.2.1:** El algoritmo continúa expandiendo celdas hasta que la estructura de datos (Frontera) queda completamente vacía.
* **6.2.2:** El sistema detiene la ejecución, pinta todas las casillas exploradas y despliega una alerta: *"No se encontró ningún camino válido hacia la meta. El cofre es inalcanzable desde el punto de inicio"*.

## 7. Reglas de Negocio y Restricciones
* **Diferenciación de Algoritmos:** Es obligatorio que la ejecución demuestre visualmente la diferencia del comportamiento teórico: BFS debe expandirse en forma de "anillos" concéntricos o radiales; DFS debe expandirse como un rayo lineal que explora un camino hasta topar con un obstáculo antes de retroceder.
* **Bloqueo del Tablero:** Está estrictamente prohibido que el usuario pueda añadir, borrar o mover muros, el personaje o la meta mientras la simulación está en los estados "Reproduciendo" o "Pausado".

## 8. Requisitos de Interfaz (UI/UX)
* **Controles Integrados:** Integración de botones interactivos de reproducción (Play/Pause) con Tailwind CSS.
* **Colores Semánticos:** Establecer una paleta de colores clara para las celdas en el CSS: Transparente (No visitado), Azul Claro/Borde (Frontera), Azul Oscuro (Visitado), Verde (Ruta final), Negro/Textura (Obstáculos).
* **Animación de Propagación:** El cambio de estado de una casilla de "Frontera" a "Visitada" debe tener una micro-animación fluida de opacidad o escala configurada con Framer Motion para evitar una transición excesivamente rígida, favoreciendo la experiencia inmersiva.
