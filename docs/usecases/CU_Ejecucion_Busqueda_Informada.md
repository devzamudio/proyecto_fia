# Caso de Uso: CU_Ejecucion_Busqueda_Informada

## 1. Información General
* **Nombre del Caso de Uso:** Ejecución de Algoritmos de Búsqueda Informada (A* y Greedy)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda Informada

## 2. Descripción Breve
Este caso de uso describe cómo el usuario ejecuta e interactúa con algoritmos de búsqueda informada o heurística (**Greedy Best-First Search** y **A***) aplicados a un entorno del tipo Sokoban. Durante la ejecución, el sistema visualiza paso a paso cómo el algoritmo evalúa los estados utilizando una función heurística (como la Distancia de Manhattan) para mover eficientemente al personaje y empujar las cajas hacia sus respectivas metas.

## 3. Precondiciones
* El sistema se encuentra en la vista de "Búsqueda Informada".
* Se ha generado previamente un entorno de Sokoban válido (misma cantidad de cajas que de metas, dimensiones entre 5x5 y 30x30).

## 4. Postcondiciones
* El algoritmo ha finalizado su ejecución (ya sea encontrando la solución o agotando el espacio de estados sin éxito).
* El sistema muestra en pantalla la ruta óptima encontrada o un mensaje de error si el problema es irresoluble.
* Se despliegan métricas de rendimiento (nodos expandidos, costo de la ruta).

## 5. Flujo Principal (Ejecución y Visualización)
1. **Selección del algoritmo:** El usuario selecciona en el panel de control el algoritmo que desea visualizar (Greedy o A*).
2. **Inicio de ejecución:** El usuario presiona el botón "Iniciar Ejecución".
3. **Animación de expansión:** El sistema comienza a simular el comportamiento del algoritmo, animando los movimientos del personaje en el tablero de Sokoban paso a paso.
4. **Retroalimentación visual Heurística:** A medida que el personaje mueve las cajas, el sistema superpone visualmente los valores de la heurística ($h(n)$) sobre las celdas o cajas, indicando qué tan "prometedor" considera el algoritmo ese estado actual.
   * Si se usa **A***, se muestra opcionalmente la descomposición del costo: $f(n) = g(n) + h(n)$.
5. **Panel Teórico:** Simultáneamente, un panel informativo explica qué acción está tomando el algoritmo en ese instante (ej. "Evaluando nodo con $f(n) = 14$").
6. **Alcanzar la meta:** El personaje empuja la última caja a la meta restante.
7. **Resolución:** El sistema detiene la simulación, resalta la solución final alcanzada y muestra las estadísticas totales (tiempo computacional, nodos explorados y costo real del camino).

## 6. Flujos Alternativos

### 6.1. Control del tiempo (Pausar, Reanudar, Retroceder)
* **Paso 3 del flujo principal:** Mientras el algoritmo se está ejecutando y animando.
* **6.1.1:** El usuario presiona "Pausar". La animación se detiene instantáneamente en el estado actual.
* **6.1.2:** El usuario presiona el botón "Retroceder un paso". El sistema invierte el último movimiento de la caja/personaje y actualiza el grafo y los paneles teóricos al estado anterior.
* **6.1.3:** El usuario presiona "Reanudar" para que el algoritmo continúe ejecutándose de forma automática desde ese punto.

### 6.2. Tablero sin solución (Unsolvable state)
* **Paso 3 del flujo principal:** El algoritmo comienza a explorar pero el nivel de Sokoban generado es matemáticamente imposible de resolver (ej. cajas atascadas en esquinas desde el inicio).
* **6.2.1:** El algoritmo agota todo el espacio de estados posibles (o alcanza un límite predefinido de nodos para evitar desbordar la memoria).
* **6.2.2:** El sistema detiene la ejecución y muestra una alerta: *"No se ha encontrado ninguna solución. El tablero parece estar bloqueado o no es resolvible"*.

## 7. Reglas de Negocio y Restricciones
* **Heurística Fija:** Para estandarizar la enseñanza, la heurística utilizada por defecto debe ser la suma de la Distancia de Manhattan desde cada caja a su meta más cercana.
* **Consistencia de Costos:** Para A*, el costo del camino $g(n)$ debe incrementar en 1 por cada acción de movimiento del personaje (empujar una caja o simplemente caminar).
* **Bloqueo de Edición:** Mientras un algoritmo se encuentre en estado "Ejecutando" o "Pausado", la barra de herramientas para añadir paredes, cajas o alterar el tamaño del tablero debe estar deshabilitada para evitar corromper la simulación.

## 8. Requisitos de Interfaz (UI/UX)
* **Controles de Reproducción:** La interfaz debe presentar controles estilo reproductor multimedia (Play, Pause, Step Forward, Step Backward, Stop) diseñados con Tailwind CSS.
* **Velocidad de Animación:** Debe existir un deslizador (slider) para controlar la velocidad de la animación en tiempo real, permitiendo ir desde una ejecución lenta y didáctica hasta una casi instantánea.
* **Transiciones Visuales:** El movimiento del personaje y las cajas debe estar animado suavemente con Framer Motion (traslaciones CSS, no saltos de fotograma bruscos) para facilitar el seguimiento visual del usuario.
