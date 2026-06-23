# Caso de Uso: CU_Ejecucion_Busqueda_Adversaria

## 1. Información General
* **Nombre del Caso de Uso:** Ejecución de Algoritmos de Búsqueda Adversaria (Tres en Raya)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda Adversaria

## 2. Descripción Breve
Este caso de uso describe la interacción del usuario al jugar una partida de *Tres en Raya* contra un agente inteligente. El usuario puede elegir entre dos algoritmos adversarios: **Minimax** o **Alpha-Beta Pruning**. Mientras el usuario realiza sus movimientos en el tablero físico de 3x3, el sistema simula y expone en tiempo real cómo la Inteligencia Artificial toma sus decisiones, generando y recorriendo el árbol de estados para encontrar el movimiento óptimo.

## 3. Precondiciones
* El usuario se encuentra en la vista de "Búsqueda Adversaria".
* El sistema muestra un tablero de Tres en Raya de 3x3 vacío y un panel de control con selectores de algoritmo.

## 4. Postcondiciones
* La partida finaliza en uno de los tres estados terminales: Victoria del Usuario, Victoria de la IA, o Empate.
* El sistema presenta estadísticas de la búsqueda realizada por el algoritmo en su último turno (ej. nodos expandidos, ramas podadas).

## 5. Flujo Principal (Partida interactiva)
1. **Selección del Algoritmo:** El usuario selecciona en el panel de control contra qué algoritmo desea enfrentarse (Minimax puro o Alpha-Beta Pruning).
2. **Selección de bando (Opcional):** El usuario elige si quiere jugar con las "X" (primer turno) o con los "O" (segundo turno).
3. **Inicio de Partida:** El usuario pulsa "Iniciar Partida".
4. **Movimiento del Jugador:** El usuario hace clic en una casilla vacía del tablero de 3x3. El sistema dibuja su símbolo (ej. "X").
5. **Cálculo de la IA:** El sistema bloquea temporalmente el tablero e inicia el turno del algoritmo adversario.
6. **Visualización de la Búsqueda:** El sistema divide la pantalla o muestra un panel lateral donde se anima la generación del "Árbol de Juego" de las jugadas posibles:
   * Evalúa las posiciones maximizando su beneficio y minimizando el del jugador.
   * Si usa **Alpha-Beta**, se resalta visualmente cómo se descartan ramas enteras de posibilidades al encontrar un camino subóptimo, evitando calcular nodos innecesarios.
7. **Movimiento de la IA:** Tras la evaluación, el sistema dibuja el símbolo de la IA (ej. "O") en la casilla óptima.
8. **Evaluación de Estado Terminal:** El sistema comprueba si hay un ganador o empate.
9. **Ciclo:** Si el juego no ha terminado, se repiten los pasos 4 a 8.
10. **Fin del Juego:** Al haber tres símbolos en línea o llenar el tablero, el sistema muestra un mensaje de fin de juego resaltando el resultado, y permite reiniciar la partida.

## 6. Flujos Alternativos

### 6.1. Simulación IA vs IA
* **Paso 1 y 2 del flujo principal:** En lugar de jugar contra el sistema, el usuario configura la partida para que el algoritmo Minimax juegue contra Alpha-Beta Pruning.
* **6.1.1:** El usuario inicia la simulación.
* **6.1.2:** El sistema anima los movimientos de ambos algoritmos turno a turno, expandiendo sus respectivos árboles de decisión y mostrando los tiempos de cálculo o nodos expandidos por cada uno en un panel de métricas comparativas.
* **6.1.3:** La partida invariablemente terminará en empate (al ser ambos algoritmos perfectos para este juego).

### 6.2. Pausa y Retroceso del Análisis (Time Travel)
* **Paso 6 del flujo principal:** Durante el turno de la IA (o justo después), el usuario utiliza los controles de "Pausar", "Retroceder" o "Avanzar paso a paso".
* **6.2.1:** El sistema congela la expansión del árbol de búsqueda en el estado actual.
* **6.2.2:** El usuario puede inspeccionar lentamente qué valores (`alpha` y `beta`) se están pasando a los nodos hijos y cómo se devuelven las utilidades (`+1`, `0`, `-1`) hacia la raíz.
* **6.2.3:** Al reanudar, el algoritmo continúa su ejecución.

## 7. Reglas de Negocio y Restricciones
* **Algoritmos Estrictos:** Minimax evalúa todo el subárbol, mientras que Alpha-Beta debe demostrar una reducción de nodos explorados respetando la lógica de poda (mismos resultados, menor costo computacional).
* **Función de Utilidad:** Los estados terminales deben evaluarse siempre con valores fijos: +1 (Gana IA), -1 (Gana Jugador), 0 (Empate).
* **Naturaleza del Tablero:** El tamaño del tablero está estrictamente limitado a 3x3 en este módulo para garantizar que la expansión del árbol no desborde la memoria ni la pantalla.

## 8. Requisitos de Interfaz (UI/UX)
* **Diseño:** El tablero de Tres en Raya debe ser grande, claro y maquetado con Tailwind CSS. Los símbolos (X y O) pueden tener animaciones suaves al aparecer mediante Framer Motion.
* **Integración del Árbol:** En una pantalla ancha, el árbol de búsqueda de Minimax/Alpha-Beta debe verse a la par que el tablero. Si es Alpha-Beta, las ramas cortadas deben ponerse en gris translúcido o tener un ícono de "tijeras/corte".
* **Explicación Teórica:** Debe haber un panel o sección informativa permanente que explique la lógica de la capa "Max" (maximizar a la IA) y la capa "Min" (minimizar al oponente).
