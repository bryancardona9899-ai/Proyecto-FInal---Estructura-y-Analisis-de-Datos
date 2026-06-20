const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
    }

    // Agrega un carácter al final (ESCRIBIR)
    agregarAlFinal(caracter) {
        const nuevoNodo = new Nodo(caracter);
        if (!this.cabeza) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
    }

    // Borra los últimos 'n' caracteres (BORRAR)
    borrarUltimos(n) {
        if (n <= 0 || !this.cabeza) return;

        // Contar el total de elementos
        let longitud = 0;
        let actual = this.cabeza;
        while (actual) {
            longitud++;
            actual = actual.siguiente;
        }

        // Si n es mayor o igual al largo total, se vacía por completo
        if (n >= longitud) {
            this.cabeza = null;
            this.cola = null;
            return;
        }

        // Recorrido hasta la nueva cola (longitud - n)
        let pasosDados = 1;
        let nuevaCola = this.cabeza;
        while (pasosDados < (longitud - n)) {
            nuevaCola = nuevaCola.siguiente;
            pasosDados++;
        }

        nuevaCola.siguiente = null;
        this.cola = nuevaCola;
    }

    // Paso 1: Conversion de la la lista enlazada a un String primitivo
    listaAString() {
        let resultado = "";
        let actual = this.cabeza;
        while (actual) {
            resultado += actual.dato;
            actual = actual.siguiente;
        }
        return resultado;
    }

    // Paso 2: Reconstruye los nodos de la lista a partir de un String
    stringALista(texto) {
        this.cabeza = null;
        this.cola = null;
        if (!texto) return;
        
        for (let i = 0; i < texto.length; i++) {
            this.agregarAlFinal(texto[i]);
        }
    }

    // Imprime el contenido actual del documento en consola
    mostrar() {
        if (!this.cabeza) {
            console.log("(vacio)");
        } else {
            console.log(this.listaAString());
        }
    }

    // Retorna la posición (1-based) de la secuencia buscada, o -1 si no existe
    buscarPosicion(palabra) {
        if (!palabra || !this.cabeza) return -1;

        let posicion = 1;
        let nodoInicio = this.cabeza;

        while (nodoInicio !== null) {
            let nodoActual = nodoInicio;
            let coincide = true;

            for (let i = 0; i < palabra.length; i++) {
                if (nodoActual === null || nodoActual.dato !== palabra[i]) {
                    coincide = false;
                    break;
                }
                nodoActual = nodoActual.siguiente;
            }

            if (coincide) return posicion;

            nodoInicio = nodoInicio.siguiente;
            posicion++;
        }
        return -1;
    }

    // Reemplaza la primera aparición de la palabra 'vieja' por la 'nueva'
    reemplazar(viejo, nuevo) {
        let pos = this.buscarPosicion(viejo);
        if (pos === -1) return false; 

        let strCompleto = this.listaAString();
        let antes = "";
        let despues = "";

        let indiceReal = pos - 1;
        for (let i = 0; i < indiceReal; i++) {
            antes += strCompleto[i];
        }
        for (let i = indiceReal + viejo.length; i < strCompleto.length; i++) {
            despues += strCompleto[i];
        }

        let nuevoStr = antes + nuevo + despues;
        this.stringALista(nuevoStr);
        return true;
    }
}

module.exports = ListaEnlazada;