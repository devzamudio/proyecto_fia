import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';

export const TheoryPage = () => {
  const { module } = useParams();

  let title = 'Teoría';
  if (module === 'no-informada') title = 'Teoría: Búsqueda No Informada';
  if (module === 'informada') title = 'Teoría: Búsqueda Informada';
  if (module === 'local') title = 'Teoría: Búsqueda Local';
  if (module === 'adversaria') title = 'Teoría: Búsqueda Adversaria';

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 flex flex-col h-full">
      <div className="mb-8 flex items-center gap-4">
        <Link 
          to={`/${module}`}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors flex items-center justify-center"
          title="Volver al entorno"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-blue-500" />
          <h1 className="text-3xl font-extrabold text-white tracking-tight">{title}</h1>
        </div>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-xl overflow-y-auto custom-scrollbar text-slate-300 leading-relaxed">
        {module === 'no-informada' ? (
          <div className="flex flex-col gap-8 max-w-3xl">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">1.</span> ¿Qué es la Búsqueda No Informada?
              </h2>
              <p className="mb-4">
                La <strong>Búsqueda No Informada</strong> (también conocida como búsqueda ciega) engloba a los algoritmos que no poseen información adicional acerca de los estados más allá de la provista en la definición del problema.
              </p>
              <p>
                A diferencia de los algoritmos informados (como A*), estos métodos no utilizan una <em>función heurística</em> para adivinar qué tan lejos están de la meta. Su única estrategia es expandir sistemáticamente los nodos basándose en el orden geométrico del árbol de búsqueda hasta tropezar con el estado objetivo.
              </p>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">2.</span> Planteamiento formal del problema
              </h2>
              <p className="mb-4 text-slate-300">
                Para que un algoritmo de búsqueda pueda ejecutarse computacionalmente, el entorno del <strong>Laberinto</strong> debe definirse rigurosamente a través de 6 componentes matemáticos fundamentales:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-blue-400 mb-1 flex items-center gap-2">S<sub>0</sub> - Estado Inicial</h3>
                  <p className="text-sm text-slate-400">
                    Es la coordenada de partida del agente dentro de la cuadrícula. <strong className="text-slate-300">En este simulador, el estado inicial es definido dinámicamente por el usuario</strong> al hacer clic con la herramienta "Inicio" (icono verde).
                  </p>
                </div>
                
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-red-400 mb-1 flex items-center gap-2">S<sub>g</sub> - Estado Final (Meta)</h3>
                  <p className="text-sm text-slate-400">
                    Es la coordenada de destino que el algoritmo intenta alcanzar. <strong className="text-slate-300">Al igual que el inicio, la meta es definida interactivamente por el usuario</strong> (icono rojo).
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-amber-400 mb-1 flex items-center gap-2">A(s) - Acciones Permitidas</h3>
                  <p className="text-sm text-slate-400">
                    Dado un estado <em>s</em>, el agente puede moverse hacia celdas ortogonales adyacentes: <code>Arriba, Abajo, Izquierda, Derecha</code>. No se permiten movimientos en diagonal ni moverse fuera de los límites de la cuadrícula.
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-emerald-400 mb-1 flex items-center gap-2">T(s, a) - Modelo de Transición</h3>
                  <p className="text-sm text-slate-400">
                    Función que devuelve el nuevo estado <em>s'</em> resultante de ejecutar la acción <em>a</em> en <em>s</em>. Si <em>s'</em> es un obstáculo (pared dibujada por el usuario), la transición es inválida y el estado resultante es nulo.
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-purple-400 mb-1 flex items-center gap-2">G(s) - Prueba de Objetivo</h3>
                  <p className="text-sm text-slate-400">
                    Es una función booleana que verifica si el estado actual <em>s</em> evaluado por el algoritmo es exactamente equivalente a la coordenada de la Meta <em>S<sub>g</sub></em>.
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-pink-400 mb-1 flex items-center gap-2">C(s, a, s') - Costo de Ruta</h3>
                  <p className="text-sm text-slate-400">
                    La suma estricta de los costos de cada acción individual tomada en el camino. En nuestra cuadrícula uniforme, cada movimiento ortogonal tiene un costo exacto de <strong>1</strong> (paso unitario).
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">3.</span> Breadth-First Search (BFS)
              </h2>
              <h3 className="text-lg font-semibold text-white mb-2">Búsqueda en Anchura</h3>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  El algoritmo <strong>Breadth-First Search (BFS)</strong> explora sistemáticamente el espacio de búsqueda expandiendo todos los nodos de un nivel determinado antes de pasar al siguiente. Dicho de otro modo, primero evalúa todos los estados que están a distancia 1 del nodo raíz, luego todos los que están a distancia 2, y así sucesivamente.
                </p>
                <p>
                  Para lograr esto, el algoritmo depende fundamentalmente de una estructura de datos de tipo <strong>Cola (FIFO: First In, First Out)</strong>. Cuando se visita un nodo, sus sucesores válidos se agregan al <em>final</em> de la cola. Como la evaluación se hace siempre desde el <em>frente</em> de la cola, el algoritmo se ve forzado a terminar de procesar los nodos más viejos (los menos profundos) antes de comenzar con los nodos recién descubiertos.
                </p>
                <p>
                  Es vital acompañar a la cola con un <strong>Conjunto de Nodos Visitados</strong>. Si omitimos este paso (especialmente en grafos cerrados como nuestro laberinto), BFS entrará en un bucle infinito reevaluando las mismas coordenadas de ida y vuelta.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-emerald-100 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función BFS(nodo_inicial, estado_meta):
    cola = nueva Cola()
    cola.encolar(nodo_inicial)
    
    visitados = nuevo Conjunto()
    visitados.agregar(nodo_inicial)
    
    mientras cola no esté vacía:
        nodo_actual = cola.desencolar()
        
        si nodo_actual == estado_meta:
            retornar construir_ruta(nodo_actual)
            
        para cada vecino en obtener_vecinos(nodo_actual):
            si vecino no está en visitados:
                visitados.agregar(vecino)
                vecino.padre = nodo_actual
                cola.encolar(vecino)
                
    retornar FALLA`}</code></pre>
              </div>

              <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong>Estructura de datos:</strong> Utiliza una cola FIFO (First In, First Out).</li>
                <li><strong>Complejidad Temporal:</strong> <span className="font-mono text-blue-300">O(b<sup>d</sup>)</span> donde <em>b</em> es el factor de ramificación y <em>d</em> es la profundidad de la meta más superficial. BFS debe recorrer todos los subárboles hasta esa profundidad.</li>
                <li><strong>Completitud:</strong> Sí. Si existe un camino viable hacia la meta, BFS está matemáticamente garantizado para encontrarlo sin atascarse.</li>
                <li><strong>Optimalidad:</strong> Sí, asegura devolver la ruta con el menor número de saltos posibles, asumiendo que todos los movimientos tienen el mismo costo de transición.</li>
              </ul>
              <div className="bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-blue-400 block mb-1">En nuestro simulador de Laberinto:</strong> 
                BFS se despliega visualmente como una "ola" simétrica (forma de diamante) que crece uniformemente desde el punto de inicio. Cuando la ola finalmente toca la meta, puedes tener la absoluta certeza de que no existía ninguna otra ruta que requiriera menos pasos.
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">4.</span> Depth-First Search (DFS)
              </h2>
              <h3 className="text-lg font-semibold text-white mb-2">Búsqueda en Profundidad</h3>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  A diferencia de BFS, <strong>Depth-First Search (DFS)</strong> avanza lo más profundo posible a lo largo de cada rama antes de retroceder. En cada paso, el algoritmo siempre expande el nodo más profundo que acaba de descubrir en la frontera de búsqueda.
                </p>
                <p>
                  Esta mecánica se controla mediante una estructura de datos de tipo <strong>Pila (LIFO: Last In, First Out)</strong>. Cuando el algoritmo descubre nuevos nodos vecinos, los empuja al <em>tope</em> de la pila. Como la siguiente evaluación se extrae obligatoriamente también del tope, DFS se ve forzado a sumergirse inmediatamente en los nodos más recientes, ignorando momentáneamente al resto de alternativas iniciales.
                </p>
                <p>
                  Si DFS choca contra un callejón sin salida (un nodo sin vecinos no visitados), extrae ese nodo de la pila y continúa con el siguiente en el tope. Este proceso de retroceso automático se denomina <strong>Backtracking</strong>.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-purple-200 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función DFS(nodo_inicial, estado_meta):
    pila = nueva Pila()
    pila.apilar(nodo_inicial)
    
    visitados = nuevo Conjunto()
    
    mientras pila no esté vacía:
        nodo_actual = pila.desapilar()
        
        si nodo_actual == estado_meta:
            retornar construir_ruta(nodo_actual)
            
        si nodo_actual no está en visitados:
            visitados.agregar(nodo_actual)
            
            para cada vecino en obtener_vecinos(nodo_actual):
                si vecino no está en visitados:
                    vecino.padre = nodo_actual
                    pila.apilar(vecino)
                    
    retornar FALLA`}</code></pre>
              </div>

              <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong>Estructura de datos:</strong> Utiliza una pila LIFO (Last In, First Out), a menudo implementada de manera implícita mediante recursión en el call stack.</li>
                <li><strong>Complejidad Temporal:</strong> <span className="font-mono text-purple-300">O(b<sup>m</sup>)</span> donde <em>m</em> es la profundidad máxima del árbol. DFS puede adentrarse en ramas larguísimas o infinitas que ni siquiera contienen la meta.</li>
                <li><strong>Completitud:</strong> Depende. Es completo en grafos finitos si se mantiene un registro de estados visitados, pero en espacios de estados infinitos puede vagar por una rama equivocada para siempre.</li>
                <li><strong>Optimalidad:</strong> No. La primera solución que DFS encuentra raramente es la mejor. Es altamente ineficiente buscando "atajos" geométricos.</li>
              </ul>
              <div className="bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-purple-400 block mb-1">En nuestro simulador de Laberinto:</strong> 
                Visualmente, notarás cómo DFS traza una única línea larga y errática que se adentra por los pasillos hasta chocar con las paredes (obstáculos). Solo cuando no tiene escapatoria hace "reversa" (backtracking) para rellenar huecos pasados. El camino final que encuentra suele estar lleno de bucles y curvas innecesarias.
              </div>
            </section>
          </div>
        ) : module === 'informada' ? (
          <div className="flex flex-col gap-8 max-w-3xl">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">1.</span> ¿Qué es la Búsqueda Informada?
              </h2>
              <p className="mb-4">
                La <strong>Búsqueda Informada</strong> o <em>búsqueda heurística</em> utiliza conocimiento específico del dominio del problema para encontrar soluciones de forma mucho más eficiente que una búsqueda ciega.
              </p>
              <p>
                El secreto radica en una función de evaluación <code className="text-emerald-400">f(n)</code> que determina qué nodo expandir primero. Esta función se compone de dos partes:
              </p>
              <ul className="list-disc list-inside space-y-2 mt-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong className="text-slate-200">g(n) - Costo Real:</strong> El costo exacto para llegar desde el estado inicial hasta el nodo <em>n</em>.</li>
                <li><strong className="text-slate-200">h(n) - Función Heurística:</strong> El costo <em>estimado</em> para llegar desde el nodo <em>n</em> hasta la meta. Si la heurística nunca sobreestima el costo real, se dice que es <strong>admisible</strong>.</li>
              </ul>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">2.</span> Planteamiento formal en Sokoban
              </h2>
              <p className="mb-4 text-slate-300">
                Sokoban es un problema complejo de planificaci&oacute;n porque el estado no es solo d&oacute;nde est&aacute; el jugador, sino d&oacute;nde est&aacute;n ubicadas <strong>todas</strong> las cajas simult&aacute;neamente.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-blue-400 mb-1 flex items-center gap-2">S<sub>0</sub> - Estado Inicial</h3>
                  <p className="text-sm text-slate-400">
                    Posición inicial del jugador y el arreglo exacto de las coordenadas iniciales de todas las cajas.
                  </p>
                </div>
                
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-amber-400 mb-1 flex items-center gap-2">A(s) - Acciones</h3>
                  <p className="text-sm text-slate-400">
                    Mover al jugador (Arriba, Abajo, Izq, Der). Si hay una caja en la dirección de movimiento y el espacio detrás de ella está vacío, la caja es <em>empujada</em>.
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-emerald-400 mb-1 flex items-center gap-2">T(s, a) - Modelo de Transición</h3>
                  <p className="text-sm text-slate-400">
                    Actualiza la posición del jugador y, de haberse empujado una caja, actualiza la coordenada específica de dicha caja en el arreglo de estado.
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-purple-400 mb-1 flex items-center gap-2">G(s) - Prueba de Objetivo</h3>
                  <p className="text-sm text-slate-400">
                    ¿Están <strong>todas</strong> las cajas en las coordenadas marcadas como metas en el entorno estático? <br/><code>h(n) === 0</code>
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">3.</span> Búsqueda Voraz (Greedy Search)
              </h2>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  La <strong>Búsqueda Voraz Primero el Mejor (Greedy Best-First Search)</strong> es un algoritmo que toma decisiones a corto plazo extremadamente agresivas. Evalúa los nodos basándose <em>únicamente</em> en la función heurística:
                </p>
                <div className="bg-amber-900/20 text-center py-3 rounded-lg border border-amber-700/50 font-mono text-lg text-amber-200">
                  f(n) = h(n)
                </div>
                <p>
                  Ignora por completo lo que le costó llegar hasta allí <code>(g(n) = 0)</code>. Siempre prefiere el nodo que *parece* estar más cerca de la meta en línea recta, usando una **Cola de Prioridad**.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-amber-100 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función Greedy(inicio, metas):
    pq = nueva ColaDePrioridad()
    pq.insertar(inicio, prioridad = calcular_heuristica(inicio, metas))
    
    mientras pq no esté vacía:
        actual = pq.extraer_minimo()
        
        si es_meta(actual): retornar ruta
        
        para cada vecino en sucesores(actual):
            h_vecino = calcular_heuristica(vecino, metas)
            pq.insertar(vecino, prioridad = h_vecino)`}</code></pre>
              </div>

              <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong>Optimalidad:</strong> <span className="text-red-400">No</span>. Al ignorar el costo del camino recorrido, Greedy a menudo encuentra rutas zigzagueantes y aparatosas si hay obstáculos en medio.</li>
                <li><strong>Completitud:</strong> En grafos con control de visitados es completo, pero en árboles puros puede caer en bucles.</li>
              </ul>
              <div className="bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-amber-400 block mb-1">En Sokoban:</strong> 
                La heurística de Sokoban suma la distancia Manhattan de cada caja a su meta más cercana. Greedy empujará cajas desenfrenadamente intentando reducir esta distancia, lo que a menudo causa que tranque las cajas en esquinas porque no "piensa" en el costo a largo plazo.
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">4.</span> Algoritmo A* (A-Star)
              </h2>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  El algoritmo <strong>A*</strong> es la joya de la corona de la inteligencia artificial clásica para pathfinding. Combina lo mejor de la Búsqueda de Costo Uniforme (que busca el camino más corto evaluando <code>g(n)</code>) y Greedy Search (que va directo a la meta evaluando <code>h(n)</code>).
                </p>
                <div className="bg-emerald-900/20 text-center py-3 rounded-lg border border-emerald-700/50 font-mono text-lg text-emerald-200">
                  f(n) = g(n) + h(n)
                </div>
                <p>
                  Esta función de evaluación perfecta permite que A* avance rápidamente hacia la meta, pero si la heurística lo engaña guiándolo hacia una pared larga, el costo <code>g(n)</code> acumulado se volverá tan grande que A* retrocederá inteligentemente para explorar rutas alternativas.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-emerald-100 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función A_Star(inicio, metas):
    pq = nueva ColaDePrioridad()
    inicio.g = 0
    inicio.f = calcular_heuristica(inicio, metas)
    pq.insertar(inicio, prioridad = inicio.f)
    
    mientras pq no esté vacía:
        actual = pq.extraer_minimo()
        
        si es_meta(actual): retornar ruta
        
        para cada vecino en sucesores(actual):
            nuevo_costo_g = actual.g + costo_paso(actual, vecino)
            
            si nuevo_costo_g < vecino.g_registrado:
                vecino.g = nuevo_costo_g
                h = calcular_heuristica(vecino, metas)
                vecino.f = vecino.g + h
                pq.insertar(vecino, prioridad = vecino.f)`}</code></pre>
              </div>

              <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong>Optimalidad:</strong> <span className="text-emerald-400">Garantizada</span> siempre que la heurística sea <em>admisible</em> (nunca sobreestime la distancia a la meta).</li>
                <li><strong>Completitud:</strong> Sí, A* siempre encontrará una solución si existe.</li>
                <li><strong>Eficiencia:</strong> Es óptimamente eficiente. Ningún otro algoritmo óptimo explorará menos nodos que A* utilizando la misma heurística.</li>
              </ul>
              <div className="bg-emerald-900/20 border-l-4 border-emerald-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-emerald-400 block mb-1">En Sokoban:</strong> 
                Notarás que A* se toma más tiempo (y explora más nodos) que Greedy, pero a cambio, es el único capaz de resolver el rompecabezas sin bloquear las cajas. Su capacidad para equilibrar el esfuerzo pasado y futuro es la clave para desentrañar un laberinto con dependencias posicionales.
              </div>
            </section>
          </div>
        ) : module === 'local' ? (
          <div className="flex flex-col gap-8 max-w-3xl">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">1.</span> ¿Qué es la Búsqueda Local?
              </h2>
              <p className="mb-4">
                A diferencia de los algoritmos clásicos que exploran sistemáticamente desde un nodo inicial y guardan exhaustivamente los caminos recorridos (BFS, DFS, A*), los algoritmos de <strong>Búsqueda Local</strong> operan bajo una filosofía radicalmente distinta: operan usando un solo nodo actual (en lugar de múltiples caminos) y generalmente se mueven solo a vecinos de ese nodo.
              </p>
              <p>
                Son ideales para problemas de <strong>optimización pura</strong> donde <em>el camino hacia la meta es irrelevante</em>; lo único que importa es la configuración final del estado en sí misma. Tienen la enorme ventaja de usar muy poca memoria (a menudo constante).
              </p>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">2.</span> Planteamiento formal: N-Reinas
              </h2>
              <p className="mb-4 text-slate-300">
                El problema consiste en colocar <em>N</em> reinas en un tablero de ajedrez de <em>N×N</em> de tal forma que ninguna reina pueda atacar a otra (ni horizontal, ni vertical, ni diagonalmente).
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors md:col-span-2">
                  <h3 className="font-bold text-blue-400 mb-1 flex items-center gap-2">Representación del Estado</h3>
                  <p className="text-sm text-slate-400">
                    En lugar de usar una matriz bidimensional pesada, el estado se codifica como un <strong>arreglo unidimensional</strong> de longitud <em>N</em>. El índice del arreglo representa la columna y el valor representa la fila. <br/>
                    Ejemplo: <code>[2, 0, 3, 1]</code> significa: Reina en (col 0, fila 2), Reina en (col 1, fila 0), etc. Esto descarta instantáneamente los ataques verticales, reduciendo masivamente el espacio de búsqueda.
                  </p>
                </div>
                
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-amber-400 mb-1 flex items-center gap-2">A(s) - Acciones (Vecindario)</h3>
                  <p className="text-sm text-slate-400">
                    La acción permitida es <strong>mover una sola reina</strong> a cualquier otra fila vacía dentro de su misma columna. En un tablero de 8x8, cada estado tiene exactamente 56 vecinos (8 columnas × 7 casillas restantes).
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-red-400 mb-1 flex items-center gap-2">Función Objetivo: f(s)</h3>
                  <p className="text-sm text-slate-400">
                    Es el <strong>número de conflictos</strong> (ataques pares) en el tablero. Si una reina ataca a 3 reinas, suma 3 conflictos. Se busca minimizar esta función hasta alcanzar <strong>f(s) = 0</strong> (Óptimo Global).
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-rose-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">3.</span> Hill Climbing (Ascenso de Colinas)
              </h2>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  El algoritmo de <strong>Ascenso de Colinas</strong> (o descenso de gradiente en problemas de minimización) es un ciclo iterativo simple que se mueve continuamente en la dirección de valor creciente: hacia arriba.
                </p>
                <p>
                  Evalúa todos los vecinos inmediatos de su estado actual. Si encuentra un vecino con menos conflictos, adopta ese estado como el nuevo estado actual. Repite este proceso ciegamente hasta que alcanza un estado donde <em>ningún vecino es mejor</em>.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-rose-200 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función Hill_Climbing(problema):
    actual = generar_estado_inicial()
    
    ciclo infinito:
        vecinos = obtener_todos_los_vecinos(actual)
        mejor_vecino = vecino con el menor numero_de_conflictos()
        
        si mejor_vecino.conflictos >= actual.conflictos:
            // Nos atascamos en la cima de una colina
            retornar actual 
            
        actual = mejor_vecino`}</code></pre>
              </div>

              <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong>Completitud:</strong> <span className="text-red-400">No</span>. A menudo falla en encontrar la meta (f=0) porque se queda atascado en un "Óptimo Local".</li>
                <li><strong>El problema del Óptimo Local:</strong> Un estado que es mejor que todos sus vecinos, pero que no es la solución perfecta. Imagina escalar una montaña con los ojos vendados; llegas a una cima y ya no puedes subir más, pero cuando te quitas la venda, te das cuenta de que hay una montaña mucho más alta al lado.</li>
              </ul>
              <div className="bg-rose-900/20 border-l-4 border-rose-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-rose-400 block mb-1">En el simulador de N-Reinas:</strong> 
                Cuando le das a reproducir, verás cómo las reinas saltan a posiciones más seguras. Sin embargo, en tableros grandes (8x8 en adelante), a menudo notarás que el log reporta <strong>"Óptimo Local"</strong>. Las reinas se quedan trabadas en una posición con 1 o 2 conflictos de la que no pueden salir sin empeorar temporalmente el tablero (movimiento que Hill Climbing básico rechaza de plano).
              </div>
            </section>
          </div>
        ) : module === 'adversaria' ? (
          <div className="flex flex-col gap-8 max-w-3xl">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">1.</span> ¿Qué es la Búsqueda Adversaria?
              </h2>
              <p className="mb-4">
                La <strong>Búsqueda Adversaria</strong> se aplica en escenarios donde intervienen múltiples agentes (jugadores) con objetivos opuestos. Generalmente se modela en juegos de <strong>suma cero</strong>, de información perfecta y por turnos (como Ajedrez, Damas o el Tres en Raya).
              </p>
              <p>
                A diferencia de los entornos anteriores donde el agente controlaba completamente el mundo, aquí cada decisión de un agente es respondida por el oponente, quien intentará maximizar su propia victoria (lo que equivale a minimizar la del agente original).
              </p>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500">2.</span> Planteamiento formal: Tic-Tac-Toe
              </h2>
              <p className="mb-4 text-slate-300">
                El problema se formula como un árbol de juego en el que cada nodo representa una configuración del tablero.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-blue-400 mb-1 flex items-center gap-2">S<sub>0</sub> - Estado Inicial</h3>
                  <p className="text-sm text-slate-400">
                    Un tablero vacío de 3x3 (o un tablero parcialmente lleno si el juego ya comenzó).
                  </p>
                </div>
                
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-amber-400 mb-1 flex items-center gap-2">A(s) - Acciones Legales</h3>
                  <p className="text-sm text-slate-400">
                    Colocar la marca correspondiente (<code>X</code> u <code>O</code>) en cualquiera de las posiciones del tablero que se encuentren actualmente vacías.
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-purple-400 mb-1 flex items-center gap-2">T(s) - Prueba Terminal</h3>
                  <p className="text-sm text-slate-400">
                    Verifica si el juego ha terminado. Esto ocurre si un jugador consigue 3 marcas en línea (horizontal, vertical o diagonal) o si ya no quedan casillas vacías (empate).
                  </p>
                </div>

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-red-400 mb-1 flex items-center gap-2">U(s, p) - Función de Utilidad</h3>
                  <p className="text-sm text-slate-400">
                    Evalúa el estado terminal <em>s</em> para el jugador <em>p</em>. En nuestro simulador, para el jugador maximizador (X), la utilidad es: <strong>+10</strong> (X gana), <strong>-10</strong> (O gana), o <strong>0</strong> (Empate).
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-sky-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">3.</span> Algoritmo Minimax
              </h2>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  <strong>Minimax</strong> es un algoritmo recursivo que simula todas las posibles combinaciones de jugadas hasta el final del juego. Se basa en una suposición fundamental: <strong>tu oponente jugará de manera perfecta</strong>.
                </p>
                <p>
                  El árbol se explora en profundidad (similar a DFS). El jugador activo (MAX) elegirá siempre la rama que conduzca a la máxima utilidad posible, pero asume de antemano que en el siguiente turno su oponente (MIN) elegirá la rama que minimice esa utilidad.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-sky-200 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función Minimax(nodo, es_maximizador):
    si es_terminal(nodo):
        retornar utilidad(nodo)
        
    si es_maximizador:
        mejor_valor = -INFINITO
        para cada vecino en sucesores(nodo):
            v = Minimax(vecino, FALSO)
            mejor_valor = max(mejor_valor, v)
        retornar mejor_valor
        
    sino (es_minimizador):
        mejor_valor = +INFINITO
        para cada vecino en sucesores(nodo):
            v = Minimax(vecino, VERDADERO)
            mejor_valor = min(mejor_valor, v)
        retornar mejor_valor`}</code></pre>
              </div>

              <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 bg-slate-800/30 p-5 rounded-xl border border-slate-700/30">
                <li><strong>Optimalidad:</strong> <span className="text-sky-400">Total</span>. Contra un oponente perfecto, Minimax nunca perderá. A lo sumo, empatará.</li>
                <li><strong>Complejidad Temporal:</strong> <span className="font-mono text-blue-300">O(b<sup>m</sup>)</span>. Evalúa absolutamente todo el árbol. Para juegos como el ajedrez, esto es computacionalmente imposible en tiempo real sin límites de profundidad.</li>
              </ul>
              <div className="bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-sky-400 block mb-1">En el simulador:</strong> 
                Jugar contra Minimax puro en Tic-Tac-Toe demostrará que la IA explora miles de nodos por movimiento, ya que el espacio de estados es pequeño ($9! \approx 362,880$). Intenta ganarle; descubrirás que es matemáticamente imposible.
              </div>
            </section>

            <div className="h-px w-full bg-slate-800 my-2"></div>

            <section>
              <h2 className="text-2xl font-bold text-orange-400 mb-4 flex items-center gap-2">
                <span className="text-blue-500">4.</span> Poda Alpha-Beta (Alpha-Beta Pruning)
              </h2>
              
              <div className="space-y-4 mb-6 text-slate-300">
                <p>
                  La <strong>Poda Alpha-Beta</strong> no es un algoritmo diferente, sino una mejora drástica sobre Minimax. Devuelve exactamente el mismo resultado (las mismas jugadas perfectas), pero evita explorar ramas del árbol que ya se sabe de antemano que son peores que una opción previamente descubierta.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong className="text-orange-300">Alpha ($\alpha$):</strong> El mejor (más alto) valor garantizado que el jugador MAX puede conseguir hasta el momento en su camino.</li>
                  <li><strong className="text-orange-300">Beta ($\beta$):</strong> El mejor (más bajo) valor garantizado que el jugador MIN puede conseguir hasta el momento en su camino.</li>
                </ul>
                <p>
                  Si en algún momento el peor caso de una nueva rama es peor que el Alpha o Beta asegurado, se "poda" (corta) el resto de la evaluación de esa rama, ahorrando inmensas cantidades de procesamiento.
                </p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 font-mono text-sm overflow-x-auto text-orange-200 shadow-inner mb-6">
<pre className="leading-relaxed"><code>{`función AlphaBeta(nodo, es_max, alpha, beta):
    si es_terminal(nodo): retornar utilidad(nodo)
        
    si es_max:
        valor = -INFINITO
        para cada vecino en sucesores(nodo):
            valor = max(valor, AlphaBeta(vecino, FALSO, alpha, beta))
            alpha = max(alpha, valor)
            si valor >= beta: romper ciclo // Poda Beta
        retornar valor
        
    sino:
        valor = +INFINITO
        para cada vecino en sucesores(nodo):
            valor = min(valor, AlphaBeta(vecino, VERDADERO, alpha, beta))
            beta = min(beta, valor)
            si valor <= alpha: romper ciclo // Poda Alpha
        retornar valor`}</code></pre>
              </div>

              <div className="bg-orange-900/20 border-l-4 border-orange-500 p-4 rounded-r-lg text-sm text-slate-300 mt-6 shadow-md">
                <strong className="text-orange-400 block mb-1">Impacto en el simulador:</strong> 
                Cuando actives la Poda Alpha-Beta o el modo IA vs IA, observa el panel de métricas de la izquierda. Notarás que el número de <strong>Nodos Explorados</strong> por turno de Alpha-Beta es radicalmente menor que los explorados por Minimax puro, a pesar de que ambos toman las mismas decisiones invencibles.
              </div>
            </section>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
            <BookOpen className="w-16 h-16 mb-4 opacity-20" />
            <h2 className="text-xl font-bold text-slate-400 mb-2">Página No Encontrada</h2>
            <p className="max-w-md text-sm">
              El módulo especificado no existe en la teoría actual.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TheoryPage;
