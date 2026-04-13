
function calcularDescuento(precios, descuento) {

    if (typeof descuento !== 'number' || descuento < 0 || descuento > 100) {
        return null;
    }


    const factor = (100 - descuento) / 100;


    return precios.map(precio => {
        const precioConDescuento = precio * factor;

        return Math.round(precioConDescuento * 100) / 100;
    });
}


