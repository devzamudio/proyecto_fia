# Caso de Uso: CU_Generacion_Tablero_N_Reinas

## 1. Información General
* **Nombre del Caso de Uso:** Generación y Configuración de Tablero de Ajedrez (Problema de las N-Reinas)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda Local

## 2. Descripción Breve
Este caso de uso describe la interacción del usuario para configurar el estado inicial del clásico problema de las N-Reinas. El usuario puede definir el tamaño del tablero de ajedrez (que dicta el número *N* de reinas a colocar) y establecer una posición inicial (o configuración inicial de reinas) sobre la cual el algoritmo de búsqueda local (Hill Climbing) intentará encontrar una solución libre de amenazas.

## 3. Precondiciones
* El sistema está en ejecución y el usuario ha seleccionado la sección de "Búsqueda Local".
* La interfaz de configuración (tablero de ajedrez y controles numéricos) está cargada y visible.

## 4. Postcondiciones
* Se ha guardado en el estado de la aplicación (Zustand) un tablero de tamaño *N x N* con una configuración de reinas válida para iniciar la ejecución.
* El tablero renderizado en pantalla refleja fielmente el tamaño y las posiciones iniciales definidas por el usuario.
* El sistema está listo para iniciar la ejecución del algoritmo Hill Climbing.

## 5. Flujo Principal (Configuración Manual)
1. **Acceso a la vista:** El usuario entra a la pestaña de "Búsqueda Local".
2. **Carga inicial:** El sistema renderiza un tablero de ajedrez estándar por defecto (tamaño 8x8) y coloca una reina en una posición inicial o genera una configuración inicial pseudoaleatoria (ej. una reina por columna).
3. **Ajuste del valor de N:** El usuario interactúa con un selector para definir el tamaño del tablero (filas y columnas, ya que debe ser cuadrado).
4. **Validación de dimensiones:** El sistema valida que el valor ingresado esté dentro del rango permitido (Mínimo 5x5, Máximo 20x20). Al confirmar el tamaño, el tablero se redibuja inmediatamente manteniendo el patrón de colores del ajedrez.
5. **Modificación de la posición inicial:** El usuario puede arrastrar y soltar las reinas en diferentes casillas del tablero para alterar el estado inicial desde el cual el algoritmo empezará a trabajar.
6. **Selección de algoritmo:** El usuario verifica en el panel de control que el algoritmo seleccionado es "Hill Climbing".
7. **Confirmación visual:** El sistema calcula inmediatamente el número de "ataques" (conflictos) en la configuración inicial y lo muestra al usuario como retroalimentación de la función heurística (función objetivo).

## 6. Flujos Alternativos

### 6.1. Generación de Tablero y Estado Inicial Aleatorio
* **Paso 3 del flujo principal:** El usuario presiona el botón "Generar Aleatorio".
* **6.1.1:** El sistema selecciona automáticamente un valor para *N* (entre 5 y 20).
* **6.1.2:** El sistema distribuye aleatoriamente *N* reinas en el tablero (generalmente asegurando que haya exactamente una reina por columna para cumplir con las precondiciones estándar del Hill Climbing para este problema).
* **6.1.3:** El sistema renderiza el nuevo tamaño del tablero y las posiciones generadas.
* **6.1.4:** El sistema calcula la heurística (número de amenazas cruzadas) de este nuevo estado. El caso de uso retorna al flujo principal.

### 6.2. Violación del límite del tablero
* **Paso 4 del flujo principal:** El usuario intenta forzar por teclado un valor de *N* menor a 5 o mayor a 20.
* **6.2.1:** El sistema rechaza el valor ingresado.
* **6.2.2:** El input revierte automáticamente al valor límite más cercano (5 si ingresó un valor menor, 20 si ingresó un valor mayor) y el tablero se ajusta a esa dimensión.

## 7. Reglas de Negocio y Restricciones
* **Restricciones de forma y tamaño:** El tablero siempre debe ser cuadrado (*N x N*). El tamaño mínimo es 5x5 y el máximo es 20x20.
* **Restricción de entidades:** Siempre debe haber exactamente *N* reinas en el tablero en cualquier momento previo a la ejecución.
* **Algoritmos permitidos:** En la vista de búsqueda local, la única opción disponible de algoritmo a ejecutar debe ser Hill Climbing.

## 8. Requisitos de Interfaz (UI/UX)
* **Diseño del tablero:** El tablero debe alternar colores claros y oscuros emulando un tablero de ajedrez clásico, maquetado con Tailwind CSS.
* **Representación de las piezas:** Las reinas deben representarse mediante iconos SVG claros o emojis (♕).
* **Retroalimentación visual de conflictos (Opcional pero recomendado):** Durante la configuración inicial, si dos reinas se amenazan mutuamente, la línea de visión entre ellas puede resaltarse temporalmente (por ejemplo, al pasar el ratón) o mostrar un contador global de conflictos ("Función objetivo: X ataques").
* **Rendimiento y transiciones:** El redibujado del tablero al cambiar *N* debe ser instantáneo y gestionado eficientemente para no degradar el rendimiento al llegar al límite de 20x20.
