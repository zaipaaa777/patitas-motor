const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    verFrente() {
        return this.frente ? this.frente.dato : null;
    }

    encolar(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this.cantidad += 1;
    }

    desencolar() {
        if (this.estaVacia()) {
            this.frente = null;
            this.final = null;
            return null;
        }

        const nodoSaliente = this.frente;
        this.frente = nodoSaliente.siguiente;
        nodoSaliente.siguiente = null;
        this.cantidad -= 1;

        if (this.cantidad === 0) {
            this.final = null;
        }

        return nodoSaliente.dato;
    }
}

module.exports = Cola;