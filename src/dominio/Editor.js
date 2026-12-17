const Pila = require("../estructuras/Pila");
const ListaEnlazada = require("../estructuras/ListaEnlazada");

class Editor {
    constructor(registroClinico) {
        this.registro = registroClinico;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    _aplicarAccion(accion) {
        if (accion.tipo === "AGREGAR") {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
            return true;
        }

        if (accion.tipo === "ELIMINAR") {
            const historial = this.registro.obtenerHistorial(accion.mascota);
            if (!historial) return null;
            const eliminada = historial.eliminar(accion.condicion);
            return eliminada;
        }

        return null;
    }

    _revertirAccion(accion) {
        if (accion.tipo === "AGREGAR") {
            const historial = this.registro.obtenerHistorial(accion.mascota);
            if (!historial) return null;
            // Elimina la atención exacta agregada (por referencia o coincidencia de campos)
            return historial.eliminar(
                (item) =>
                    item === accion.atencion ||
                    (item.fecha === accion.atencion.fecha &&
                        item.motivo === accion.atencion.motivo &&
                        item.veterinario === accion.atencion.veterinario &&
                        item.costo === accion.atencion.costo)
            );
        }

        if (accion.tipo === "ELIMINAR") {
            if (!accion.eliminada) return null;
            // Reconstruye el historial conservando el orden original si conocemos la posición
            const historial = this.registro.obtenerHistorial(accion.mascota);
            if (!historial) {
                this.registro.registrarAtencion(accion.mascota, accion.eliminada);
                return accion.eliminada;
            }

            if (accion.indice === 0) {
                historial.agregarAlInicio(accion.eliminada);
                return accion.eliminada;
            }

            const elementos = historial.aArreglo();
            if (typeof accion.indice === "number" && accion.indice > 0 && accion.indice <= elementos.length) {
                const anteriorDato = elementos[accion.indice - 1];
                const insertado = historial.insertarDespuesDe((x) => x === anteriorDato, accion.eliminada);
                if (insertado) return accion.eliminada;
            }

            historial.agregarAlFinal(accion.eliminada);
            return accion.eliminada;
        }

        return null;
    }

    agregar(mascota, atencion) {
        const accion = {
            tipo: "AGREGAR",
            mascota,
            atencion
        };

        this._aplicarAccion(accion);
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.limpiar();
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (!historial) return null;

        // Guardar índice previo para poder restaurar en su posición al deshacer
        const listaPrevia = historial.aArreglo();
        const indice = listaPrevia.findIndex(condicion);
        if (indice === -1) return null;

        const eliminada = historial.eliminar(condicion);
        if (!eliminada) return null;

        const accion = {
            tipo: "ELIMINAR",
            mascota,
            condicion,
            eliminada,
            indice
        };

        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.limpiar();
        return eliminada;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaDeshacer.desapilar();
        this._revertirAccion(accion);
        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaRehacer.desapilar();
        this._aplicarAccion(accion);
        this.pilaDeshacer.apilar(accion);
        return true;
    }

    resumenPilas() {
        const mapear = (pila) => {
            const items = [];
            let actual = pila.tope;
            while (actual !== null) {
                items.push(`${actual.dato.tipo}:${actual.dato.mascota}`);
                actual = actual.siguiente;
            }
            return items;
        };

        return {
            deshacer: mapear(this.pilaDeshacer),
            rehacer: mapear(this.pilaRehacer)
        };
    }
}

module.exports = Editor;