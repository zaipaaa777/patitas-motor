const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function verificarEstado(titulo, lista, esperados) {
    const actual = lista.aArreglo();
    const cabezaOk = esperados.length === 0 ? lista.cabeza === null : lista.cabeza?.dato === esperados[0];
    const colaOk = esperados.length === 0 ? lista.cola === null : lista.cola?.dato === esperados[esperados.length - 1];
    const tamanioOk = lista.obtenerTamanio() === esperados.length;
    const ordenOk = JSON.stringify(actual) === JSON.stringify(esperados);

    console.log(
        `[${titulo}]`,
        `ok=${cabezaOk && colaOk && tamanioOk && ordenOk}`,
        `| tamanio=${lista.obtenerTamanio()}`,
        `| datos=${JSON.stringify(actual)}`
    );
}

console.log("=== MINIRETO 2: INSERCIONES Y RECORRIDO ===");
const lista = new ListaEnlazada();
verificarEstado("Vacia", lista, []);

lista.agregarAlFinal("A");
verificarEstado("1 elemento al final", lista, ["A"]);

lista.agregarAlInicio("B");
verificarEstado("Agregar al inicio en lista de 1", lista, ["B", "A"]);

lista.agregarAlFinal("C");
verificarEstado("Agregar al final en lista de varios", lista, ["B", "A", "C"]);

lista.agregarAlInicio("D");
verificarEstado("Agregar al inicio en lista de varios", lista, ["D", "B", "A", "C"]);

const visitados = [];
lista.recorrer((dato) => visitados.push(dato));
console.log("Callback recorrer:", visitados);

console.log("\n=== MINIRETO 3: BUSQUEDA, INSERCION INTERMEDIA Y ELIMINACION ===");
const vacia = new ListaEnlazada();
console.log("Eliminar en vacia:", vacia.eliminar((x) => x === "A"));
verificarEstado("Vacia tras eliminar", vacia, []);

const uno = new ListaEnlazada();
uno.agregarAlFinal("X");
console.log("Eliminar unico nodo:", uno.eliminar((x) => x === "X"));
verificarEstado("Unico nodo eliminado", uno, []);

console.log("Buscar existente (B):", lista.buscar((x) => x === "B"));
console.log("Buscar inexistente (Z):", lista.buscar((x) => x === "Z"));

console.log("Insertar despues de cola (C -> E):", lista.insertarDespuesDe((x) => x === "C", "E"));
verificarEstado("Tras insertar despues de cola", lista, ["D", "B", "A", "C", "E"]);

console.log("Eliminar inexistente (Z):", lista.eliminar((x) => x === "Z"));
verificarEstado("Tras eliminar inexistente", lista, ["D", "B", "A", "C", "E"]);

console.log("Eliminar cabeza (D):", lista.eliminar((x) => x === "D"));
verificarEstado("Tras eliminar cabeza", lista, ["B", "A", "C", "E"]);

console.log("Eliminar intermedio (A):", lista.eliminar((x) => x === "A"));
verificarEstado("Tras eliminar intermedio", lista, ["B", "C", "E"]);

console.log("Eliminar cola (E):", lista.eliminar((x) => x === "E"));
verificarEstado("Tras eliminar cola", lista, ["B", "C"]);
console.log("Nueva cola.siguiente es null:", lista.cola.siguiente === null);