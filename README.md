 Patitas Motor (v0.1)

Motor de historias clínicas veterinarias construido en Node.js usando estructuras de datos enlazadas (`Nodo` y `ListaEnlazada`) y composición en `RegistroClinico`.

 Qué contiene el proyecto

- `src/Nodo.js`: unidad mínima con `dato` y `siguiente`.
- `src/ListaEnlazada.js`: lista simplemente enlazada con referencias `cabeza`, `cola` y `tamanio`, inserciones $O(1)$ en extremos, búsqueda, inserción intermedia y eliminación con casos borde.
- `src/RegistroClinico.js`: índice de historiales por mascota usando `Map` y `ListaEnlazada`.
- `src/reporte.js`: carga las atenciones iniciales (Lola, Toby y Mía) y muestra historiales, totales y última vacunación.
- `pruebas/nodos.js`: enlace manual, recorrido sin índices, cálculo de costo total y pérdida de enlace.
- `pruebas/lista.js`: verificación de inserciones y de los seis casos borde de eliminación/inserción.
- `bitacora.md`: diagramas, trazas, complejidades y tabla comparativa entre lista enlazada y arreglo.

 Cómo ejecutarlo


node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js