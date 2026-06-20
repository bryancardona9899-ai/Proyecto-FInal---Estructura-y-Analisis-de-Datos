const fs = require('fs');
const ListaEnlazada = require('./ListaEnlazada');
const Pila = require('./Pila');

// Captura el nombre del archivo de texto desde la terminal
const rutaArchivo = process.argv[2];

if (!rutaArchivo) {
    console.error("Por favor, proporciona un archivo correcto de prueba");
    process.exit(1);
}

const documento = new ListaEnlazada();
const HISTORIAL = new Pila();
const REHACER = new Pila();

// Despedaza las instrucciones del archivo
function parsearLinea(linea) {
    let comando = "";
    let resto = "";
    let i = 0;

    // Limpia saltos de línea al final (\r o \n)
    let lineaLimpia = "";
    for (let k = 0; k < linea.length; k++) {
        if (linea[k] !== '\r' && linea[k] !== '\n') {
            lineaLimpia += linea[k];
        }
    }

    // Lee hasta que aparece el primer espacio
    while (i < lineaLimpia.length && lineaLimpia[i] !== ' ') {
        comando += lineaLimpia[i];
        i++;
    }

    if (i < lineaLimpia.length && lineaLimpia[i] === ' ') {
        i++; 
        while (i < lineaLimpia.length) {
            resto += lineaLimpia[i];
            i++;
        }
    }

    return { comando, resto };
}

// Separar las dos palabras necesarias para el comando REEMPLAZAR
function separarDosPalabras(texto) {
    let p1 = "";
    let p2 = "";
    let i = 0;

    while (i < texto.length && texto[i] !== ' ') {
        p1 += texto[i];
        i++;
    }
    if (i < texto.length && texto[i] === ' ') {
        i++;
        while (i < texto.length) {
            p2 += texto[i];
            i++;
        }
    }
    return { p1, p2 };
}

try {
    // Leemos el archivo completo de forma síncrona
    const contenidoArchivo = fs.readFileSync(rutaArchivo, 'utf-8');
    
    // Separamos las líneas de forma rústica recorriendo el archivo completo
    let lineaActual = "";
    for (let i = 0; i < contenidoArchivo.length; i++) {
        if (contenidoArchivo[i] === '\n') {
            procesarComando(lineaActual);
            lineaActual = "";
        } else {
            lineaActual += contenidoArchivo[i];
        }
    }
    // Procesar la última línea si no terminaba en salto de línea
    if (lineaActual.length > 0) {
        procesarComando(lineaActual);
    }

} catch (err) {
    console.error("Error al leer el archivo:", err.message);
}

function procesarComando(linea) {
    if (linea.trim() === "") return;

    const { comando, resto } = parsearLinea(linea);

    switch (comando) {
        case "ESCRIBIR":
            // Guardar estado previo y limpiar REHACER
            HISTORIAL.push(documento.listaAString());
            REHACER.vaciar();
            
            // Insertar carácter por carácter en el documento vivo
            for (let i = 0; i < resto.length; i++) {
                documento.agregarAlFinal(resto[i]);
            }
            break;

        case "BORRAR":
            let n = parseInt(resto);
            if (!isNaN(n)) {
                HISTORIAL.push(documento.listaAString());
                REHACER.vaciar();
                documento.borrarUltimos(n);
            }
            break;

        case "REEMPLAZAR":
            const { p1: viejo, p2: nuevo } = separarDosPalabras(resto);
        
            let fotoPrevia = documento.listaAString();
            let exito = documento.reemplazar(viejo, nuevo);
            
            if (exito) {
                HISTORIAL.push(fotoPrevia);
                REHACER.vaciar();
            }
            break;

        case "BUSCAR":
            let pos = documento.buscarPosicion(resto);
            if (pos !== -1) {
                console.log("Encontrado en la posicion " + pos);
            } else {
                console.log("No encontrado");
            }
            break;

        case "DESHACER":
            if (!HISTORIAL.estaVacia()) {
                REHACER.push(documento.listaAString());
                let estadoPasado = HISTORIAL.pop();
                documento.stringALista(estadoPasado);
            }
            break;

        case "REHACER":
            if (!REHACER.estaVacia()) {
                HISTORIAL.push(documento.listaAString());
                let estadoFuturo = REHACER.pop();
                documento.stringALista(estadoFuturo);
            }
            break;

        case "MOSTRAR":
            documento.mostrar();
            break;

        default:
            // Ignorar comandos inválidos de manera segura
            break;
    }
}