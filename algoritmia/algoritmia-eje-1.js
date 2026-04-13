
function esPalindromo(texto) {

    const sinTilde = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u',
                       Á: 'a', É: 'e', Í: 'i', Ó: 'o', Ú: 'u', ü: 'u', Ü: 'u' };


    let normalizado = '';
    for (let i = 0; i < texto.length; i++) {
        const char = texto[i];

        const charNorm = sinTilde[char] !== undefined ? sinTilde[char] : char.toLowerCase();

        if (/[a-z0-9]/.test(charNorm)) {
            normalizado += charNorm;
        }
    }


    let izquierda = 0;
    let derecha = normalizado.length - 1;

    while (izquierda < derecha) {
        if (normalizado[izquierda] !== normalizado[derecha]) {
            return false;
        }
        izquierda++;
        derecha--;
    }

    return true;
}


