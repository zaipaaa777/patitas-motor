const RegistroClinico = require("../src/dominio/RegistroClinico");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const registro = new RegistroClinico();

const datos = [
    { mascota: "Lola", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { mascota: "Lola", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
    { mascota: "Lola", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
    { mascota: "Toby", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
    { mascota: "Toby", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
    { mascota: "Toby", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { mascota: "Mía", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
    { mascota: "Mía", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }
];

for (const { mascota, ...atencion } of datos) {
    registro.registrarAtencion(mascota, atencion);
}

console.log("=== COMPARACIÓN ITERATIVA VS RECURSIVA ===");
for (const mascota of registro.listarMascotas()) {
    const h = registro.obtenerHistorial(mascota);

    let costoIter = 0;
    h.recorrer((a) => {
        costoIter += a.costo;
    });

    const tamIter = h.obtenerTamanio();
    const tamRec = h.tamanioRecursivo();
    const costoRec = h.costoTotalRecursivo();
    const vacIter = h.buscar((a) => /vacun/i.test(a.motivo));
    const vacRec = h.buscarRecursivo((a) => /vacun/i.test(a.motivo));

    console.log(
        `${mascota}: tam=${tamIter}/${tamRec} | costo=${costoIter}/${costoRec} | vacuna=${vacIter?.fecha || "null"}/${vacRec?.fecha || "null"}`
    );
}

console.log("\n=== IMPRIMIR AL REVÉS (LOLA) ===");
registro.obtenerHistorial("Lola").imprimirAlReves();

console.log("\n=== PRUEBA DE DESBORDAMIENTO (100.000 NODOS) ===");
const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100000; i += 1) {
    listaGrande.agregarAlFinal({ fecha: "01/01", motivo: `Ctrl ${i}`, veterinario: "Dr. X", costo: 1000 });
}

try {
    console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (err) {
    console.log(`Error capturado: ${err.name}: ${err.message}`);
}