const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    sumarServiciosRecursivo,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

console.log("=== MINIRETO 9: RECURSIÓN EN CATÁLOGO ===");
console.log("Total servicios:", contarServicios(catalogo));
console.log("Profundidad catálogo:", profundidad(catalogo));
listarCatalogo(catalogo);

const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("Servicios en Cirugías:", contarServicios(cirugias));

console.log("\n=== MINIRETO 10: BÚSQUEDA, RUTAS, PAQUETES Y RANGOS ===");
console.log("Buscar nivel 1 (Rabia):", buscarServicio(catalogo, "Rabia"));
console.log("Buscar profundo (Gata):", buscarServicio(catalogo, "Gata"));
console.log("Buscar inexistente (Peluquería):", buscarServicio(catalogo, "Peluquería"));

console.log("Ruta Rabia:", rutaDeServicio(catalogo, "Rabia"));
console.log("Ruta Gata:", rutaDeServicio(catalogo, "Gata"));
console.log("Ruta Peluquería:", rutaDeServicio(catalogo, "Peluquería"));

console.log("Subtotal Cirugías:", sumarServiciosRecursivo(cirugias));
console.log("Precio paquete Cirugías (10% dto final):", precioPaquete(cirugias));

const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log("Servicios entre 80.000 y 150.000:", enRango.map((s) => `${s.nombre} ($${s.precio})`));