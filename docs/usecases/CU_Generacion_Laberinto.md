# Caso de Uso: CU_Generacion_Laberinto

## 1. Información General
* **Nombre del Caso de Uso:** Generación y Configuración de Laberinto (Estilo Frozen Lake)
* **Actor Principal:** Usuario (Estudiante / Profesor)
* **Módulo:** Búsqueda No Informada

## 2. Descripción Breve
Este caso de uso describe los pasos que realiza el usuario para configurar las propiedades de un laberinto cuadriculado inspirado en *Frozen Lake* de OpenAI Gym. El usuario puede establecer las dimensiones del laberinto, colocar el personaje (posición inicial), el cofre del tesoro (posición final) y añadir charcos (obstáculos). El laberinto generado será utilizado posteriormente para ejecutar algoritmos de búsqueda no informada (BFS y DFS).

## 3. Precondiciones
* El sistema está en ejecución y el usuario ha navegado a la vista de "Búsqueda No Informada".
* El sistema ha cargado la interfaz de usuario con los componentes de configuración (formularios, selectores y lienzo del laberinto).

## 4. Postcondiciones
* Un laberinto válido ha sido generado en la memoria del sistema y renderizado en pantalla.
* Las posiciones de inicio, fin y los obstáculos están guardados en el estado de la aplicación (Zustand).
* El entorno está listo para que el usuario proceda con la ejecución de los algoritmos BFS o DFS.

## 5. Flujo Principal (Configuración Manual)
1. **Acceso a la vista:** El usuario accede a la pestaña/sección de "Búsqueda No Informada".
2. **Carga inicial:** El sistema renderiza un laberinto con un tamaño por defecto (ej. 10x10) y posiciones de inicio y fin predeterminadas, sin obstáculos.
3. **Ajuste de dimensiones:** El usuario interactúa con los controles para cambiar el número de filas y columnas del laberinto.
4. **Validación de dimensiones:** El sistema valida que el tamaño elegido esté dentro de los límites permitidos (Mínimo 5x5, Máximo 30x30) y redibuja la cuadrícula.
5. **Posicionamiento del inicio:** El usuario selecciona la herramienta "Personaje" y hace clic en una celda vacía para reasignar la posición inicial.
6. **Posicionamiento de la meta:** El usuario selecciona la herramienta "Cofre" y hace clic en una celda vacía para reasignar la posición final.
7. **Colocación de obstáculos:** El usuario selecciona la herramienta "Charcos" (obstáculos) y hace clic o arrastra sobre las celdas vacías para convertirlas en obstáculos intransitables.
8. **Selección de algoritmo:** El usuario selecciona el algoritmo que desea utilizar desde un menú desplegable (BFS o DFS) como preparación para la ejecución.
9. **Confirmación visual:** El sistema mantiene actualizado el laberinto visualmente con cada cambio en tiempo real, reflejando el estado actual.

## 6. Flujos Alternativos

### 6.1. Generación Aleatoria (Ruido de Perlin)
* **Paso 3 del flujo principal:** En lugar de configurar manualmente las casillas, el usuario hace clic en el botón "Generar Aleatorio".
* **6.1.1:** El usuario puede ajustar un deslizador o selector que defina la "Densidad de Obstáculos" (baja, media, alta).
* **6.1.2:** El sistema utiliza un algoritmo basado en ruido de Perlin (Simplex Noise) para generar una distribución orgánica de obstáculos ("charcos") en el mapa, respetando la densidad especificada.
* **6.1.3:** El sistema selecciona una posición de inicio y una posición final al azar que sean transitables.
* **6.1.4:** El sistema renderiza el nuevo tablero resultante. El caso de uso retorna al flujo principal en el paso 8.

### 6.2. Superposición de elementos
* **Paso 5, 6 o 7 del flujo principal:** Si el usuario intenta colocar el inicio, el fin o un obstáculo en una casilla ya ocupada por otro de estos elementos.
* **6.2.1:** El sistema reemplaza el elemento existente con el nuevo elemento seleccionado, garantizando que una casilla solo pueda tener un tipo de elemento a la vez. (Por ejemplo, colocar un obstáculo sobre el inicio elimina el inicio de esa casilla y requerirá que el usuario lo coloque en otro lugar, o el sistema lo reubica a la siguiente celda libre).

### 6.3. Dimensiones fuera de límite
* **Paso 4 del flujo principal:** El usuario intenta introducir manualmente un tamaño de laberinto inferior a 5x5 o superior a 30x30 a través de un input de texto.
* **6.3.1:** El sistema restringe el valor automáticamente al mínimo (5) o al máximo (30) correspondiente, mostrando opcionalmente un aviso visual y actualizando la cuadrícula con el valor límite.

## 7. Reglas de Negocio y Restricciones
* **Límites de tamaño:** El laberinto no puede ser menor de 5 filas por 5 columnas, ni mayor de 30 filas por 30 columnas.
* **Elementos únicos:** Solo puede haber exactamente un (1) punto de inicio (Personaje) y exactamente un (1) punto final (Cofre del tesoro) en todo el laberinto.
* **Algoritmos compatibles:** En esta vista, el sistema solo debe listar y permitir la selección de los algoritmos de búsqueda no informada: Búsqueda en Anchura (BFS) y Búsqueda en Profundidad (DFS).

## 8. Requisitos de Interfaz (UI/UX)
* **Diseño:** El diseño de la interfaz y la cuadrícula deben seguir los estilos definidos con Tailwind CSS.
* **Animaciones:** Cualquier transición en la regeneración del tablero debe ser fluida utilizando Framer Motion.
* **Feedback visual:** La celda inicial, la meta y los obstáculos deben tener iconografía o colores distintos e intuitivos (relacionados con la temática Frozen Lake: hielo/agua, personaje y cofre).
