# Editor de Texto con Undo/Redo - Estructura de Datos

## Repositorio GitHub
https://github.com/bryancardona9899-ai/Proyecto-FInal---Estructura-y-Analisis-de-Datos

## Descripción del Proyecto
Este proyecto consiste en un mini editor de texto por línea de comandos construido desde cero en JavaScript (Node.js). El programa procesa un archivo de instrucciones de forma secuencial para simular el comportamiento de un editor real.

El punto focal del proyecto radica en la gestión estricta de la memoria dinámica mediante tres estructuras de datos de implementación propia:

1. **Documento Vivo (Lista Enlazada de Caracteres):** Cada nodo representa un único carácter o espacio. Esto facilita operaciones precisas a nivel de letra (como borrar un número exacto de caracteres o buscar secuencias específicas).
2. **Historial de Cambios (Pila HISTORIAL):** Almacena capturas de estado (*snapshots*) del documento en formato de texto antes de aplicar cualquier comando modificador, permitiendo la operación `DESHACER`.
3. **Estados Deshechos (Pila REHACER):** Almacena los estados que han sido revertidos. Sigue la regla crítica de editores reales: se vacía por completo en cuanto el usuario realiza una nueva acción de escritura, borrado o reemplazo.

El puente entre el documento vivo (Lista Enlazada) y los estados del historial (Pilas) se realiza mediante funciones de conversión rústicas (`listaAString` y `stringALista`) que evitan la clonación costosa de nodos en memoria.

## Instrucciones de Ejecución
Para correr el programa con cualquiera de los casos de prueba, se deben seguir los siguientes pasos:

1. Abrir una terminal en VS code
2. Escribir en la terminal: **node main.js NOMBREDELARCHIVO**
3. Enter y esperar a la ejecucion del programa

# Ejemplo de ejecución para el Caso 1
node main.js test1.txt

# Ejemplo de ejecución para el Caso 2
node main.js test2.txt

## Tabla de Complejidad
| Operación | Complejidad Temporal | Descripción / Justificación Técnica |
| :--- | :---: | :--- |
| **ESCRIBIR** | $O(m)$ | [cite_start]Donde $m$ es la longitud del texto a insertar. Gracias a que la estructura mantiene un puntero dedicado a la `cola`, enganchar cada nuevo carácter toma tiempo constante $O(1)$. Al repetirse el proceso $m$ veces, la complejidad es lineal respecto al argumento. |
| **BORRAR** | $O(n)$ | [cite_start]Donde $n$ es la cantidad total de caracteres en el documento. [cite_start]Al no contar con arreglos nativos, se debe recorrer secuencialmente la lista completa para contar sus elementos actuales y reubicar el puntero de la nueva `cola`[cite: 37, 38]. |
| **BUSCAR** | $O(n \times m)$ | [cite_start]Donde $n$ es el largo del documento y $m$ es el largo de la palabra buscada[cite: 90, 211]. [cite_start]Implementa un algoritmo de fuerza bruta mediante un ciclo interno que verifica la coincidencia letra por letra a partir de cada nodo de inicio posible en la lista enlazada[cite: 57, 58, 90]. |
| **REEMPLAZAR**| $O(n \times m)$ | [cite_start]Utiliza internamente el mismo algoritmo de búsqueda secuencial para localizar el primer token coincidente ($O(n \times m)$)[cite: 41, 90]. Si la palabra existe, la reconstrucción manual de la porción afectada toma tiempo lineal $O(n)$. |
| **DESHACER** | $O(n)$ | [cite_start]Donde $n$ es el tamaño del texto guardado en la captura previa[cite: 125]. [cite_start]Extraer el elemento del tope de la pila toma $O(1)$, pero la función puente `stringALista` debe iterar por cada letra para recrear todos los nodos de la lista enlazada en memoria[cite: 142, 149]. |
| **REHACER** | $O(n)$ | Sigue la misma lógica que `DESHACER`. [cite_start]Extraer el snapshot del tope de la pila toma tiempo constante $O(1)$, pero requiere la reconstrucción completa de los nodos de la lista enlazada en tiempo lineal $O(n)$[cite: 142, 151]. |

# Video
https://drive.google.com/file/d/13w6lBvaQrxjCuCiEliYpNd14-uwf51mg/view?usp=sharing
