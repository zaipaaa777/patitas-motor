const RegistroClinico = require("./dominio/RegistroClinico");
const ListaEnlazada = require("./estructuras/ListaEnlazada");

const registro = new RegistroClinico();

const atencionesIniciales = [
    { mascota: "Lola (gata)", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { mascota: "Lola (gata)", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
    { mascota: "Lola (gata)", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },

    { mascota: "Toby (perro)", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
    { mascota: "Toby (perro)", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
    { mascota: "Toby (perro)", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },

    { mascota: "Mía (gata)", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
    { mascota: "Mía (gata)", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }
];

for (const item of atencionesIniciales) {
    const { mascota, fecha, motivo, veterinario, costo } = item;
    registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
}

function formatoPesos(valor) {
    return `$${Number(valor || 0).toLocaleString("es-CO")}`;
}

console.log("=== PATITAS - REPORTE CLÍNICO v0.1 ===\n");

for (const mascota of registro.listarMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    let costoTotal = 0;
    let ultimaVacunacion = null;

    console.log(`Mascota: ${mascota}`);
    historial.recorrer((atencion) => {
        console.log(`  - ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatoPesos(atencion.costo)}`);
        costoTotal += atencion.costo;
    });

    // Buscar la última vacunación recorriendo desde la cabeza con una copia invertida lógica
    // sin usar índices ni arreglos externos en el historial: usamos buscar sobre una vista en orden inverso
    const atenciones = historial.aArreglo();
    let vacunasEncontradas = 0;
    historial.recorrer((atencion) => {
        if (/vacun/i.test(atencion.motivo)) {
            vacunasEncontradas += 1;
        }
    });

    if (vacunasEncontradas > 0) {
        // Recorremos con buscar sobre una lista temporal enlazada invertida para respetar el criterio
        
        const invertida = new ListaEnlazada();
        historial.recorrer((atencion) => invertida.agregarAlInicio(atencion));
        ultimaVacunacion = invertida.buscar((atencion) => /vacun/i.test(atencion.motivo));
    }

    console.log(`Total de atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${formatoPesos(costoTotal)}`);
    console.log(
        `Última vacunación: ${
            ultimaVacunacion
                ? `${ultimaVacunacion.fecha} (${ultimaVacunacion.motivo} - ${ultimaVacunacion.veterinario})`
                : "sin registro"
        }\n`
    );
}