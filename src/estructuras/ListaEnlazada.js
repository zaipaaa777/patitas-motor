const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    // O(1): inserta al inicio sin recorrer
    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }

        this.tamanio += 1;
    }

    // O(1): inserta al final sin recorrer
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio += 1;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        let indice = 0;

        while (actual !== null) {
            callback(actual.dato, indice);
            actual = actual.siguiente;
            indice += 1;
        }
    }

    aArreglo() {
        const resultado = [];
        this.recorrer((dato) => {
            resultado.push(dato);
        });
        return resultado;
    }

    // O(n): devuelve el primer dato que cumpla la condición, o null
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }

    // O(n): inserta después del primer nodo que cumpla la condición
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;

                if (actual === this.cola) {
                    this.cola = nuevo;
                }

                this.tamanio += 1;
                return true;
            }
            actual = actual.siguiente;
        }

        return false;
    }

    // O(n): elimina el primer nodo que cumpla la condición y devuelve su dato
    eliminar(condicion) {
        if (this.estaVacia()) {
            return null;
        }

        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const datoEliminado = actual.dato;

                if (anterior === null) {
                    // Caso 1: eliminar la cabeza (incluye lista de un solo nodo)
                    this.cabeza = actual.siguiente;
                    if (actual === this.cola) {
                        this.cola = null;
                    }
                } else {
                    // Caso 2 y 3: intermedio o cola
                    anterior.siguiente = actual.siguiente;
                    if (actual === this.cola) {
                        this.cola = anterior;
                    }
                }

                actual.siguiente = null;
                this.tamanio -= 1;
                return datoEliminado;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    // MiniReto 11 — Recursión sobre nodos (caso base: nodo === null)
    _tamanioRec(nodo) {
        if (nodo === null) return 0;
        return 1 + this._tamanioRec(nodo.siguiente);
    }

    tamanioRecursivo() {
        return this._tamanioRec(this.cabeza);
    }

    _costoTotalRec(nodo) {
        if (nodo === null) return 0;
        return (Number(nodo.dato?.costo) || 0) + this._costoTotalRec(nodo.siguiente);
    }

    costoTotalRecursivo() {
        return this._costoTotalRec(this.cabeza);
    }

    _buscarRec(nodo, condicion) {
        if (nodo === null) return null;
        if (condicion(nodo.dato)) return nodo.dato;
        return this._buscarRec(nodo.siguiente, condicion);
    }

    buscarRecursivo(condicion) {
        return this._buscarRec(this.cabeza, condicion);
    }

    _imprimirAlRevesRec(nodo) {
        if (nodo === null) return;
        this._imprimirAlRevesRec(nodo.siguiente);
        const { fecha, motivo, veterinario, costo } = nodo.dato;
        console.log(
            `  - ${fecha} | ${motivo} | ${veterinario} | $${Number(costo || 0).toLocaleString("es-CO")}`
        );
    }

    imprimirAlReves() {
        this._imprimirAlRevesRec(this.cabeza);
    }
}

module.exports = ListaEnlazada;
