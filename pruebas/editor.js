const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "01/06", motivo: "Atencion A", veterinario: "Dra. Ríos", costo: 50000 };
const B = { fecha: "02/06", motivo: "Atencion B", veterinario: "Dr. Gómez", costo: 60000 };
const C = { fecha: "03/06", motivo: "Atencion C", veterinario: "Dra. Ríos", costo: 70000 };

function logPaso(num, desc) {
    const hist = registro.obtenerHistorial("Lola")?.aArreglo().map((x) => x.motivo) || [];
    const pilas = editor.resumenPilas();
    console.log(
        `Paso ${num} (${desc}) | Lola=${JSON.stringify(hist)} | deshacer=${JSON.stringify(pilas.deshacer)} | rehacer=${JSON.stringify(pilas.rehacer)}`
    );
}

// Bordes con pilas vacías
console.log("Deshacer vacia:", editor.deshacer(), "| Rehacer vacia:", editor.rehacer());

editor.agregar("Lola", A);
logPaso(1, "agregar A");

editor.agregar("Lola", B);
logPaso(2, "agregar B");

editor.eliminar("Lola", (x) => x.motivo === "Atencion A");
logPaso(3, "eliminar A");

editor.deshacer();
logPaso(4, "deshacer");

editor.deshacer();
logPaso(5, "deshacer");

editor.rehacer();
logPaso(6, "rehacer");

editor.agregar("Lola", C);
logPaso(7, "agregar C");

const rehacerFinal = editor.rehacer();
logPaso(8, `rehacer (efecto=${rehacerFinal})`);