const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogo");
const Recepcion = require("./src/dominio/Recepcion");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");

function aMinutos(horaTexto) {
    const [h, m] = horaTexto.split(":").map(Number);
    return h * 60 + m;
}

function aHora(minutos) {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0");
    const m = String(minutos % 60).padStart(2, "0");
    return `${h}:${m}`;
}

console.log("=== 1. CATÁLOGO DE SERVICIOS Y JERARQUÍA ===");
listarCatalogo(catalogo);

console.log("\n=== 2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS ===");
const llegadasSabado = [
    { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", costo: 85000 },
    { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", costo: 45000 },
    { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", costo: 180000 },
    { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", costo: 30000 },
    { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", costo: 140000 },
    { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", costo: 50000 },
    { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", costo: 210000 }
];

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

if (recepcion.llamarSiguiente() === null) {
    console.log("Sala vacía al inicio: validación OK.");
}

const pendientes = [...llegadasSabado]
    .map((x) => ({ ...x, llegadaMin: aMinutos(x.hora) }))
    .sort((a, b) => a.llegadaMin - b.llegadaMin);

let idx = 0;
let libreEn = 0;
let tiempo = pendientes[0].llegadaMin;
const atendidos = [];

while (idx < pendientes.length || recepcion.hayPendientes()) {
    if (!recepcion.hayPendientes() && idx < pendientes.length) {
        tiempo = Math.max(tiempo, pendientes[idx].llegadaMin);
    }
    while (idx < pendientes.length && pendientes[idx].llegadaMin <= tiempo) {
        recepcion.registrarLlegada(pendientes[idx]);
        idx += 1;
    }
    if (tiempo >= libreEn && recepcion.hayPendientes()) {
        const turno = recepcion.llamarSiguiente();
        const espera = tiempo - turno.llegadaMin;
        libreEn = tiempo + 20;
        atendidos.push({
            mascota: turno.mascota,
            tipo: turno.tipo,
            llegada: turno.hora,
            inicio: aHora(tiempo),
            espera,
            motivo: turno.motivo,
            costo: turno.costo
        });
    }
    const prox = idx < pendientes.length ? pendientes[idx].llegadaMin : Infinity;
    tiempo = recepcion.hayPendientes() ? Math.min(Math.max(libreEn, tiempo), prox) : prox;
}

console.table(atendidos);

console.log("\n=== 3. CORRECCIÓN CON DESHACER Y REHACER ===");
const primero = atendidos[0];
editor.agregar("Max", { fecha: "Sábado", motivo: primero.motivo, veterinario: "Dr. Gómez", costo: primero.costo });
console.log("Registro erróneo aplicado en Max. Deshaciendo...");
editor.deshacer();
console.log("Rehaciendo y volviendo a deshacer para dejar limpio...");
editor.rehacer();
editor.deshacer();

for (const a of atendidos) {
    editor.agregar(a.mascota, {
        fecha: "Sábado",
        motivo: a.motivo,
        veterinario: a.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
        costo: a.costo
    });
}

console.log("\n=== 4. HISTORIALES FINALES ===");
for (const mascota of registro.listarMascotas()) {
    const items = registro.obtenerHistorial(mascota).aArreglo();
    const total = items.reduce((acc, x) => acc + x.costo, 0);
    console.log(`${mascota}: ${items.length} atención(es) | Total $${total.toLocaleString("es-CO")}`);
}

console.log("\n=== 5. BÚSQUEDA DE SERVICIO, RUTA Y PAQUETE ===");
const objetivo = "Gata";
const servicio = buscarServicio(catalogo, objetivo);
const ruta = rutaDeServicio(catalogo, objetivo);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("Servicio:", servicio);
console.log("Ruta:", ruta ? ruta.join(" › ") : "no encontrada");
console.log("Paquete Cirugías (con 10% dto final):", `$${precioPaquete(cirugias).toLocaleString("es-CO")}`);