const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftalmología",
                            servicios: [{ nombre: "Fondo de ojo", precio: 95000 }],
                            subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria) {
    if (!categoria) return 0;

    let total = Array.isArray(categoria.servicios) ? categoria.servicios.length : 0;
    const subcats = Array.isArray(categoria.subcategorias) ? categoria.subcategorias : [];

    for (const sub of subcats) {
        total += contarServicios(sub);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    if (!categoria) return;

    const sangria = "  ".repeat(nivel);
    console.log(`${sangria}[${categoria.nombre}]`);

    const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
    for (const srv of servicios) {
        console.log(`${sangria}  - ${srv.nombre}: $${Number(srv.precio).toLocaleString("es-CO")}`);
    }

    const subcats = Array.isArray(categoria.subcategorias) ? categoria.subcategorias : [];
    for (const sub of subcats) {
        listarCatalogo(sub, nivel + 1);
    }
}

function profundidad(categoria) {
    if (!categoria) return 0;

    const subcats = Array.isArray(categoria.subcategorias) ? categoria.subcategorias : [];
    if (subcats.length === 0) {
        return 1;
    }

    let maxSub = 0;
    for (const sub of subcats) {
        const prof = profundidad(sub);
        if (prof > maxSub) {
            maxSub = prof;
        }
    }

    return 1 + maxSub;
}

function buscarServicio(categoria, nombre) {
    if (!categoria) return null;

    const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
    for (const srv of servicios) {
        if (srv.nombre === nombre) {
            return srv;
        }
    }

    const subcats = Array.isArray(categoria.subcategorias) ? categoria.subcategorias : [];
    for (const sub of subcats) {
        const encontrado = buscarServicio(sub, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {
    function buscarRuta(actual, acumulada) {
        if (!actual) return null;

        const rutaActual = [...acumulada, actual.nombre];
        const servicios = Array.isArray(actual.servicios) ? actual.servicios : [];

        for (const srv of servicios) {
            if (srv.nombre === nombre) {
                return [...rutaActual, srv.nombre];
            }
        }

        const subcats = Array.isArray(actual.subcategorias) ? actual.subcategorias : [];
        for (const sub of subcats) {
            const encontrada = buscarRuta(sub, rutaActual);
            if (encontrada !== null) {
                return encontrada;
            }
        }

        return null;
    }

    return buscarRuta(categoria, []);
}

function sumarServiciosRecursivo(categoria) {
    if (!categoria) return 0;

    let suma = 0;
    const servicios = Array.isArray(categoria.servicios) ? categoria.servicios : [];
    for (const srv of servicios) {
        suma += Number(srv.precio) || 0;
    }

    const subcats = Array.isArray(categoria.subcategorias) ? categoria.subcategorias : [];
    for (const sub of subcats) {
        suma += sumarServiciosRecursivo(sub);
    }

    return suma;
}

function precioPaquete(categoria) {
    const subtotal = sumarServiciosRecursivo(categoria);
    return Math.round(subtotal * 0.9);
}

function serviciosEnRango(categoria, min, max) {
    const resultado = [];

    function recolectar(actual) {
        if (!actual) return;

        const servicios = Array.isArray(actual.servicios) ? actual.servicios : [];
        for (const srv of servicios) {
            if (srv.precio >= min && srv.precio <= max) {
                resultado.push(srv);
            }
        }

        const subcats = Array.isArray(actual.subcategorias) ? actual.subcategorias : [];
        for (const sub of subcats) {
            recolectar(sub);
        }
    }

    recolectar(categoria);
    return resultado;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    sumarServiciosRecursivo,
    precioPaquete,
    serviciosEnRango
};