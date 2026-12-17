const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

let fallas = 0;

function assertCase(nombre, condicion) {
    if (condicion) {
        console.log(`OK    - ${nombre}`);
    } else {
        console.log(`FALLA - ${nombre}`);
        fallas += 1;
    }
}

// ListaEnlazada
const lista = new ListaEnlazada();
assertCase("Lista vacía elimina -> null", lista.eliminar((x) => x === 1) === null);
lista.agregarAlFinal("A");
lista.agregarAlInicio("B");
lista.agregarAlFinal("C");
assertCase("Lista orden B,A,C y tamaño 3", JSON.stringify(lista.aArreglo()) === '["B","A","C"]' && lista.obtenerTamanio() === 3);

// Cola
const cola = new Cola();
assertCase("Cola vacía desencola -> null", cola.desencolar() === null);
cola.encolar("T1");
cola.encolar("T2");
assertCase("Cola FIFO", cola.verFrente() === "T1" && cola.desencolar() === "T1" && cola.tamanio() === 1);

// Pila
const pila = new Pila();
assertCase("Pila vacía desapila -> null", pila.desapilar() === null);
pila.apilar(1);
pila.apilar(2);
assertCase("Pila LIFO", pila.desapilar() === 2 && pila.verTope() === 1);

// RegistroClinico + Editor
const reg = new RegistroClinico();
const ed = new Editor(reg);
ed.agregar("Lola", { fecha: "01/01", motivo: "Control", veterinario: "Dra. Ríos", costo: 50000 });
ed.deshacer();
assertCase("Editor deshacer deja historial vacío", reg.obtenerHistorial("Lola").obtenerTamanio() === 0);
ed.rehacer();
assertCase("Editor rehacer restaura atención", reg.obtenerHistorial("Lola").obtenerTamanio() === 1);

// Recepcion prioridad
const rec = new Recepcion();
rec.registrarLlegada({ mascota: "General1", tipo: "General" });
rec.registrarLlegada({ mascota: "Urg1", tipo: "Urgencia" });
assertCase("Recepción prioriza urgencias", rec.llamarSiguiente().mascota === "Urg1");

// Catálogo recursivo
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
assertCase("Catálogo contarServicios > 0", contarServicios(catalogo) >= 9);
assertCase("Catálogo profundidad >= 3", profundidad(catalogo) >= 3);
assertCase("Buscar servicio inexistente -> null", buscarServicio(catalogo, "NoExiste") === null);
assertCase("Ruta Gata", JSON.stringify(rutaDeServicio(catalogo, "Gata")) === '["Patitas","Cirugías","Esterilización","Gata"]');
assertCase("Paquete Cirugías = 702000", precioPaquete(cirugias) === 702000);
assertCase("Rango 80k-150k tiene 6 servicios", serviciosEnRango(catalogo, 80000, 150000).length === 6);

if (fallas > 0) {
    process.exitCode = 1;
}