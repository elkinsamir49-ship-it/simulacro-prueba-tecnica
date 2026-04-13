
function contarPalabras(oracion) {

    const normalizado = oracion
        .toLowerCase()
        .replace(/[^a-záéíóúüñ0-9\s]/g, '');


    const palabras = normalizado.split(/\s+/).filter(p => p.length > 0);


    const frecuencias = {};
    for (let i = 0; i < palabras.length; i++) {
        const palabra = palabras[i];

        frecuencias[palabra] = (frecuencias[palabra] || 0) + 1;
    }

    return frecuencias;
}


