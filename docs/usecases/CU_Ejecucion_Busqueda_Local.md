# Caso de Uso: CU_Ejecucion_Busqueda_Local

## 1. Información General
* **Nombre del Caso de Uso:** Ejecución de Algoritmo de Búsqueda Local (Hill Climbing)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda Local

## 2. Descripción Breve
Este caso de uso detalla la interacción del usuario al ejecutar el algoritmo **Hill Climbing** (Ascenso de Colinas) para resolver el problema de las N-Reinas. El sistema anima cómo el algoritmo evalúa los estados vecinos moviendo iterativamente las reinas por el tablero de ajedrez hacia las posiciones que minimizan la "función objetivo" (el número de ataques entre ellas), demostrando visualmente tanto sus fortalezas como su vulnerabilidad a estancarse en óptimos locales.

## 3. Precondiciones
* El sistema se encuentra en la vista de "Búsqueda Local".
* Se ha configurado previamente un tablero válido de tamaño *N x N* con *N* reinas colocadas en un estado inicial específico.

## 4. Postcondiciones
* El algoritmo ha concluido, encontrando un óptimo global (solución al problema, 0 ataques) o atascándose en un óptimo local.
* El tablero refleja la configuración final alcanzada.
* Se muestran estadísticas finales como el número de iteraciones realizadas y el valor final de la función objetivo.

## 5. Flujo Principal (Búsqueda Exitosa - Óptimo Global)
1. **Selección e Inicio:** El usuario se asegura de que "Hill Climbing" está seleccionado y presiona "Iniciar Ejecución".
2. **Cálculo Inicial:** El sistema calcula y muestra en pantalla la Función Objetivo inicial (ej. "Ataques actuales: 5").
3. **Evaluación de Vecinos:** El algoritmo explora implícitamente los estados vecinos (mover una reina a otra fila en su misma columna). El sistema puede resaltar sutilmente la columna que está siendo evaluada en ese instante.
4. **Transición de Estado:** El sistema anima el movimiento de la reina seleccionada hacia la casilla que reduce más drásticamente el número de ataques.
5. **Actualización Visual:** El contador de la Función Objetivo se actualiza para reflejar el nuevo estado (ej. "Ataques actuales: 3"). Un panel lateral explica: *"Mejora encontrada. Moviendo reina de (0,2) a (0,5)"*.
6. **Iteración:** Los pasos 3, 4 y 5 se repiten hasta que el número de ataques llegue a 0.
7. **Resolución Exitosa:** El sistema detiene la ejecución, muestra un mensaje de "Óptimo Global Encontrado (Solución)" y permite reiniciar el tablero.

## 6. Flujos Alternativos

### 6.1. Estancamiento en Óptimo Local
* **Paso 6 del flujo principal:** El algoritmo llega a un estado donde la Función Objetivo es mayor a 0 (ej. 1 ataque cruzado restante), pero **ningún estado vecino mejora** ese número (todos los movimientos posibles mantienen 1 ataque o lo empeoran).
* **6.1.1:** El algoritmo dictamina que no puede seguir "ascendiendo" (o en este caso, descendiendo en costos).
* **6.1.2:** El sistema detiene la ejecución y muestra una alerta formativa destacada: *"Atrapado en un Óptimo Local. El algoritmo no puede encontrar una solución mejor desde este camino"*.
* **6.1.3:** El panel explicativo detalla por qué Hill Climbing falla en estos escenarios, invitando al usuario a cambiar la configuración inicial o probar generar el tablero aleatoriamente.

### 6.2. Control de Velocidad y Paso a Paso
* Durante cualquier iteración, el usuario utiliza la barra de controles para pausar la animación.
* El usuario presiona el botón de "Avanzar paso a paso" para ver individualmente cómo se evalúa la siguiente mejor reina a mover.
* El usuario puede retroceder la simulación para volver al estado anterior y observar la diferencia en los ataques.

## 7. Reglas de Negocio y Restricciones
* **Función Heurística Estricta:** La métrica de evaluación del estado siempre será la cantidad de pares de reinas que se amenazan mutuamente (ya sea por fila, columna o diagonal).
* **Vecindario Restringido:** Para estandarizar el problema, un "estado vecino" se define únicamente como mover *una sola reina* a otra casilla libre dentro de *su misma columna*.
* **Criterio de Parada:** El algoritmo debe detenerse inmediatamente si llega a 0 ataques o si ninguno de los vecinos tiene un valor de heurística estrictamente menor al estado actual.

## 8. Requisitos de Interfaz (UI/UX)
* **Animaciones de Transición:** Mover una reina de una casilla a otra debe realizarse mediante interpolación (Framer Motion) para que el salto sea fácil de procesar para el usuario.
* **Trazado de Ataques (Opcional visual):** Cuando se está evaluando un tablero, las diagonales o filas en conflicto podrían iluminarse en color rojo suave con Tailwind CSS para justificar el número actual de la función objetivo.
* **Panel Didáctico:** Dado que el Óptimo Local es un concepto central de esta unidad en el curso de Inteligencia Artificial, el cuadro de alerta que se muestre cuando el algoritmo falle debe ser muy claro y explicativo.
