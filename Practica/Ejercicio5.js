//Crear una función que determine si una cadena es palíndromo (se lee igual al derecho y al revés).
//let band = miFuncion(“oruro”)
//console.log(band) // true
//let band = miFuncion(“hola”)
//console.log(band) // false
function invertir(cad) {
    let resultado = "";
    for (let i = cad.length - 1; i >= 0; i--) {
        resultado += cad[i];
    }
    return resultado;
}
function miFuncion(cad) {
    let cadInvertida = invertir(cad);
    return cad === cadInvertida;
}
let band = miFuncion("oruro");
console.log(band);
band = miFuncion("hola");
console.log(band);