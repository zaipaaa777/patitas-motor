const Nodo = require("../src/estructuras/Nodo");

const atencion1 = {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
};

const atencion2 = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
};

const atencion3 = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Enlace manual en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

// Recorrido sin índices ni arreglos
console.log("=== HISTORIAL DE LOLA ===");
let actual = cabeza;
while (actual !== null) {
    const { fecha, motivo, veterinario, costo } = actual.dato;
    console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
    actual = actual.siguiente;
}

// Segundo recorrido para calcular el costo total
let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}

console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);

// Demostración de enlace perdido (no altera el recorrido principal anterior)
const respaldo = cabeza.siguiente;
cabeza.siguiente = null;

console.log("\n=== RECORRIDO TRAS PERDER EL ENLACE ===");
actual = cabeza;
while (actual !== null) {
    console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
    actual = actual.siguiente;
}
console.log("Nodos inalcanzables desde cabeza tras cortar:", respaldo ? respaldo.dato.motivo : "ninguno");