 Patitas Motor (v1.0)

Motor de historias clínicas veterinarias en Node.js construido con estructuras de datos propias (listas enlazadas, colas FIFO con prioridad, pilas LIFO para deshacer/rehacer y recorridos recursivos sobre catálogos jerárquicos).

 Estructura del proyecto

- `demo.js`: demostración integral de 5 secciones.
- `src/estructuras/`: `Nodo.js`, `ListaEnlazada.js`, `Cola.js`, `Pila.js`.
- `src/dominio/`: `RegistroClinico.js`, `Recepcion.js`, `Editor.js`, `catalogo.js`.
- `src/reporte.js` y `src/simulacion.js`: reportes y simulación de jornada.
- `pruebas/`: pruebas unitarias, benchmarks y `todo.js` con salida `OK`/`FALLA`.

 Ejecución


node demo.js
node pruebas/todo.js
node src/reporte.js
node src/simulacion.js