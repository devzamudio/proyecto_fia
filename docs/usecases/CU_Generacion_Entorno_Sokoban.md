# Caso de Uso: CU_Generacion_Entorno_Sokoban

## 1. Información General
* **Nombre del Caso de Uso:** Generación y Configuración de Entorno (Estilo Sokoban)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda Informada

## 2. Descripción Breve
Este caso de uso describe cómo el usuario interactúa con el sistema para diseñar un nivel tipo *Sokoban*. El usuario puede definir el tamaño de la cuadrícula, colocar al personaje (trabajador), posicionar cajas, establecer las metas (donde deben ir las cajas) y dibujar obstáculos (paredes). Este entorno sirve como base para ejecutar y visualizar algoritmos de búsqueda informada (Greedy Best-First Search y A*), evaluando heurísticas como la distancia Manhattan.

## 3. Precondiciones
* El sistema está en ejecución y el usuario ha seleccionado la sección de "Búsqueda Informada".
* La interfaz de configuración del tablero está cargada y lista para recibir interacciones.

## 4. Postcondiciones
* Se ha guardado en la memoria global (Zustand) un nivel válido de Sokoban.
* El entorno renderizado refleja con exactitud la configuración del usuario (personaje, cajas, metas y paredes).
* El entorno está habilitado para iniciar la ejecución del algoritmo seleccionado.

## 5. Flujo Principal (Configuración Manual)
1. **Acceso a la vista:** El usuario ingresa a la vista de "Búsqueda Informada".
2. **Carga inicial:** El sistema muestra una cuadrícula base con un tamaño por defecto (ej. 8x8) y un personaje en una posición central, sin cajas ni metas.
3. **Ajuste de dimensiones:** El usuario utiliza los controles (inputs numéricos o deslizadores) para configurar el tamaño del entorno (filas y columnas).
4. **Validación de dimensiones:** El sistema asegura que el tamaño ingresado se encuentre entre el mínimo de 5x5 y el máximo de 30x30, actualizando el lienzo inmediatamente.
5. **Colocación de paredes (obstáculos):** El usuario elige la herramienta "Pared" y hace clic o arrastra el cursor sobre la cuadrícula para dibujar los límites y obstáculos estáticos.
6. **Colocación de cajas:** El usuario selecciona la herramienta "Caja" y hace clic en casillas vacías para añadir cajas al escenario.
7. **Colocación de metas:** El usuario selecciona la herramienta "Meta" y hace clic en casillas vacías para indicar los lugares donde deben ubicarse las cajas.
8. **Posicionamiento del personaje:** El usuario selecciona la herramienta "Personaje" y hace clic en una casilla para indicar el punto de inicio del jugador.
9. **Selección de algoritmo:** El usuario selecciona en un menú desplegable el algoritmo a evaluar (Greedy Best-First Search o A*).
10. **Confirmación:** El usuario da por terminada la edición y el sistema valida que el nivel sea jugable (mismas cajas que metas).

## 6. Flujos Alternativos

### 6.1. Generación Aleatoria (Reverse Play)
* **Paso 3 del flujo principal:** El usuario decide no crear el nivel manualmente y presiona el botón "Generar Aleatorio".
* **6.1.1:** El sistema determina dimensiones aleatorias (dentro del rango 5x5 a 30x30).
* **6.1.2:** El sistema utiliza la técnica de **"reverse play"** (jugar hacia atrás). Coloca las cajas en las metas y realiza movimientos inversos válidos (tirar de la caja en lugar de empujarla) para asegurar matemáticamente que el nivel generado tiene solución.
* **6.1.3:** El sistema detiene el reverse play después de un número determinado de pasos (que define la dificultad) y fija la posición de inicio del personaje.
* **6.1.4:** El sistema renderiza el escenario generado y retorna al paso 9 del flujo principal.

### 6.2. Desequilibrio entre cajas y metas
* **Paso 10 del flujo principal:** El usuario intenta iniciar la ejecución del algoritmo pero el número de cajas colocadas en el tablero no es igual al número de metas.
* **6.2.1:** El sistema bloquea la ejecución y muestra una advertencia visual (ej. una alerta de Tailwind): *"Debe haber el mismo número de cajas que de metas"*.
* **6.2.2:** El usuario debe agregar/eliminar cajas o metas para equilibrar el tablero antes de poder continuar.

### 6.3. Superposición de entidades
* **Pasos 5 al 8 del flujo principal:** El usuario intenta colocar una caja encima de una pared, o el personaje encima de una caja.
* **6.3.1:** El sistema permite colocar "Metas" debajo de "Cajas" o "Personajes" (estado válido en Sokoban).
* **6.3.2:** El sistema prohíbe y reemplaza entidades sólidas entre sí (no puede haber una pared y una caja en la misma casilla). El elemento anterior se sobrescribe.

## 7. Reglas de Negocio y Restricciones
* **Restricciones de tamaño:** El ancho y alto del entorno deben estar estrictamente entre 5 y 30 (inclusive).
* **Unicidad del jugador:** Solo puede haber un (1) personaje en el tablero.
* **Validación de estado:** Para que un nivel de Sokoban sea considerado "listo para ejecución", la cantidad de entidades `Caja` debe ser exactamente igual a la cantidad de entidades `Meta` y debe ser mayor que 0.
* **Algoritmos permitidos:** En esta vista solo se permite la selección de Greedy Best-First Search y A*.

## 8. Requisitos de Interfaz (UI/UX)
* **Estilos:** La cuadrícula, botones y menús deben ser construidos utilizando Tailwind CSS, manteniendo coherencia con el diseño general de la aplicación.
* **Representación gráfica:** Las cajas, paredes, metas y el personaje deben tener iconos o colores distintivos y claros (ej. paredes de ladrillo gris, cajas de madera, metas resaltadas en el suelo).
* **Feedback de estado:** Las cajas que ya se encuentren sobre una meta (durante la edición o ejecución) deben cambiar su apariencia visual (ej. brillar o cambiar de color) para indicar que están bien posicionadas.
* **Animaciones:** Se requiere el uso de Framer Motion para transiciones suaves al renderizar nuevos tableros (especialmente en la generación aleatoria).
