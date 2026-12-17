const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    verTope() {
        return this.tope ? this.tope.dato : null;
    }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad += 1;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const nodoSaliente = this.tope;
        this.tope = nodoSaliente.siguiente;
        nodoSaliente.siguiente = null;
        this.cantidad -= 1;

        return nodoSaliente.dato;
    }

    limpiar() {
        this.tope = null;
        this.cantidad = 0;
    }
}

module.exports = Pila;