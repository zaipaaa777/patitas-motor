const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

function aMinutos(horaTexto) {
    const [h, m] = horaTexto.split(":").map(Number);
    return h * 60 + m;
}

function aHora(minutos) {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0");
    const m = String(minutos % 60).padStart(2, "0");
    return `${h}:${m}`;
}

const llegadasSabado = [
    { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", costo: 85000 },
    { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", costo: 45000 },
    { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", costo: 180000 },
    { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", costo: 30000 },
    { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", costo: 140000 },
    { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", costo: 50000 },
    { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", costo: 210000 }
];

const DURACION_ATENCION = 20;
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

// Validación de seguridad: llamar al siguiente con la sala vacía
const intentoVacio = recepcion.llamarSiguiente();
if (intentoVacio === null) {
    console.log("Aviso: la sala de espera está vacía, no hay pacientes por llamar.");
}

const pendientesLlegada = [...llegadasSabado]
    .map((item) => ({ ...item, llegadaMin: aMinutos(item.hora) }))
    .sort((a, b) => a.llegadaMin - b.llegadaMin);

let indiceLlegada = 0;
let consultorioLibreEn = 0;
let tiempoActual = pendientesLlegada.length > 0 ? pendientesLlegada[0].llegadaMin : 0;

const atendidos = [];

while (indiceLlegada < pendientesLlegada.length || recepcion.hayPendientes()) {
    if (!recepcion.hayPendientes() && indiceLlegada < pendientesLlegada.length) {
        tiempoActual = Math.max(tiempoActual, pendientesLlegada[indiceLlegada].llegadaMin);
    }

    while (
        indiceLlegada < pendientesLlegada.length &&
        pendientesLlegada[indiceLlegada].llegadaMin <= tiempoActual
    ) {
        recepcion.registrarLlegada(pendientesLlegada[indiceLlegada]);
        indiceLlegada += 1;
    }

    if (tiempoActual >= consultorioLibreEn && recepcion.hayPendientes()) {
        const turno = recepcion.llamarSiguiente();
        if (!turno) {
            console.log("Aviso: la sala de espera está vacía.");
            continue;
        }

        const esperaMin = tiempoActual - turno.llegadaMin;
        const inicioAtencion = tiempoActual;
        consultorioLibreEn = inicioAtencion + DURACION_ATENCION;

        const atencion = {
            fecha: "Sábado",
            motivo: turno.motivo,
            veterinario: turno.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
            costo: turno.costo
        };

        // Simulación de error humano en el primer registro y corrección con deshacer()
        if (atendidos.length === 0) {
            const mascotaErronea = "Max";
            console.log(`\n[Error detectado] Se registró "${turno.motivo}" en ${mascotaErronea} por equivocación.`);
            editor.agregar(mascotaErronea, atencion);
            editor.deshacer();
            console.log("[Corrección] Se revirtió el registro erróneo con deshacer().");
        }

        editor.agregar(turno.mascota, atencion);

        atendidos.push({
            mascota: turno.mascota,
            tipo: turno.tipo,
            motivo: turno.motivo,
            llegada: turno.hora,
            inicio: aHora(inicioAtencion),
            esperaMin
        });
    }

    const proximaLlegada =
        indiceLlegada < pendientesLlegada.length
            ? pendientesLlegada[indiceLlegada].llegadaMin
            : Infinity;

    if (recepcion.hayPendientes()) {
        tiempoActual = Math.max(consultorioLibreEn, tiempoActual);
        if (proximaLlegada < tiempoActual) {
            tiempoActual = proximaLlegada;
        }
    } else {
        tiempoActual = proximaLlegada;
    }
}

console.log("\n=== REPORTE DE ATENCIÓN — MAÑANA DEL SÁBADO (v0.2) ===");
console.table(
    atendidos.map((a) => ({
        Mascota: a.mascota,
        Tipo: a.tipo,
        Llegada: a.llegada,
        Inicio: a.inicio,
        EsperaMin: a.esperaMin,
        Motivo: a.motivo
    }))
);

const urgencias = atendidos.filter((a) => a.tipo === "Urgencia");
const generales = atendidos.filter((a) => a.tipo === "General");
const promedio = (lista) =>
    lista.length ? (lista.reduce((acc, x) => acc + x.esperaMin, 0) / lista.length).toFixed(2) : "0.00";

console.log(`Promedio espera Urgencias: ${promedio(urgencias)} min`);
console.log(`Promedio espera Generales: ${promedio(generales)} min`);

console.log("\n=== HISTORIALES ACTUALIZADOS (POST-SIMULACIÓN) ===");
for (const mascota of registro.listarMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    const items = historial.aArreglo();
    const total = items.reduce((acc, x) => acc + x.costo, 0);
    console.log(`- ${mascota} (${items.length} atenciones, $${total.toLocaleString("es-CO")}):`);
    for (const item of items) {
        console.log(`    * ${item.motivo} | ${item.veterinario} | $${item.costo.toLocaleString("es-CO")}`);
    }
}