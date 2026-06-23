# Caso de Uso: CU_Visualizacion_Grafos_Arboles

## 1. Información General
* **Nombre del Caso de Uso:** Visualización de Estructuras de Datos (Grafos y Árboles) de los Algoritmos
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Transversal (Aplica a Búsqueda No Informada, Informada, Local y Adversaria)

## 2. Descripción Breve
Este caso de uso detalla cómo el usuario interactúa con el sistema para cambiar la perspectiva visual principal desde el entorno físico o simulado (el laberinto, el mapa de Sokoban, el tablero de ajedrez o de tres en raya) hacia una representación abstracta y puramente matemática: el **Grafo de Estados** o el **Árbol de Juego**. Esta vista es esencial para que el usuario entienda cómo los algoritmos (BFS, DFS, A*, Hill Climbing, Minimax, etc.) "ven" el problema a nivel de estructuras de datos (nodos y aristas) y cómo expanden sus fronteras o podan sus ramas.

## 3. Precondiciones
* El usuario ha configurado o generado un entorno válido en cualquiera de las cuatro secciones principales de la aplicación.
* Existe una ejecución de un algoritmo en pausa, en curso o terminada. (También puede visualizarse el grafo base antes de ejecutar).

## 4. Postcondiciones
* El sistema renderiza dinámicamente un diagrama de red (grafo o árbol) en pantalla.
* El estado lógico de la ejecución del algoritmo no se altera por cambiar de vista; ambas representaciones se mantienen rigurosamente sincronizadas.

## 5. Flujo Principal (Alternancia y Exploración de Vista)
1. **Acción del usuario:** Mientras observa la vista de entorno (tablero/laberinto), el usuario hace clic en un toggle o pestaña denominada "Vista Grafo/Árbol".
2. **Transición visual:** El sistema oculta la representación gráfica del entorno y dibuja en su lugar un lienzo interactivo donde los estados posibles se representan como nodos y las transiciones válidas como aristas (líneas que los conectan).
3. **Sincronización en tiempo real:** Si hay un algoritmo ejecutándose paso a paso (o si el usuario usa los controles de reproducir/avanzar/retroceder), el sistema actualiza de inmediato el color y estado visual de los nodos en el grafo para reflejar qué nodos están:
   * **No visitados**
   * **En la Frontera** (pendientes por expandir)
   * **Visitados / Cerrados**
   * **Ruta óptima / Meta encontrada**
4. **Interacción:** El usuario puede hacer zoom (acercar/alejar) o hacer "pan" (arrastrar el lienzo) para explorar grafos extensos.
5. **Retorno:** El usuario vuelve a pulsar el botón "Vista Entorno" y el sistema retorna a la visualización principal en el punto exacto de la simulación.

## 6. Flujos Específicos por Módulo

Debido a que cada algoritmo enfrenta un tipo distinto de problema, el grafo dibujado cambia de naturaleza según el módulo activo:

### 6.1. Grafo en Búsqueda No Informada (Laberinto)
* El sistema dibuja un grafo de tipo cuadrícula (grid graph) donde cada nodo representa una celda transitable del laberinto.
* Las aristas conectan nodos adyacentes ortogonalmente (arriba, abajo, izquierda, derecha).
* Durante BFS o DFS, la expansión del grafo es idéntica a la expansión física sobre el tablero.

### 6.2. Grafo en Búsqueda Informada (Sokoban)
* El grafo no representa casillas, representa **Estados Globales del Juego**.
* Cada nodo contiene información compuesta: "Posición del personaje + Posición de la Caja 1 + Posición de la Caja 2".
* Las aristas son las acciones legales posibles (Empujar arriba, caminar izquierda, etc.).
* El sistema permite hacer *hover* (pasar el ratón por encima) de un nodo para mostrar una pequeña imagen o *tooltip* de cómo se ve el mapa en ese estado específico.

### 6.3. Grafo en Búsqueda Local (N-Reinas)
* El sistema muestra un nodo central representando el estado actual del tablero.
* Las aristas conectan hacia nodos "vecinos" que representan tableros donde se ha movido una sola reina.
* Durante Hill Climbing, los nodos vecinos muestran visualmente su valor de la "función objetivo" (número de ataques). El algoritmo siempre transita por la arista que lleve al nodo con menor valor numérico.

### 6.4. Árbol en Búsqueda Adversaria (Tres en Raya)
* El sistema dibuja estrictamente un **Árbol de Juego** (diagrama jerárquico de arriba hacia abajo o de izquierda a derecha).
* Los niveles del árbol se alternan visualmente indicando el turno del jugador (Nivel Max, Nivel Min).
* Durante Minimax, el árbol se expande por completo hasta las hojas (finales del juego).
* Durante **Alpha-Beta Pruning**, el sistema dibuja las ramas podadas con un color opaco (ej. gris claro) o con un ícono de tijeras, explicando visualmente que el algoritmo ignoró esos nodos.

## 7. Reglas de Negocio y Restricciones
* **Consistencia de Estado:** El grafo no puede divergir de lo que está sucediendo en el tablero. Cualquier retroceso (`step back`) en el control de ejecución debe deshacer los cambios visuales en el grafo instantáneamente.
* **Manejo de Rendimiento:** En algoritmos como A* en un nivel complejo de Sokoban, el espacio de estados puede ser enorme (miles de nodos). El sistema debe limitar la renderización en pantalla únicamente a los nodos expandidos hasta ese momento o a un rango visible en el lienzo interactivo para no congelar la aplicación.

## 8. Requisitos de Interfaz (UI/UX)
* **Librerías de Visualización:** Se recomienda el uso de librerías de renderizado de grafos compatibles con React (ej. React Flow o vis-network) para manejar la física y el arrastre de los nodos de manera fluida y con alto rendimiento.
* **Leyendas y Colores:** Debe existir una pequeña leyenda flotante construida con Tailwind CSS que explique qué significa cada color de los nodos (Frontera, Explorados, etc.) utilizando la misma paleta cromática de la aplicación.
* **Animaciones:** Se usarán transiciones de Framer Motion al momento de que un nuevo nodo es "descubierto" o añadido al árbol de expansión para darle dinamismo a la representación abstracta.
