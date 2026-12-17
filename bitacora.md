 Bitácora — Patitas Motor (v0.1)

 MiniReto 1 — Nodo manual y pérdida de enlace

Diagrama inicial en orden cronológico:

cabeza -> [02/02 Vacunación anual] -> [15/03 Control de peso] -> [20/05 Limpieza dental] -> null

Diagrama tras perder el enlace (nodo1.siguiente = null):

cabeza -> [02/02 Vacunación anual] -> null

          [15/03 Control de peso] -> [20/05 Limpieza dental] -> null   (inalcanzables desde cabeza)

Qué ocurre y por qué: el ciclo while (actual !== null) se detiene en el primer nodo porque su siguiente ahora es null. En una lista simplemente enlazada no hay punteros hacia atrás, así que sin guardar una referencia previa el resto del historial queda desconectado y no se puede recorrer desde cabeza.

 MiniReto 2 — Inserciones O(1) y referencias

Dibujos previos de los 6 casos:

1. Agregar al final en lista vacía:
   cabeza = null, cola = null -> cabeza = A, cola = A, A.siguiente = null, tamanio = 1.
2. Agregar al final en lista de 1 nodo (A):
   A.siguiente = B, cola = B, B.siguiente = null, tamanio = 2.
3. Agregar al final en lista de varios (A -> B):
   B.siguiente = C, cola = C, C.siguiente = null, tamanio = 3.
4. Agregar al inicio en lista vacía:
   cabeza = A, cola = A, A.siguiente = null, tamanio = 1.
5. Agregar al inicio en lista de 1 nodo (A):
   B.siguiente = A, cabeza = B, cola = A, tamanio = 2.
6. Agregar al inicio en lista de varios (B -> A):
   C.siguiente = B, cabeza = C, cola = A, tamanio = 3.

Complejidades:
- agregarAlInicio: O(1) tiempo, O(1) espacio.
- agregarAlFinal: O(1) tiempo, O(1) espacio.
- recorrer: O(n) tiempo, O(1) espacio.
- aArreglo: O(n) tiempo, O(n) espacio.
- estaVacia: O(1) tiempo, O(1) espacio.
- obtenerTamanio: O(1) tiempo, O(1) espacio.

 MiniReto 3 — Eliminación, casos borde y complejidades

Dibujos previos de eliminación:

1. Eliminar cabeza:
   cabeza -> [X] -> [Y] -> [Z] -> null  ==>  cabeza -> [Y] -> [Z] -> null
   (Si era el único nodo, cabeza = null y cola = null.)
2. Eliminar nodo intermedio:
   [B] -> [A] -> [C] -> null  ==>  [B] -> [C] -> null
3. Eliminar cola:
   [B] -> [C] -> [E] -> null  ==>  [B] -> [C] -> null  (cola = C, C.siguiente = null)

Por qué eliminar la cola requiere recorrer: como cada nodo solo guarda siguiente y no anterior, no puedes retroceder desde cola hasta el penúltimo nodo. Hay que recorrer desde cabeza para encontrar anterior, actualizar anterior.siguiente = null y reasignar cola = anterior.

Complejidades:
- buscar: O(n) tiempo, O(1) espacio.
- insertarDespuesDe: O(n) tiempo, O(1) espacio.
- eliminar: O(n) tiempo, O(1) espacio.

 MiniReto 4 — Tabla comparativa: ListaEnlazada vs. Arreglo

Operación                    | ListaEnlazada | Arreglo
-----------------------------|---------------|---------------
Agregar al final             | O(1)          | O(1) amortizado
Agregar al inicio            | O(1)          | O(n)
Acceder a la atención núm. k | O(n)          | O(1)
Buscar                       | O(n)          | O(n)
Eliminar la primera          | O(1)          | O(n)