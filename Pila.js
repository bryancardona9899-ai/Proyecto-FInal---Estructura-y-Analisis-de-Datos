const Nodo = require('./Nodo');

class Pila {
    constructor() {
        this.tope = null;
    }

    // Guardar Dato
    push(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
    }

    // Elimina e imprime el dato en el tope
    pop() {
        if (this.estaVacia()) return null;
        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        return dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    // Limpia la pila por completo (Requisito para REHACER)
    vaciar() {
        this.tope = null;
    }
}

module.exports = Pila;