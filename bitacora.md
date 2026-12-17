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


 MiniReto 5 — Cola FIFO con nodos y comparación con Array.shift

Estado inicial de la cola (frente / final):
- Encolar Lola: frente = Lola, final = Lola
- Encolar Toby: frente = Lola, final = Toby
- Encolar Mía:  frente = Lola, final = Mía (Lola -> Toby -> Mía -> null)
- Desencolar 1 vez: sale Lola; frente = Toby, final = Mía (Toby -> Mía -> null)
- Al vaciarse: frente = null, final = null, tamanio = 0

Complejidades:
- Cola (nodos): encolar O(1), desencolar O(1), verFrente O(1), estaVacia O(1), tamanio O(1).
- Arreglo (push/shift): push O(1) amortizado, shift O(n) porque desplaza todos los elementos restantes.

 MiniReto 6 — Recepción con prioridad (cálculo manual sábado)

Duración: 20 min por atención, 1 consultorio.
1. 08:00 Toby (General)  -> inicia 08:00, espera 0 min (fin 08:20)
2. 08:20 Luna (Urgencia) -> llegó 08:10, inicia 08:20, espera 10 min (fin 08:40)
3. 08:40 Kira (Urgencia) -> llegó 08:25, inicia 08:40, espera 15 min (fin 09:00)
4. 09:00 Rocky (Urgencia)-> llegó 09:00, inicia 09:00, espera 0 min (fin 09:20)
5. 09:20 Max (General)   -> llegó 08:05, inicia 09:20, espera 75 min (fin 09:40)
6. 09:40 Simón (General) -> llegó 08:20, inicia 09:40, espera 80 min (fin 10:00)
7. 10:00 Nala (General)  -> llegó 08:40, inicia 10:00, espera 80 min (fin 10:20)

Promedios manuales:
- Urgencias: (10 + 15 + 0) / 3 = 8.33 min
- Generales: (0 + 75 + 80 + 80) / 4 = 58.75 min

 MiniReto 7 — Pila LIFO y Editor (8 pasos)

Decisión: Pila basada en nodos para mantener O(1) real sin redimensionamientos ni desplazamientos.
Traza de pilas (tope a la izquierda):
- Paso 1 (agregar A):  deshacer=[AGREGAR:Lola], rehacer=[]
- Paso 2 (agregar B):  deshacer=[AGREGAR:Lola, AGREGAR:Lola], rehacer=[]
- Paso 3 (eliminar A): deshacer=[ELIMINAR:Lola, AGREGAR:Lola, AGREGAR:Lola], rehacer=[]
- Paso 4 (deshacer):   deshacer=[AGREGAR:Lola, AGREGAR:Lola], rehacer=[ELIMINAR:Lola]
- Paso 5 (deshacer):   deshacer=[AGREGAR:Lola], rehacer=[AGREGAR:Lola, ELIMINAR:Lola]
- Paso 6 (rehacer):    deshacer=[AGREGAR:Lola, AGREGAR:Lola], rehacer=[ELIMINAR:Lola]
- Paso 7 (agregar C):  deshacer=[AGREGAR:Lola, AGREGAR:Lola, AGREGAR:Lola], rehacer=[] (rehacer vaciada)
- Paso 8 (rehacer):    sin efecto (rehacer vacía)

 MiniReto 8 — Tabla de estructuras del motor (v0.2)

Estructura      | Principio  | Uso en Patitas                         | Operaciones principales y complejidad
----------------|------------|----------------------------------------|----------------------------------------
Nodo            | Enlace     | Unidad base de listas, colas y pilas   | Acceso directo a dato/siguiente: O(1)
ListaEnlazada   | Secuencial | Historiales clínicos por mascota       | agregarInicio/Final O(1), buscar/eliminar O(n)
RegistroClinico | Índice/Map | Asociación mascota -> ListaEnlazada    | registrar/obtener: O(1) promedio
Cola            | FIFO       | Sala de espera (urgencias/generales)   | encolar/desencolar/verFrente: O(1)
Pila            | LIFO       | Deshacer y rehacer en Editor           | apilar/desapilar/verTope: O(1)



Diseño de funciones (MiniReto 9):

contarServicios: caso base subcategorias vacío -> suma servicios.length; reducción -> cada subcategoría; combinació-> suma de subtotales.

listarCatalogo: caso base sin subcategorías tras imprimir servicios; reducción -> nivel + 1; combinación -impresión jerárquica con sangría.

profundidad: caso base sin subcategorías -> 1; reducción -> subcategorías; combinación -> 1 + max(profundidad(sub)).

Error del descuento repetido (MiniReto 10): en Cirugías (Esterilización 280k + 350k = 630k; Limpieza dental 150k; total 780k), aplicar 10 % en cada llamada acumularía descuentos en cascada y daría un valor menor a 702.000 (780.000 * 0.9). La regla exige sumar todo y descontar una sola vez al final.