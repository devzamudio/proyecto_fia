# Documento de requerimientos del proyecto

## 0. Introducción

El proyecto consiste en la creacion de una aplicacion web que condense los algoritmos estudiados durante el curso de Fundamentos de Inteligencia Artificial. El proyecto tiene como objetivo ser una herramienta de consulta y experimentacion para los estudiantes del curso. El proyecto debe permitir la visualizacion de los algoritmos y la experimentacion con ellos.

## 1. Requisitos Funcionales

### 1.1. Búsqueda no informada

El sistema debe implementar los siguientes algoritmos de búsqueda no informada:

1. Búsqueda en anchura (BFS)
2. Búsqueda en profundidad (DFS)

El sistema tendrá una vista para ejecutar los algoritmos en un laberinto cuadriculado parecido a Frozen Lake de OpenAI Gym. El laberinto tendrá los siguientes atributos:

1. Tamaño (filas y columnas)
2. Posición inicial (personaje)
3. Posición final (cofre del tesoro)
4. Obstáculos (charcos)

El sistema debe permitir la generación del laberinto antes de ejecutar el algoritmo. Esto incluye:

1. Posibilidad de cambiar el tamaño del laberinto
2. Posibilidad de cambiar la posición inicial
3. Posibilidad de cambiar la posición final
4. Posibilidad de añadir obstáculos
5. Posibilidad de seleccionar los algoritmos a ejecutar

El sistema también tendrá la opción de generar laberintos aleatorios mediante ruido de Perlin, de tal forma que la densidad de obstáculos sea variable.

El laberinto deberá tener un tamaño mínimo de 5x5 y un tamaño máximo de 30x30.

El sistema tendrá una vista para visualizar el grafo que representa el laberinto y la ejecución del algoritmo.

### 1.2. Búsqueda informada

El sistema debe implementar los siguientes algoritmos de búsqueda informada:

1. Búsqueda voraz (Greedy best-first search)
2. A*

El sistema tendrá una vista para ejecutar los algoritmos en un entorno similar al juego Sokoban. El entorno tendrá los siguientes atributos:

1. Tamaño (filas y columnas)
2. Cajas
3. Obstáculos (paredes)
4. Metas

El sistema debe permitir la generación del entorno antes de ejecutar el algoritmo. Esto incluye:

1. Posibilidad de cambiar el tamaño del entorno
2. Posibilidad de añadir cajas
3. Posibilidad de añadir obstáculos
4. Posibilidad de añadir metas
5. Posibilidad de seleccionar los algoritmos a ejecutar

El sistema también tendrá la opción de generar entornos aleatorios mediante reverse play.

El entorno deberá tener un tamaño mínimo de 5x5 y un tamaño máximo de 30x30.

El sistema tendrá una vista para visualizar el grafo que representa el entorno y la ejecución del algoritmo.

### 1.3. Busqueda local

El sistema debe implementar los siguientes algoritmos de busqueda local:

1. Hill climbing

El sistema ejecutará el algoritmo en un tablero de ajedrez para resolver el problema de las N reinas. El tablero tendrá los siguientes atributos:

1. Tamaño (filas y columnas)
2. Posición  de la reina inicial

El sistema debe permitir la generación del tablero antes de ejecutar el algoritmo. Esto incluye:

1. Posibilidad de cambiar el tamaño del tablero
2. Posibilidad de cambiar la posición inicial
3. Posibilidad de seleccionar los algoritmos a ejecutar

El sistema también tendrá la opción de generar tableros aleatorios con una reina inicial aleatoria.

El tablero deberá tener un tamaño mínimo de 5x5 y un tamaño máximo de 20x20.

El sistema tendrá una vista para visualizar el grafo que representa el tablero y la ejecución del algoritmo.

### 1.4. Busqueda adversaria

El sistema debe implementar los siguientes algoritmos de busqueda adversaria:

1. Minimax
2. Alpha-beta pruning

El sistema ejecutará el algoritmo en un entorno que simule el juego Tres en Raya.

El sistema tendrá una vista para visualizar el árbol que representa el entorno de juego y la ejecución del algoritmo.

## 2. Requisitos No Funcionales

### 2.1. Interfaz de Usuario

El sistema tendrá una interfaz de usuario intuitiva y fácil de usar.

El sistema mostrará la ejecución de cada algoritmo, permitiendo al usuario pausar, reanudar y retroceder en la ejecución.

La visualización de cada algoritmo será distinta, de forma que se pueda entender claramente el funcionamiento del algoritmo.

El sistema incluirá una explicación de cada algoritmo y su funcionamiento.

## 3. Tech stack

El sistema hará uso de Typescript con React empaquetado con Vite. Utilizará Zustand como gestor de estados y Tailwind CSS para el diseño de la interfaz de usuario. Utilizará Framer Motion para las animaciones. Y utilizará Simplex Noise para la generación de entornos, si aplica.

Para el despliegue se utilizará Vercel.