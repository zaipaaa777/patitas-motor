const Cola = require("../src/estructuras/Cola");

const cola = new Cola();
console.log("Desencolar vacia:", cola.desencolar());
console.log("Estado vacia -> frente:", cola.frente, "| final:", cola.final, "| tamanio:", cola.tamanio());

const turnos = [
    { mascota: "Lola", tutor: "Camila", horaLlegada: "08:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Andrés", horaLlegada: "08:05", motivo: "Control" },
    { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:10", motivo: "Limpieza" },
    { mascota: "Simón", tutor: "Laura", horaLlegada: "08:15", motivo: "Curación" },
    { mascota: "Max", tutor: "Mateo", horaLlegada: "08:20", motivo: "Revisión" }
];

for (const turno of turnos) {
    cola.encolar(turno);
}

console.log("Siguiente en fila (verFrente):", cola.verFrente().mascota);
console.log("Tamaño actual:", cola.tamanio());

const ordenSalida = [];
while (!cola.estaVacia()) {
    ordenSalida.push(cola.desencolar().mascota);
}

console.log("Orden de salida FIFO:", ordenSalida);
console.log("Estado final -> frente:", cola.frente, "| final:", cola.final, "| tamanio:", cola.tamanio());

// Medición 100.000 turnos: Cola (nodos) vs Arreglo (push/shift)
const N = 100000;

const colaPerf = new Cola();
console.time("Cola_encolar_100k");
for (let i = 0; i < N; i += 1) {
    colaPerf.encolar(i);
}
console.timeEnd("Cola_encolar_100k");

console.time("Cola_desencolar_100k");
while (!colaPerf.estaVacia()) {
    colaPerf.desencolar();
}
console.timeEnd("Cola_desencolar_100k");

const arrPerf = [];
console.time("Array_push_100k");
for (let i = 0; i < N; i += 1) {
    arrPerf.push(i);
}
console.timeEnd("Array_push_100k");

console.time("Array_shift_100k");
while (arrPerf.length > 0) {
    arrPerf.shift();
}
console.timeEnd("Array_shift_100k");